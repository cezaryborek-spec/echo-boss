// Kardio Boss: praca bez internetu i odszyfrowywanie materialow.
// Powloka (strona, skrypty, ikony) zapisuje sie sama przy instalacji.
// Materialy (serce, petle) zapisuje strona na zyczenie uzytkownika: patrz src/offline.ts.
// W wersji zaszyfrowanej (GitHub) materialy leza na serwerze jako zaszyfrowane pliki d/<nazwa>:
// ten plik odszyfrowuje je w locie kluczem, ktory strona zapisala po podaniu hasla (src/szyfr.ts).
// 677139ac22f2 i tak sa podmieniane przy budowaniu (vite.config.ts), wiec kazda nowa wersja gry to nowy plik.

const WERSJA = '677139ac22f2'
const SZYFR = 'tak' === 'tak'
const POWLOKA = 'echoboss-powloka-' + WERSJA
// Folder gry na serwerze: "/" na komputerze, "/echo-boss/" na GitHubie. Sciezki w spisach sa liczone od tego folderu.
const BAZA = new URL('./', self.location.href).pathname
const pelny = (sciezka) => BAZA + sciezka.slice(1)

self.addEventListener('install', (zdarzenie) => {
  zdarzenie.waitUntil(
    (async () => {
      const spis = await (await fetch(pelny('/offline.json'), { cache: 'no-store' })).json()
      const pamiec = await caches.open(POWLOKA)
      await Promise.all(
        spis.powloka.map(async (sciezka) => {
          const odp = await fetch(new Request(pelny(sciezka), { cache: 'reload' }))
          // 401 = brak zalogowania: wtedy nie instalujemy nic, zostaje poprzednia wersja
          if (!odp.ok) throw new Error(`${sciezka}: ${odp.status}`)
          // odpowiedzi po przekierowaniu przegladarka nie pozwala uzyc do otwarcia strony: zapisujemy czysta kopie
          const czysta = odp.redirected ? new Response(await odp.blob(), { status: 200, headers: odp.headers }) : odp
          await pamiec.put(pelny(sciezka), czysta)
        }),
      )
      // pierwsza instalacja wchodzi od razu; kolejne czekaja, az strona powie "zastosuj"
      if (!self.registration.active) await self.skipWaiting()
    })(),
  )
})

self.addEventListener('message', (zdarzenie) => {
  if (zdarzenie.data === 'zastosuj') self.skipWaiting()
  // strona zapisala albo usunela klucz: zapominamy wszystko, co bylo odszyfrowane starym
  if (zdarzenie.data === 'klucz') zapomnijKlucz()
})

self.addEventListener('activate', (zdarzenie) => {
  zdarzenie.waitUntil(
    (async () => {
      for (const nazwa of await caches.keys())
        if (nazwa.startsWith('echoboss-powloka-') && nazwa !== POWLOKA) await caches.delete(nazwa)
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', (zdarzenie) => {
  const zadanie = zdarzenie.request
  if (zadanie.method !== 'GET') return
  const adres = new URL(zadanie.url)
  if (adres.origin !== self.location.origin || !adres.pathname.startsWith(BAZA)) return
  const sciezka = '/' + adres.pathname.slice(BAZA.length)
  // spisy i sam ten plik zawsze z sieci, zaszyfrowane pliki tez (pobiera je kod ponizej);
  // adresy zaczynajace sie od /_ naleza do bramki z haslem w Cloudflare (logowanie)
  if (sciezka === '/offline.json' || sciezka === '/sw.js' || sciezka === '/spis.enc') return
  if (sciezka.startsWith('/_') || sciezka.startsWith('/d/')) return
  // "swiezy" oznacza pobieranie nowej wersji materialu: bez szyfrowania prosto z sieci
  const swiezy = adres.searchParams.get('swiezy')
  if (swiezy !== null && !SZYFR) return
  zdarzenie.respondWith(odpowiedz(zadanie, adres, sciezka, swiezy))
})

const toMaterial = (sciezka) => sciezka.startsWith('/media/') || sciezka.startsWith('/serce/')

async function odpowiedz(zadanie, adres, sciezka, swiezy) {
  if (swiezy === null) {
    const klucz = zadanie.mode === 'navigate' ? pelny('/index.html') : adres.pathname
    const zapisane = await caches.match(klucz, { ignoreSearch: true })
    if (zapisane) return zadanie.headers.has('range') ? wycinek(zadanie, zapisane) : zapisane
  }
  if (SZYFR && toMaterial(sciezka)) return odszyfrowany(zadanie, sciezka, swiezy)
  return fetch(zadanie)
}

// Odtwarzacz wideo (zwlaszcza na iPhonie) prosi o kawalki pliku. Zapisany plik jest caly, wiec kroimy go sami.
async function wycinek(zadanie, zapisane) {
  const dane = await zapisane.blob()
  const m = /bytes=(\d*)-(\d*)/.exec(zadanie.headers.get('range') || '')
  if (!m || (m[1] === '' && m[2] === '')) return new Response(dane, { status: 200, headers: zapisane.headers })
  let od = m[1] === '' ? Math.max(0, dane.size - Number(m[2])) : Number(m[1])
  let dokad = m[1] === '' || m[2] === '' ? dane.size - 1 : Math.min(Number(m[2]), dane.size - 1)
  if (od > dokad || od >= dane.size)
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${dane.size}` } })
  return new Response(dane.slice(od, dokad + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': zapisane.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Range': `bytes ${od}-${dokad}/${dane.size}`,
      'Content-Length': String(dokad - od + 1),
      'Accept-Ranges': 'bytes',
    },
  })
}

// ---------- wersja zaszyfrowana ----------
// Format plikow (pisze je github/szyfruj.mjs):
//   spis.enc   "EBS1" + sol 16 + iv 12 + liczba iteracji 4 (ten naglowek to 36 bajtow), dalej AES-256-GCM z gzip z JSON
//              { dane: [[sciezka, rozmiar, skrot, nazwa], ...] }; naglowek jest dodatkowo uwierzytelniony
//   d/<nazwa>  iv 12 bajtow, dalej AES-256-GCM z tresci pliku
// Klucz (32 bajty) lezy w IndexedDB: baza "echoboss", magazyn "sejf", wpis "klucz".

const TYPY = { mp4: 'video/mp4', webm: 'video/webm', json: 'application/json', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' }
const typ = (sciezka) => TYPY[sciezka.slice(sciezka.lastIndexOf('.') + 1)] || 'application/octet-stream'

let kluczAes = null // obietnica klucza
let spis = null // obietnica mapy: sciezka -> [rozmiar, skrot, nazwa]
const podreczne = new Map() // nazwa -> obietnica odszyfrowanego pliku; tylko kilka ostatnich
const ILE_PODRECZNYCH = 12

function zapomnijKlucz() {
  kluczAes = null
  spis = null
  podreczne.clear()
}

function czytajKlucz() {
  return new Promise((ok, zle) => {
    const prosba = indexedDB.open('echoboss', 1)
    prosba.onupgradeneeded = () => prosba.result.createObjectStore('sejf')
    prosba.onerror = () => zle(prosba.error)
    prosba.onsuccess = () => {
      const baza = prosba.result
      const odczyt = baza.transaction('sejf', 'readonly').objectStore('sejf').get('klucz')
      odczyt.onerror = () => zle(odczyt.error)
      odczyt.onsuccess = () => {
        baza.close()
        const bajty = odczyt.result
        if (!(bajty instanceof Uint8Array) || bajty.length !== 32) return ok(null)
        crypto.subtle.importKey('raw', bajty, 'AES-GCM', false, ['decrypt']).then(ok, zle)
      }
    }
  })
}

async function wczytajSpis(klucz, omin = '') {
  const odp = await fetch(pelny('/spis.enc') + omin, { cache: 'no-store' })
  if (!odp.ok) throw new Error(`spis: ${odp.status}`)
  const b = new Uint8Array(await odp.arrayBuffer())
  const spakowany = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(20, 32), additionalData: b.slice(0, 36) }, klucz, b.slice(36))
  const strumien = new Blob([spakowany]).stream().pipeThrough(new DecompressionStream('gzip'))
  const { dane } = await new Response(strumien).json()
  return new Map(dane.map(([sciezka, rozmiar, skrot, nazwa]) => [sciezka, [rozmiar, skrot, nazwa]]))
}

function plikJawny(klucz, nazwa, sciezka) {
  let plik = podreczne.get(nazwa)
  podreczne.delete(nazwa)
  if (!plik) {
    plik = (async () => {
      const odp = await fetch(pelny('/d/' + nazwa))
      if (!odp.ok) throw Object.assign(new Error(`${sciezka}: ${odp.status}`), { kod: odp.status })
      const b = await odp.arrayBuffer()
      const jawne = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(b, 0, 12) }, klucz, new Uint8Array(b, 12))
      return new Blob([jawne], { type: typ(sciezka) })
    })()
    plik.catch(() => podreczne.delete(nazwa))
  }
  // ostatnio uzywany idzie na koniec kolejki, najdawniej uzywany wypada
  podreczne.set(nazwa, plik)
  if (podreczne.size > ILE_PODRECZNYCH) podreczne.delete(podreczne.keys().next().value)
  return plik
}

// OperationError = klucz nie pasuje (haslo zostalo zmienione); wszystko inne to brak polaczenia
const odmowa = (blad) => new Response(null, { status: blad && blad.name === 'OperationError' ? 401 : 504 })

async function odszyfrowany(zadanie, sciezka, swiezy) {
  let klucz
  try {
    klucz = await (kluczAes ??= czytajKlucz())
  } catch {
    klucz = null
  }
  if (!klucz) {
    kluczAes = null
    return new Response(null, { status: 401 })
  }
  const pasuje = (wpis) => wpis && (swiezy === null || wpis[1] === swiezy)
  let wpis
  try {
    wpis = (await (spis ??= wczytajSpis(klucz))).get(sciezka)
    // strona prosi o nowsza wersje pliku albo o plik, ktorego nie znamy: nasz spis mogl sie zestarzec
    if (!pasuje(wpis)) wpis = (await (spis = wczytajSpis(klucz))).get(sciezka)
  } catch (blad) {
    spis = null
    return odmowa(blad)
  }
  if (!pasuje(wpis)) return new Response(null, { status: 404 })
  let dane
  try {
    dane = await plikJawny(klucz, wpis[2], sciezka)
  } catch (blad) {
    if (!blad || blad.kod !== 404) return odmowa(blad)
    // Pliku juz nie ma na stronie: w czasie gry weszla nowa wersja, a zmieniony material ma nowa nazwe.
    // Nasz spis jest z chwili otwarcia gry, wiec bierzemy swiezy (dopisek omija kopie posrednie) i probujemy jeszcze raz.
    try {
      wpis = (await (spis = wczytajSpis(klucz, '?t=' + Date.now()))).get(sciezka)
      if (!wpis) return new Response(null, { status: 404 })
      dane = await plikJawny(klucz, wpis[2], sciezka)
    } catch (drugi) {
      spis = null
      return odmowa(drugi)
    }
  }
  const calosc = new Response(dane, {
    status: 200,
    headers: { 'Content-Type': dane.type, 'Content-Length': String(dane.size), 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' },
  })
  return zadanie.headers.has('range') ? wycinek(zadanie, calosc) : calosc
}
