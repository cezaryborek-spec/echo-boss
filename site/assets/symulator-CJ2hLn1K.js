import{A as e,D as t,E as n,G as r,H as i,I as a,J as o,K as s,N as c,O as l,P as u,S as d,T as f,U as p,V as m,Y as h,_ as g,a as _,d as v,f as y,g as b,h as x,i as S,j as C,l as w,n as T,o as E,p as D,q as O,t as ee,v as te,w as k,x as ne,z as A}from"./OrbitControls-Cag34dNF.js";import{M as j}from"./index-CMvkIgM_.js";import{gt as M}from"./App-Bv7JW8Lg.js";var N={1:`część boczna, od strony uszka`,2:`część środkowa`,3:`część przyśrodkowa, po stronie przeciwnej do uszka`},P={A:`przedni płatek mitralny`,P:`tylny płatek mitralny`};function F(e){let t=[...e].filter(e=>/[1-3]/.test(e));return{skrot:e,opis:t.length===1?`${P[e[0]]}, ${N[t[0]]}`:`${P[e[0]]}, ${e.includes(`1`)&&e.includes(`3`)?`wszystkie trzy części`:e.includes(`1`)?`część środkowa i boczna`:`część środkowa i przyśrodkowa`}`}}var I=(...e)=>e.map(F),L={skrot:`STL`,opis:`przegrodowy płatek trójdzielny`},R={skrot:`ATL`,opis:`przedni płatek trójdzielny`},z={skrot:`PTL`,opis:`tylny płatek trójdzielny`};function B(e){return!e.przelyk||e.dlugosc<16?null:e.kat<=25?e.bocznie>11?{kierunek:`wBok`,nazwy:I(`A1`,`P1`),dowod:`mv-poziom`,uwaga:`Obraz przechodzi wysoko, przy uszku: widać boczne części obu płatków.`}:e.bocznie>5?{kierunek:`wBok`,nazwy:I(`A2–A1`,`P1–P2`),dowod:`mv-5c`}:e.bocznie<-6?{kierunek:`wBok`,nazwy:I(`A3`,`P3`),dowod:`mv-poziom`,uwaga:`Obraz przechodzi nisko: widać przyśrodkowe części obu płatków.`}:{kierunek:`wBok`,nazwy:I(`A3–A2`,`P2–P1`),dowod:`mv-4c`}:e.kat>=45&&e.kat<=72?e.doPrzodu<-6?{kierunek:`wBok`,nazwy:I(`P3`,`P2`,`P1`),dowod:`mv-mc-skret`,uwaga:`Sonda skręcona w lewo: cały płatek tylny.`}:e.doPrzodu>6?{kierunek:`wBok`,nazwy:I(`A3`,`A2`,`A1`),dowod:`mv-mc-skret`,uwaga:`Sonda skręcona w prawo: cały płatek przedni.`}:{kierunek:`wBok`,nazwy:I(`P3`,`A2`,`P1`),dowod:`mv-mc`}:e.kat>=78&&e.kat<=105?Math.abs(e.doPrzodu)>8?null:{kierunek:`wBok`,nazwy:I(`P3`,`A3–A1`),dowod:`mv-2c`}:e.kat>=115&&e.kat<=145?e.bocznie>7?{kierunek:`wBok`,nazwy:I(`P1`,`A1`),dowod:`mv-lax-boki`,uwaga:`Obraz przechodzi bliżej uszka: widać boczne części płatków.`}:e.bocznie<-7?{kierunek:`wBok`,nazwy:I(`P3`,`A3`),dowod:`mv-lax-boki`,uwaga:`Obraz przechodzi bliżej przegrody: widać przyśrodkowe części płatków.`}:{kierunek:`wBok`,nazwy:I(`P2`,`A2`),dowod:`mv-lax`}:null}function V(e){return e.dlugosc<16?null:e.przelyk?e.kat<=25?{kierunek:`wBok`,nazwy:[{skrot:`ATL/PTL`,opis:`przedni albo tylny płatek trójdzielny`},L],dowod:`tv-4c`,uwaga:`Przegrodowy (STL) leży zawsze przy przegrodzie. Przeciwległy bywa przedni albo tylny: wytyczne podają oba, najczęściej jest to przedni.`}:e.kat>=45&&e.kat<=80?e.odAorty<=10?{kierunek:`wBok`,nazwy:[z,R],dowod:`tv-rvio`,uwaga:`Przedni płatek trójdzielny (ATL) leży przy aorcie, tylny (PTL) naprzeciw. Przegrodowego tu nie widać: jest za płaszczyzną obrazu.`}:{kierunek:`wBok`,nazwy:[L],dowod:`tv-bicaval`,uwaga:`Przegrodowy płatek trójdzielny (STL) widać tu na wprost, a nie z boku.`}:null:e.kat>=85&&e.kat<=135?{kierunek:`wGlab`,nazwy:[z,R],dowod:`tv-tg`,uwaga:`Z żołądka najbliżej sondy leży tylny płatek trójdzielny.`}:null}function H(e){return!e.przelyk||e.dlugosc<10||e.kat<115||e.kat>145?null:{kierunek:`wGlab`,nazwy:[{skrot:`NCC/LCC`,opis:`płatek niewieńcowy albo lewy wieńcowy`},{skrot:`RCC`,opis:`płatek prawy wieńcowy`}],dowod:`av-lax`,uwaga:`W osi długiej dalszy płatek aortalny to zawsze prawy wieńcowy (RCC). Bliższy to niewieńcowy albo lewy: zależy, którędy przechodzi obraz.`}}function U(e){return e.zastawka===`MV`?B(e):e.zastawka===`TV`?V(e):H(e)}async function W(e){let t=await fetch(j(e));if(!t.ok)throw Error(`Nie udało się wczytać ${e} (${t.status})`);return t}async function G(e){let t=await(await W(e)).arrayBuffer(),n=new Uint8Array(t,0,2);if(n[0]!==31||n[1]!==139)return new Uint8Array(t);let r=new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Uint8Array(await new Response(r).arrayBuffer())}async function K(){let[e,t,n,r]=await Promise.all([W(`/serce/serce.json`).then(e=>e.json()),G(`/serce/echo.bin.gz`),G(`/serce/etykiety.bin.gz`),W(`/serce/powierzchnie.bin`).then(e=>e.arrayBuffer())]),[i,a,o]=e.wymiary;if(t.length!==i*a*o||n.length!==i*a*o)throw Error(`Dane serca są uszkodzone`);return{dane:e,echo:t,etykiety:n,powierzchnie:r}}var re={lv:{kolor:0xd9534f,krycie:.38},rv:{kolor:5214169,krycie:.32},la:{kolor:0xe58fb1,krycie:.36},ra:{kolor:8369382,krycie:.32},aorta:{kolor:0xe04040,krycie:.45},pien_plucny:{kolor:3895247,krycie:.45},zastawki:{kolor:0xf5f0d0,krycie:.95}},q={30:`LV`,31:`RV`,32:`LA`,33:`RA`,34:`Ao`,35:`PA`,41:`Ao zst.`,60:`LAA`,61:`LSPV`,62:`LIPV`,63:`RIPV`,64:`RSPV`,65:`SVC`,66:`IVC`},J={7:`MV`,8:`TV`,9:`AV`,10:`PV`},Y=null;function ie(){return Y??=K().catch(e=>{throw Y=null,e})}var X=[{nazwa:`koniuszkowy przegrodowy`,krotko:`kon. przegr.`,tetnica:`LAD`,kolor:`#e0559b`},{nazwa:`koniuszkowy przedni`,krotko:`kon. przedni`,tetnica:`LAD`,kolor:`#f8e71c`},{nazwa:`koniuszkowy boczny`,krotko:`kon. boczny`,tetnica:`Cx`,kolor:`#5fdc8f`},{nazwa:`koniuszkowy dolny`,krotko:`kon. dolny`,tetnica:`RCA`,kolor:`#4a90e2`}],Z={nazwa:`koniuszek (segment 17)`,krotko:`koniuszek`,tetnica:`LAD`,kolor:`#ff5c7a`},ae=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,oe=`
precision highp float;
precision highp sampler3D;
uniform sampler3D uVol;
uniform sampler3D uEt;
uniform vec3 uKoniuszek;
uniform vec3 uOs;
uniform float uDlugosc;
uniform float uSkurcz;
uniform float uZamkMitr;
uniform float uZamkAort;
uniform vec3 uP;
uniform vec3 uD;
uniform vec3 uU;
uniform vec3 uPoczatek;
uniform vec3 uRozmiar;
uniform float uGlebokosc;
uniform float uProporcje;
uniform float uPolkat;
uniform float uCzas;
uniform float uWzmocnienie;
uniform float uTlo;
uniform vec3 uE0;
uniform vec3 uE90;
uniform float uSciany;
// faza cyklu serca 0..1 (0 = poczatek skurczu)
uniform float uFaza;
// ruch scian: obszar lewej komory, ktory sie nie kurczy (katy wokol osi i zakres wzdluz osi w ulamkach dlugosci), sila 0..1
uniform vec4 uAkin;
uniform float uAkinKon;
uniform float uAkinSila;
// ruchoma masa: srodek i promien obszaru oraz wychylenie w rytmie serca
uniform vec4 uRuchC;
uniform vec3 uRuchA;
// kolorowy Doppler: do 8 strumieni (poczatek, kierunek, [dlugosc, promien, rozszerzanie, rodzaj], [faza od, faza do])
uniform float uKolor;
uniform vec3 uStrC[8];
uniform vec3 uStrN[8];
uniform vec4 uStrP[8];
uniform vec2 uStrF[8];
// etykiety jam, w ktorych strumien jest widoczny (0: brak)
uniform vec4 uStrE[8];
in vec2 vUv;
out vec4 kolor;

float hasz(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float szum(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hasz(i), hasz(i + vec3(1, 0, 0)), f.x), mix(hasz(i + vec3(0, 1, 0)), hasz(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hasz(i + vec3(0, 0, 1)), hasz(i + vec3(1, 0, 1)), f.x), mix(hasz(i + vec3(0, 1, 1)), hasz(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}

// Bicie serca: zamiast ruszac danymi, przesuwamy miejsce, z ktorego czytamy obraz.
// W skurczu wsierdzie zbliza sie do osi dlugiej lewej komory (sciana grubieje),
// a podstawa serca przesuwa sie w strone koniuszka.
vec3 odksztalc(vec3 w) {
  vec3 rel = w - uKoniuszek;
  float ax = dot(rel, uOs);
  vec3 rad = rel - ax * uOs;
  float rho = length(rad);
  float R = 22.0 * sqrt(clamp(ax / uDlugosc * 1.7 + 0.12, 0.12, 1.0));
  float q = rho / R;
  float f = q < 0.75 ? 5.6 * q / 0.75 : mix(5.6, 1.6, smoothstep(0.75, 1.45, q));
  f = q > 1.45 ? mix(1.6, 3.2, smoothstep(1.6, 2.6, q)) * (1.0 - smoothstep(3.4, 5.0, q)) : f;
  float wzdl = smoothstep(-22.0, 2.0, ax) * (1.0 - smoothstep(uDlugosc - 2.0, uDlugosc + 22.0, ax));
  vec3 kier = rho > 0.001 ? rad / rho : vec3(0.0);
  // obszar, ktory sie nie kurczy: w nim sciana nie przesuwa sie do srodka i nie grubieje
  if (uAkinSila > 0.0) {
    float psiA = degrees(atan(dot(rad, uE90), dot(rad, uE0)));
    if (psiA < 0.0) psiA += 360.0;
    float axA = ax / uDlugosc;
    float wKacie = uAkin.x <= uAkin.y
      ? smoothstep(uAkin.x - 8.0, uAkin.x + 8.0, psiA) * (1.0 - smoothstep(uAkin.y - 8.0, uAkin.y + 8.0, psiA))
      : max(smoothstep(uAkin.x - 8.0, uAkin.x + 8.0, psiA), 1.0 - smoothstep(uAkin.y - 8.0, uAkin.y + 8.0, psiA));
    float mA = max(wKacie * smoothstep(uAkin.z - 0.06, uAkin.z + 0.06, axA) * (1.0 - smoothstep(uAkin.w - 0.06, uAkin.w + 0.06, axA)),
                   uAkinKon * (1.0 - smoothstep(0.26, 0.36, axA)));
    f *= 1.0 - uAkinSila * mA * (1.0 - smoothstep(2.4, 3.2, q));
  }
  vec3 w2 = w + kier * (f * (R / 22.0) * uSkurcz * wzdl);
  float podl = smoothstep(0.0, uDlugosc, ax) * (1.0 - smoothstep(uDlugosc + 28.0, uDlugosc + 75.0, ax));
  return w2 + uOs * (10.0 * uSkurcz * podl);
}

// Kolory scian lewej komory (model 17 segmentow). ax: polozenie wzdluz osi dlugiej (0 koniec jamy, 1 podstawa),
// psi: kat wokol osi (0 st. srodek przegrody, 90 st. sciana przednia). Te same kolory sa w tablicy SCIANY.
vec3 barwaSciany(float ax, float psi) {
  if (ax < 0.0) return vec3(1.0, 0.36, 0.48);
  if (ax < 1.0 / 3.0) {
    float k = mod(psi + 45.0, 360.0);
    if (k < 90.0) return vec3(0.88, 0.33, 0.61);
    if (k < 180.0) return vec3(0.97, 0.91, 0.11);
    if (k < 270.0) return vec3(0.37, 0.86, 0.56);
    return vec3(0.29, 0.56, 0.89);
  }
  if (psi < 60.0) return vec3(0.96, 0.65, 0.14);
  if (psi < 120.0) return vec3(0.97, 0.91, 0.11);
  if (psi < 180.0) return vec3(0.49, 0.83, 0.13);
  if (psi < 240.0) return vec3(0.31, 0.89, 0.76);
  if (psi < 300.0) return vec3(0.29, 0.56, 0.89);
  return vec3(0.74, 0.36, 0.95);
}

// jasnosc tkanki w punkcie o promieniu r (mm) i kacie th od osi wiazki
vec3 ruchomaMasa(vec3 w) {
  if (uRuchC.w <= 0.0) return w;
  float m = 1.0 - smoothstep(uRuchC.w * 0.8, uRuchC.w * 1.5, length(w - uRuchC.xyz));
  return w - uRuchA * (sin(6.2832 * uFaza) * m);
}

float tkanka(float r, float th) {
  vec3 w = ruchomaMasa(odksztalc(uP + (r * cos(th)) * uD + (r * sin(th)) * uU));
  vec3 t = (w - uPoczatek) / uRozmiar;
  if (any(lessThan(t, vec3(0.0))) || any(greaterThan(t, vec3(1.0)))) return uTlo * (0.55 + 0.9 * szum(w * 0.045));
  float e = texture(uVol, t).r;
  float et = texture(uEt, t).r * 255.0;
  // tkanki poza sercem nie sa jednolite
  if (et < 0.5) e *= 0.55 + 0.9 * szum(w * 0.045);
  // zastawki: widoczne tylko wtedy, gdy sa zamkniete
  if (et > 6.5 && et < 8.5) e += 0.5 * uZamkMitr;
  else if (et > 8.5 && et < 10.5) e += 0.5 * uZamkAort;
  return e;
}

void main() {
  float x = (vUv.x - 0.5) * uGlebokosc * uProporcje * 1.03;
  float z = (1.0 - vUv.y) * uGlebokosc * 1.05 - uGlebokosc * 0.025;
  float r = length(vec2(x, z));
  float th = atan(x, z);
  if (z < 0.0 || r > uGlebokosc || abs(th) > uPolkat || r < 3.0) {
    kolor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  // wiazka rozszerza sie z glebokoscia: rozmycie boczne
  float dth = 0.004 + 0.007 * (r / uGlebokosc);
  float e = 0.0;
  float ws = 0.0;
  float lewy = 0.0;
  float prawy = 0.0;
  for (int k = -3; k <= 3; k++) {
    float wk = exp(-float(k * k) / 4.5);
    float probka = tkanka(r, th + float(k) * dth);
    if (k == -3) lewy = probka;
    if (k == 3) prawy = probka;
    e += wk * probka;
    ws += wk;
  }
  e /= ws;
  // granice prostopadle do wiazki odbijaja najmocniej
  float g = abs(tkanka(r + 0.9, th) - tkanka(r - 0.9, th));
  // sciany rownolegle do wiazki odbijaja slabo i czesciowo znikaja z obrazu
  float gb = abs(prawy - lewy);
  e *= 1.0 - 0.38 * gb / (gb + g + 0.03);
  // ziarno (plamki) w ukladzie biegunowym, zmienia sie kilkanascie razy na sekunde
  float kl = floor(uCzas * 14.0);
  float s1 = szum(vec3(th * 250.0, r * 1.8, kl * 0.37));
  float s2 = szum(vec3(th * 520.0 + 7.0, r * 3.6, kl * 0.71 + 3.0));
  float zi = 0.22 + 1.55 * pow(s1 * 0.6 + s2 * 0.4, 1.35);
  float v = e * zi + g * 1.7;
  v += 0.010 * zi;
  v += 0.22 * exp(-r / 7.0) * zi;
  v *= mix(1.1, 0.6, r / uGlebokosc) * (1.0 - 0.3 * pow(abs(th) / uPolkat, 3.0));
  v = pow(clamp(v * uWzmocnienie, 0.0, 1.0), 0.82);
  kolor = vec4(vec3(v) * vec3(0.97, 0.99, 1.0), 1.0);
  // kolorowy Doppler: strumienie tylko w krwi; czerwony do sondy, niebieski od sondy, burzliwy jako mozaika
  if (uKolor > 0.5) {
    vec3 w = odksztalc(uP + (r * cos(th)) * uD + (r * sin(th)) * uU);
    vec3 t = (w - uPoczatek) / uRozmiar;
    float et = texture(uEt, t).r * 255.0;
    bool krew = (et > 29.5 && et < 35.5) || (et > 40.5 && et < 41.5) || (et > 59.5 && et < 66.5) || (et > 6.5 && et < 10.5);
    if (krew && all(greaterThanEqual(t, vec3(0.0))) && all(lessThanEqual(t, vec3(1.0)))) {
      vec3 kk = vec3(0.0);
      float naj = 0.0;
      for (int i = 0; i < 8; i++) {
        vec4 P = uStrP[i];
        if (P.w < 0.5) continue;
        vec4 E = uStrE[i];
        if (abs(et - E.x) > 0.5 && abs(et - E.y) > 0.5 && abs(et - E.z) > 0.5 && abs(et - E.w) > 0.5) continue;
        vec2 F = uStrF[i];
        bool wFazie = F.x <= F.y ? (uFaza >= F.x && uFaza <= F.y) : (uFaza >= F.x || uFaza <= F.y);
        if (!wFazie) continue;
        vec3 rel = w - uStrC[i];
        float h = dot(rel, uStrN[i]);
        if (h < -2.0 || h > P.x) continue;
        float o = length(rel - h * uStrN[i]);
        float R = P.y + P.z * max(h, 0.0);
        if (o > R * (0.8 + 0.35 * szum(w * 0.35 + vec3(uCzas)))) continue;
        float vb = -dot(uStrN[i], normalize(w - uP));
        float sila = (1.0 - 0.55 * h / P.x) * (1.0 - 0.5 * o / max(R, 0.1));
        vec3 kol;
        if (P.w > 1.5) {
          float m = szum(w * 0.9 + vec3(uCzas * 5.0));
          kol = m < 0.32 ? vec3(0.12, 0.3, 0.95) : m < 0.52 ? vec3(0.2, 0.88, 0.9) : m < 0.7 ? vec3(0.96, 0.9, 0.22) : vec3(0.95, 0.32, 0.1);
        } else {
          float a = clamp(abs(vb) * sila * 1.5, 0.2, 1.0);
          kol = vb > 0.0 ? vec3(0.92, 0.14, 0.08) * a + vec3(0.08, 0.02, 0.0) : vec3(0.08, 0.28, 0.98) * a + vec3(0.0, 0.03, 0.08);
          if (abs(vb) * sila > 0.8) kol = vb > 0.0 ? vec3(1.0, 0.82, 0.3) : vec3(0.55, 0.9, 1.0);
        }
        if (sila > naj) {
          naj = sila;
          kk = kol;
        }
      }
      if (naj > 0.0) kolor.rgb = kk;
    }
  }
  // nakladka: miesien lewej komory pokolorowany wedlug segmentow, z ciemnymi liniami na granicach
  if (uSciany > 0.5) {
    vec3 w = odksztalc(uP + (r * cos(th)) * uD + (r * sin(th)) * uU);
    vec3 t = (w - uPoczatek) / uRozmiar;
    if (all(greaterThanEqual(t, vec3(0.0))) && all(lessThanEqual(t, vec3(1.0)))) {
      float et = texture(uEt, t).r * 255.0;
      if (et > 0.5 && et < 1.5) {
        vec3 rel = w - uKoniuszek;
        float wzdluz = dot(rel, uOs);
        float ax = wzdluz / uDlugosc;
        vec3 rad = rel - wzdluz * uOs;
        float psi = degrees(atan(dot(rad, uE90), dot(rad, uE0)));
        if (psi < 0.0) psi += 360.0;
        vec3 barwa = barwaSciany(ax, psi);
        float doPoziomu = min(abs(wzdluz), min(abs(wzdluz - uDlugosc / 3.0), abs(wzdluz - 2.0 * uDlugosc / 3.0)));
        float skok = ax < 1.0 / 3.0 ? 90.0 : 60.0;
        float m = mod(ax < 1.0 / 3.0 ? psi + 45.0 : psi, skok);
        float doSciany = ax < 0.0 ? 9.0 : radians(min(m, skok - m)) * length(rad);
        float linia = smoothstep(0.5, 1.1, min(doPoziomu, doSciany));
        kolor.rgb = mix(kolor.rgb, barwa * (0.3 + 1.15 * v) * mix(0.25, 1.0, linia), 0.78);
      }
    }
  }
}
`;function Q(e){return new o(e[0],e[1],e[2])}function $(e){return e*180/Math.PI}var se=class{dane;usRenderer;usScena=new m;usKamera=new c(-1,1,1,-1,0,1);usMaterial;renderer3d;scena=new m;kamera=new u(32,1,5,3e3);sterowanie;glowica=new g;wzorzec=new g;wachlarz;tekstura;teksturaEt;klatkaId=0;start=performance.now();ostatni=performance.now();skalaUsg=1;klatki=0;czasKlatek=0;dopasowanie=!0;czasPrzedZmiana=0;usPlotno;plotno3d;etykiety;echoDane;laty=[];korpus;koncowkaTee;sondaTee=null;przelyk3d;sondaDo=-1;tryb=`tte`;tee={s:70,obrot:0,kat:0,zgiecie:0};ruchTee={s:0,obrot:0,kat:0,zgiecie:0};p=new o;d=new o(0,1,0);u=new o(1,0,0);d0=new o(0,1,0);p0=new o;glebokosc=150;okno=``;cel=null;ruch={obrot:0,pochyl:0,kolysz:0};bicie=!0;fazaSerca=0;naKlatke=null;constructor(n,c,u){this.dane=u.dane,this.etykiety=u.etykiety,this.echoDane=u.echo,this.usPlotno=n,this.plotno3d=c;let[f,m,g]=u.dane.wymiary;this.usRenderer=new T({canvas:n,antialias:!1}),this.tekstura=new y(u.echo,f,m,g),this.tekstura.format=A,this.tekstura.type=s,this.tekstura.minFilter=k,this.tekstura.magFilter=k,this.tekstura.unpackAlignment=1,this.tekstura.needsUpdate=!0,this.teksturaEt=new y(u.etykiety,f,m,g),this.teksturaEt.format=A,this.teksturaEt.type=s,this.teksturaEt.minFilter=C,this.teksturaEt.magFilter=C,this.teksturaEt.unpackAlignment=1,this.teksturaEt.needsUpdate=!0;let x=u.dane.krok_mm;this.usMaterial=new i({glslVersion:b,vertexShader:ae,fragmentShader:oe,depthTest:!1,uniforms:{uVol:{value:this.tekstura},uEt:{value:this.teksturaEt},uKoniuszek:{value:Q(u.dane.punkty.koniuszek)},uOs:{value:Q(u.dane.os_dluga_lv)},uDlugosc:{value:u.dane.dlugosc_lv_mm},uSkurcz:{value:0},uZamkMitr:{value:1},uZamkAort:{value:1},uP:{value:this.p},uD:{value:this.d},uU:{value:this.u},uPoczatek:{value:Q(u.dane.poczatek_mm)},uRozmiar:{value:new o(f*x,m*x,g*x)},uGlebokosc:{value:this.glebokosc},uProporcje:{value:1.42},uPolkat:{value:Math.PI/4},uCzas:{value:0},uWzmocnienie:{value:1.25},uTlo:{value:58/255},uE0:{value:Q(u.dane.segmenty.e0)},uE90:{value:Q(u.dane.segmenty.e90)},uSciany:{value:0},uFaza:{value:0},uAkin:{value:new h(0,0,0,0)},uAkinKon:{value:0},uAkinSila:{value:0},uRuchC:{value:new h(0,0,0,0)},uRuchA:{value:new o},uKolor:{value:0},uStrC:{value:Array.from({length:8},()=>new o)},uStrN:{value:Array.from({length:8},()=>new o(0,0,1))},uStrP:{value:Array.from({length:8},()=>new h)},uStrF:{value:Array.from({length:8},()=>new O)},uStrE:{value:Array.from({length:8},()=>new h)}}}),this.usScena.add(new t(new a(2,2),this.usMaterial)),this.renderer3d=new T({canvas:c,antialias:!0,alpha:!0}),this.kamera.up.set(0,0,1);let j=u.dane.punkty,M=Q(j.LV).add(Q(j.RV)).add(Q(j.LA)).add(Q(j.RA)).multiplyScalar(.25);this.kamera.position.copy(M).add(new o(60,-400,70)),this.sterowanie=new ee(this.kamera,c),this.sterowanie.target.copy(M),this.sterowanie.enablePan=!1,this.sterowanie.minDistance=180,this.sterowanie.maxDistance=700,this.sterowanie.update(),this.scena.add(new te(0xffffff,3359829,1.6));let N=new D(0xffffff,1.4);N.position.set(-150,-300,250),this.scena.add(N);for(let[n,r]of Object.entries(u.dane.powierzchnie)){let i=new E,a=new Float32Array(u.powierzchnie,r.wierzcholki[0],r.wierzcholki[1]),o=new Uint32Array(u.powierzchnie,r.trojkaty[0],r.trojkaty[1]);i.setAttribute(`position`,new _(a,3)),i.setIndex(new _(o,1)),i.computeVertexNormals();let s=re[n]??{kolor:0xaaaaaa,krycie:.3},c=new e({color:s.kolor,transparent:s.krycie<.9,opacity:s.krycie,side:2,depthWrite:s.krycie>=.9,roughness:.65});this.scena.add(new t(i,c))}let P=new o(0,1,0);for(let n of u.dane.naczynia){let r=n.nazwa===`AO_ZST`?0xe04040:n.nazwa===`SVC`||n.nazwa===`IVC`?8369382:0xe58fb1,i=new t(new v(n.r*n.zwezenie,n.r,n.dl,18,1,n.zwezenie===1),new e({color:r,transparent:!0,opacity:.34,side:2,depthWrite:!1,roughness:.65})),a=Q(n.n).normalize();i.position.copy(Q(n.c)).addScaledVector(a,n.dl/2),i.quaternion.setFromUnitVectors(P,a),this.scena.add(i)}let F=new w(u.dane.przelyk.punkty.filter((e,t)=>t%6==0).map(Q));this.przelyk3d=new t(new r(F,60,6.5,10),new e({color:0xd8c39a,transparent:!0,opacity:.2,side:2,depthWrite:!1})),this.przelyk3d.visible=!1,this.scena.add(this.przelyk3d);let I=new t(new v(9,6,46,20).translate(0,-25,0),new e({color:0xdfe6ee,roughness:.4}));this.korpus=I,this.koncowkaTee=new t(new S(11,5,15).translate(0,-3,0),new e({color:0xdfe6ee,roughness:.4})),this.koncowkaTee.visible=!1;let L=new t(new p(3.2,12,12).translate(8,-14,0),new e({color:0xffb454,emissive:7027200}));this.wachlarz=new t(this.geometriaWachlarza(this.glebokosc),new l({color:3526852,transparent:!0,opacity:.3,side:2,depthWrite:!1})),this.glowica.add(I,this.koncowkaTee,L,this.wachlarz),this.glowica.matrixAutoUpdate=!1,this.scena.add(this.glowica);let R=new d(new E,new ne({color:4906624,transparent:!0,opacity:.9}));this.wzorzec.add(R),this.wzorzec.matrixAutoUpdate=!1,this.wzorzec.visible=!1,this.scena.add(this.wzorzec),this.rozmiar(),this.petla=this.petla.bind(this),this.klatkaId=requestAnimationFrame(this.petla)}geometriaWachlarza(e){let t=[0,0,0],n=[];for(let r=0;r<=24;r++){let i=-Math.PI/4+r/24*(Math.PI/2);t.push(Math.sin(i)*e,Math.cos(i)*e,0),r>0&&n.push(0,r,r+1)}let r=new E;return r.setAttribute(`position`,new x(t,3)),r.setIndex(n),r}punktyObrysu(e){let t=[new o(0,0,0)];for(let n=0;n<=24;n++){let r=-Math.PI/4+n/24*(Math.PI/2);t.push(new o(Math.sin(r)*e,Math.cos(r)*e,0))}return t}macierz(e,t,r){let i=new o().crossVectors(t,r);return new n().makeBasis(r,t,i.negate()).setPosition(e)}ortonormalizuj(){this.d.normalize(),this.u.addScaledVector(this.d,-this.u.dot(this.d)).normalize()}get n(){return new o().crossVectors(this.d,this.u)}ustawGlebokosc(e){e!==this.glebokosc&&(this.glebokosc=e,this.usMaterial.uniforms.uGlebokosc.value=e,this.wachlarz.geometry.dispose(),this.wachlarz.geometry=this.geometriaWachlarza(e))}ustawTryb(e){if(e===this.tryb)return;this.tryb=e,this.korpus.visible=e===`tte`,this.koncowkaTee.visible=e===`tee`,this.przelyk3d.visible=e===`tee`,this.sondaTee&&(this.sondaTee.visible=e===`tee`);let t=this.sterowanie.target;this.kamera.position.copy(t).add(e===`tee`?new o(250,330,90):new o(60,-400,70)),this.sterowanie.update()}przeliczTee(){let n=this.dane.przelyk,i=n.punkty.length,a=this.tee;a.s=f.clamp(a.s,0,i-1.001),a.obrot=f.clamp(a.obrot,-180,180),a.kat=f.clamp(a.kat,0,180),a.zgiecie=f.clamp(a.zgiecie,-45,50);let s=Math.min(Math.floor(a.s),i-2),c=a.s-s,l=(e,t)=>new o(e[0]+(t[0]-e[0])*c,e[1]+(t[1]-e[1])*c,e[2]+(t[2]-e[2])*c),u=l(n.styczne[s],n.styczne[s+1]).normalize(),d=l(n.czolo[s],n.czolo[s+1]);d.addScaledVector(u,-d.dot(u)).normalize(),d.applyAxisAngle(u,f.degToRad(a.obrot));let p=new o().crossVectors(d,u),m=f.degToRad(a.zgiecie),h=f.degToRad(a.kat);this.p.copy(l(n.punkty[s],n.punkty[s+1])),this.d.copy(d).multiplyScalar(Math.cos(m)).addScaledVector(u,-Math.sin(m));let g=u.clone().multiplyScalar(-Math.cos(m)).addScaledVector(d,-Math.sin(m));if(this.u.copy(p).multiplyScalar(Math.cos(h)).addScaledVector(g,Math.sin(h)),this.ortonormalizuj(),Math.abs(a.s-this.sondaDo)>1.5||!this.sondaTee){this.sondaDo=a.s;let i=n.punkty.slice(0,s+2).filter((e,t,n)=>t%5==0||t===n.length-1).map(Q);if(i.length>=2){let n=new r(new w(i),Math.max(8,i.length*2),3.2,8);this.sondaTee?(this.sondaTee.geometry.dispose(),this.sondaTee.geometry=n):(this.sondaTee=new t(n,new e({color:0x9aa7b5,roughness:.5})),this.scena.add(this.sondaTee))}}}ustawTee(e){Object.assign(this.tee,e),this.przeliczTee()}zmienTee(e){for(let t of Object.keys(e))this.tee[t]+=e[t]??0;this.przeliczTee()}ustawKamere(e,t,n){this.kamera.position.copy(this.sterowanie.target).add(new o(e,t,n)),this.sterowanie.update()}wyroznijPrzelyk(e){let t=this.przelyk3d.material;t.opacity=e?.5:.2,t.color.set(e?0xf2d58a:0xd8c39a)}pokazSciany(e){this.usMaterial.uniforms.uSciany.value=+!!e}ustawOkno(e,t=!0){if(e===`tee`){this.ustawTryb(`tee`),this.okno=e;let n=(e,t)=>e+Math.random()*(t-e);this.tee=t?{s:n(45,95),obrot:n(-35,35),kat:n(0,180),zgiecie:0}:{s:70,obrot:0,kat:0,zgiecie:0},this.ustawGlebokosc(this.cel?.glebokosc??150),this.przeliczTee();return}this.ustawTryb(`tte`);let n=this.dane.punkty;this.okno=e,this.p.copy(Q(this.dane.okna[e])),this.p0.copy(this.p);let r=e===`koniuszkowe`?Q(n.MV).add(Q(n.TV)).multiplyScalar(.5):Q(n.LV).add(Q(n.AV)).multiplyScalar(.5);if(this.d.copy(r).sub(this.p).normalize(),this.d0.copy(this.d),this.u.set(1,0,0),this.ortonormalizuj(),this.ustawGlebokosc(e===`koniuszkowe`?165:150),t){let e=e=>(Math.random()*2-1)*e;this.obrot(e(55)),this.pochyl(e(13)),this.kolysz(e(9))}}ustawZasieg(e){this.ustawGlebokosc(e)}ustawCel(e){if(this.cel=e?this.dane.projekcje[e]:null,this.cel){let e=this.wzorzec.children[0];e.geometry.dispose(),e.geometry=new E().setFromPoints(this.punktyObrysu(this.cel.glebokosc)),this.wzorzec.matrix.copy(this.macierz(Q(this.cel.p),Q(this.cel.d),Q(this.cel.u))),this.tryb===`tee`&&this.ustawGlebokosc(this.cel.glebokosc)}}pokazWzorzec(e){this.wzorzec.visible=e&&!!this.cel}obrot(e){this.u.applyAxisAngle(this.d,f.degToRad(e)),this.ortonormalizuj()}pochyl(e){let t=this.d.clone();this.d.applyAxisAngle(this.u,f.degToRad(e)),this.d.angleTo(this.d0)>f.degToRad(58)&&this.d.copy(t),this.ortonormalizuj()}kolysz(e){let t=this.n,n=this.d.clone(),r=this.u.clone();this.d.applyAxisAngle(t,f.degToRad(e)),this.u.applyAxisAngle(t,f.degToRad(e)),this.d.angleTo(this.d0)>f.degToRad(58)&&(this.d.copy(n),this.u.copy(r)),this.ortonormalizuj()}przesun(e,t){let n=this.p.clone().addScaledVector(this.u,e).addScaledVector(this.n,t);n.distanceTo(this.p0)<=22&&this.p.copy(n)}skoczDoCelu(){this.cel&&(this.cel.tee?this.ustawTee({...this.cel.tee}):(this.p.copy(Q(this.cel.p)),this.d.copy(Q(this.cel.d)),this.u.copy(Q(this.cel.u)),this.ortonormalizuj()))}zgodnosc(){return this.cel?this.zgodnoscDla(this.cel):null}zgodnoscZ(e){let t=this.dane.projekcje[e];return t?this.zgodnoscDla(t):null}nalozLate(e,t,n){let r=new Uint8Array(e.length),i=new Uint8Array(e.length);for(let a=0;a<e.length;a++){let o=e[a];r[a]=this.echoDane[o],i[a]=this.etykiety[o],this.echoDane[o]=t[a],this.etykiety[o]=n[a]}this.laty.push({idx:e,echo:r,et:i}),this.tekstura.needsUpdate=!0,this.teksturaEt.needsUpdate=!0}ustawKolor(e){this.usMaterial.uniforms.uKolor.value=+!!e}ustawStrumienie(e){let t=this.usMaterial.uniforms;for(let n=0;n<8;n++){let r=e[n];t.uStrP.value[n].set(r?.dl??0,r?.r??0,r?.rozszerzanie??0,r?r.burzliwy?2:1:0),r&&(t.uStrC.value[n].set(...r.c),t.uStrN.value[n].set(...r.n).normalize(),t.uStrF.value[n].set(r.faza[0],r.faza[1]),t.uStrE.value[n].set(r.jamy[0]??0,r.jamy[1]??0,r.jamy[2]??0,r.jamy[3]??0))}}ustawAkineze(e){let t=this.usMaterial.uniforms;t.uAkinSila.value=e?e.sila:0,e&&t.uAkin.value.set(e.psi[0],e.psi[1],e.ax[0],e.ax[1]),t.uAkinKon.value=+!!e?.koniuszek}ustawRuchomaMase(e){let t=this.usMaterial.uniforms;t.uRuchC.value.set(e?.c[0]??0,e?.c[1]??0,e?.c[2]??0,e?e.r:0),t.uRuchA.value.set(e?.a[0]??0,e?.a[1]??0,e?.a[2]??0)}zdejmijLaty(){for(let e of this.laty.reverse())for(let t=0;t<e.idx.length;t++)this.echoDane[e.idx[t]]=e.echo[t],this.etykiety[e.idx[t]]=e.et[t];this.laty.length&&(this.tekstura.needsUpdate=!0,this.teksturaEt.needsUpdate=!0),this.laty=[]}zgodnoscDla(e){let t=Q(e.n),n=Q(e.d),r=this.n,i=$(r.angleTo(t)),a=Math.min(i,180-i),o=i>90,s=$(this.d.angleTo(n)),c=Math.abs(Q(e.srodek).sub(this.p).dot(r)),l=i/45*.5+s/40*.3+c/30*.2;return{katPlaszczyzny:a,katWiazki:s,odleglosc:c,procent:Math.round(100*(1-Math.min(1,l))),odwrocony:o,trafienie:!o&&a<=9&&s<=12&&c<=7}}podpisy(e){let[t,n,r]=this.dane.wymiary,i=this.dane.krok_mm,a=this.dane.poczatek_mm,o=this.glebokosc,s=this.usMaterial.uniforms.uProporcje.value,c=this.dane.segmenty,l=new Map,u=new Map,d=[],f=[],p=(e,t,n,r)=>{let i=e.get(t);i?(i.x+=n,i.y+=r,i.n+=1):e.set(t,{x:n,y:r,n:1})};for(let m=0;m<46;m++)for(let h=0;h<64;h++){let g=(h+.5)/64,_=(m+.5)/46,v=(g-.5)*o*s*1.03,y=_*o*1.05-o*.025;if(y<0||Math.hypot(v,y)>o||Math.abs(Math.atan2(v,y))>Math.PI/4)continue;let b=this.p.x+y*this.d.x+v*this.u.x,x=this.p.y+y*this.d.y+v*this.u.y,S=this.p.z+y*this.d.z+v*this.u.z,C=Math.floor((b-a[0])/i),w=Math.floor((x-a[1])/i),T=Math.floor((S-a[2])/i);if(C<0||w<0||T<0||C>=t||w>=n||T>=r)continue;let E=this.etykiety[C+t*(w+n*T)];if(E===1){if(!e.sciany&&!e.platki)continue;let t=b-c.poczatek[0],n=x-c.poczatek[1],r=S-c.poczatek[2],i=t*c.os[0]+n*c.os[1]+r*c.os[2],a=i/c.dlugosc,o=t-i*c.os[0],s=n-i*c.os[1],l=r-i*c.os[2],d=$(Math.atan2(o*c.e90[0]+s*c.e90[1]+l*c.e90[2],o*c.e0[0]+s*c.e0[1]+l*c.e0[2]));d<0&&(d+=360);let m=a<0?0:a<1/3?1:a<2/3?2:3,h=m===0?0:m===1?Math.floor((d+45)%360/90):Math.min(5,Math.floor(d/60));m>=2&&(d<60||d>=300)&&f.push({ux:g,uy:_}),e.sciany&&p(u,m*10+h,g,_)}else q[E]||J[E]?p(l,E,g,_):E===2&&d.push({ux:g,uy:_})}let m=[],h=[],g=new Set;if(e.platki&&this.tryb===`tee`)for(let e of[7,8,9]){let t=l.get(e);if(!t||t.n<2)continue;let n=this.platkiNaObrazie(e);n&&(g.add(J[e]),m.push(...n.podpisy),n.uwaga&&h.push(n.uwaga))}if(e.struktury){for(let[e,t]of l)if(J[e])t.n>=2&&m.push({nazwa:J[e],x:t.x/t.n,y:t.y/t.n,rodzaj:`zastawka`});else if(t.n>=(e>=60?5:14)){let n=this.wEtykiecie(e,t.x/t.n,t.y/t.n);m.push({nazwa:q[e],x:n.x,y:n.y,rodzaj:`jama`})}let t=this.n;for(let n of this.dane.punkty_opisowe){if(g.has(`MV`)&&(n.nazwa===`AML`||n.nazwa===`PML`)||g.has(`AV`)&&/^(NCC|RCC|LCC)$/.test(n.nazwa))continue;let r=Q(n.p).sub(this.p);if(Math.abs(r.dot(t))>4)continue;if(n.n&&n.kat){let e=$(t.angleTo(Q(n.n)));if(Math.min(e,180-e)>n.kat)continue}let i=r.dot(this.d),a=r.dot(this.u);if(i<4||Math.hypot(a,i)>o*.97||Math.abs(Math.atan2(a,i))>Math.PI/4-.04)continue;let c={x:a/(o*s*1.03)+.5,y:(i+o*.025)/(o*1.05)};if(!e.platki){m.push({nazwa:n.nazwa,...c,rodzaj:`punkt`});continue}let u=/^(NCC|RCC|LCC)$/.test(n.nazwa),d=l.get(34)??l.get(9);if(u&&d){let[e,t]=[d.x/d.n,d.y/d.n];for(let n of[2.4,2,1.6,1.3]){let[r,i]=[e+(c.x-e)*n,t+(c.y-t)*n];if([34,9].includes(this.etykietaW(r,i))){c.x=r,c.y=i;break}}}(n.nazwa===`RVOT`||n.nazwa===`LVOT`)&&Object.assign(c,this.wEtykiecie(n.nazwa===`RVOT`?31:30,c.x,c.y)),m.push({nazwa:n.nazwa,...c,rodzaj:u||n.nazwa===`AML`||n.nazwa===`PML`?`platek`:`punkt`})}}if(e.platki&&e.struktury){let t=(e,t,n)=>{if(t.length<n)return;let r=t.reduce((e,t)=>e+t.ux,0)/t.length,i=t.reduce((e,t)=>e+t.uy,0)/t.length,a=t.reduce((e,t)=>Math.hypot(t.ux-r,t.uy-i)<Math.hypot(e.ux-r,e.uy-i)?t:e);m.push({nazwa:e,x:a.ux,y:a.uy,rodzaj:`punkt`})},n=(e,t)=>(l.get(e)?.n??0)>=t;!e.sciany&&n(30,40)&&n(31,40)&&t(`IVS`,f,16);let r=[30,32,33,34].map(e=>l.get(e)).filter(e=>!!e);if(n(31,40)&&r.length&&d.length>=24){let e=e=>Math.min(...r.map(t=>Math.hypot((e.ux-t.x/t.n)*1.42,e.uy-t.y/t.n))),n=l.get(31),i=d.filter(e=>{let[t,r]=[(e.ux-n.x/n.n)*1.42,e.uy-n.y/n.n],i=Math.hypot(t,r)||1;for(let n=.02;n<=.16;n+=.02)if([1,7,8,9,30,32,33,34].includes(this.etykietaW(e.ux+t/i*n/1.42,e.uy+r/i*n)))return!1;return!0}).map(t=>({q:t,o:e(t)})).sort((e,t)=>t.o-e.o);t(`ściana RV`,i.slice(0,Math.ceil(i.length/2)).map(e=>e.q),12)}}let _=[];if(e.sciany){let e=l.get(30),t=t=>{let n=t.x/t.n,r=t.y/t.n;if(!e)return[n,r];let i=n-e.x/e.n,a=r-e.y/e.n,o=Math.hypot(i,a)||1;return[n+i/o*.035,r+a/o*.035]};for(let e=0;e<M.length;e++){let n=u.get(30+e),r=u.get(20+e),i={x:(n?.x??0)+(r?.x??0),y:(n?.y??0)+(r?.y??0),n:(n?.n??0)+(r?.n??0)};if(i.n<6)continue;let[a,o]=t(i);m.push({nazwa:M[e].krotko,x:a,y:o,rodzaj:`sciana`,kolor:M[e].kolor});let s=[...(n?.n??0)>=3?[`podstawny`]:[],...(r?.n??0)>=3?[`środkowy`]:[]];_.push({nazwa:`ściana ${M[e].nazwa}`,kolor:M[e].kolor,tetnica:M[e].tetnica,poziomy:s})}for(let e=0;e<X.length;e++){let n=u.get(10+e);if(!n||n.n<4)continue;let[r,i]=t(n);m.push({nazwa:X[e].krotko,x:r,y:i,rodzaj:`sciana`,kolor:X[e].kolor}),_.push({nazwa:`segment ${X[e].nazwa}`,kolor:X[e].kolor,tetnica:X[e].tetnica,poziomy:[]})}let n=u.get(0);if(n&&n.n>=4){let[e,r]=t(n);m.push({nazwa:Z.krotko,x:e,y:r,rodzaj:`sciana`,kolor:Z.kolor}),_.push({nazwa:Z.nazwa,kolor:Z.kolor,tetnica:Z.tetnica,poziomy:[]})}}return{podpisy:m,sciany:_,uwagi:h}}wEtykiecie(e,t,n){let r=(t,n)=>[[0,0],[.018,0],[-.018,0],[0,.025],[0,-.025]].every(([r,i])=>this.etykietaW(t+r,n+i)===e);for(let i of[!0,!1])for(let a=0;a<=.2;a+=.012)for(let o=0;o<(a?16:1);o++){let[s,c]=[t+a*Math.cos(o*Math.PI/8)/1.42,n+a*Math.sin(o*Math.PI/8)];if(i?r(s,c):this.etykietaW(s,c)===e)return{x:s,y:c}}return{x:t,y:n}}platkiNaObrazie(e){let t=this.glebokosc,n=this.usMaterial.uniforms.uProporcje.value,r=[],[i,a]=[0,0],[o,s]=[120,90];for(let t=0;t<s;t++)for(let n=0;n<o;n++){let[c,l]=[(n+.5)/o,(t+.5)/s];this.etykietaW(c,l)===e&&(r.push({ux:c,uy:l}),i+=c,a+=l)}if(r.length<6)return null;i/=r.length,a/=r.length;let c=e=>[(e.ux-i)*t*n*1.03,(e.uy-a)*t*1.05],[l,u,d]=[0,0,0];for(let e of r){let[t,n]=c(e);l+=t*t,u+=t*n,d+=n*n}let f=.5*Math.atan2(2*u,l-d),[p,m]=[Math.cos(f),Math.sin(f)],h=r.map(e=>({q:e,t:c(e)[0]*p+c(e)[1]*m})).sort((e,t)=>e.t-t.t),g=h[h.length-1].t-h[0].t,_=this.dane.punkty,v=this.n,y=e=>this.p.clone().sub(e).dot(v),b=Q(_.MV),x=this.dane.naczynia.find(e=>e.nazwa===`LAA`),S=e=>y(b)*v.dot(e.clone().sub(b).normalize()),C=U({zastawka:J[e],kat:this.tee.kat,przelyk:this.tee.s<this.dane.przelyk.s_wpust+40,dlugosc:g,bocznie:x?S(Q(x.c)):0,doPrzodu:S(Q(_.AV)),odAorty:Math.abs(y(Q(_.AV)))});if(!C)return null;let w=(C.kierunek===`wBok`?p>=0:m>=0)?h:[...h].reverse(),T=C.nazwy.length;return{podpisy:C.nazwy.map((e,t)=>{let{q:n}=w[Math.round((w.length-1)*(T===1?.5:.14+.72*t/(T-1)))];return{nazwa:e.skrot,x:n.ux,y:n.uy,rodzaj:`platek`,opis:e.opis}}),uwaga:C.uwaga}}etykietaW(e,t){let n=this.wokselW(e,t);return n<0?0:this.etykiety[n]}wokselW(e,t){let[n,r,i]=this.dane.wymiary,a=this.dane.krok_mm,o=this.dane.poczatek_mm,s=this.glebokosc,c=this.usMaterial.uniforms.uProporcje.value,l=(e-.5)*s*c*1.03,u=t*s*1.05-s*.025;if(u<0||Math.hypot(l,u)>s||Math.abs(Math.atan2(l,u))>Math.PI/4)return-1;let d=Math.floor((this.p.x+u*this.d.x+l*this.u.x-o[0])/a),f=Math.floor((this.p.y+u*this.d.y+l*this.u.y-o[1])/a),p=Math.floor((this.p.z+u*this.d.z+l*this.u.z-o[2])/a);return d<0||f<0||p<0||d>=n||f>=r||p>=i?-1:d+n*(f+r*p)}strukturaW(e,t,n=.03){let r=this.usMaterial.uniforms.uProporcje.value,i=e=>q[e]??J[e]??(e===1?`mięsień LV`:null),a=new Set;for(let o=-3;o<=3;o++)for(let s=-3;s<=3;s++){if(s*s+o*o>9)continue;let c=i(this.etykietaW(e+s/3*n,t+o/3*n*r));c&&a.add(c)}return{srodek:i(this.etykietaW(e,t)),wPoblizu:[...a]}}scianaWPunkcie(e,t){if(this.etykietaW(e,t)!==1)return null;let n=this.glebokosc,r=this.usMaterial.uniforms.uProporcje.value,i=(e-.5)*n*r*1.03,a=t*n*1.05-n*.025,o=this.dane.segmenty,s=this.p.x+a*this.d.x+i*this.u.x-o.poczatek[0],c=this.p.y+a*this.d.y+i*this.u.y-o.poczatek[1],l=this.p.z+a*this.d.z+i*this.u.z-o.poczatek[2],u=s*o.os[0]+c*o.os[1]+l*o.os[2];if(u/o.dlugosc<1/3)return`koniuszek`;let d=s-u*o.os[0],f=c-u*o.os[1],p=l-u*o.os[2],m=$(Math.atan2(d*o.e90[0]+f*o.e90[1]+p*o.e90[2],d*o.e0[0]+f*o.e0[1]+p*o.e0[2]));return m<0&&(m+=360),M[Math.min(5,Math.floor(m/60))].nazwa}scianaW(e,t,n=.03){let r=this.usMaterial.uniforms.uProporcje.value,i=new Set;for(let a=-3;a<=3;a++)for(let o=-3;o<=3;o++){if(o*o+a*a>9)continue;let s=this.scianaWPunkcie(e+o/3*n,t+a/3*n*r);s&&i.add(s)}return{srodek:this.scianaWPunkcie(e,t),wPoblizu:[...i]}}rozmiar(){let e=Math.min(window.devicePixelRatio||1,2);for(let[t,n]of[[this.usRenderer,this.usPlotno],[this.renderer3d,this.plotno3d]]){let r=n.clientWidth,i=n.clientHeight;r!==0&&i!==0&&(t.setPixelRatio(t===this.usRenderer?e*this.skalaUsg:e),t.setSize(r,i,!1))}let t=this.usPlotno.clientWidth,n=this.usPlotno.clientHeight;t&&n&&(this.usMaterial.uniforms.uProporcje.value=t/n);let r=this.plotno3d.clientWidth,i=this.plotno3d.clientHeight;r&&i&&(this.kamera.aspect=r/i,this.kamera.updateProjectionMatrix())}petla(e){let t=Math.min(.1,(e-this.ostatni)/1e3);if(this.ostatni=e,t<.1&&e-this.start>1500&&(this.klatki+=1,this.czasKlatek+=t,this.klatki>=40)){let e=this.czasKlatek/this.klatki;this.dopasowanie&&(this.czasPrzedZmiana&&e>this.czasPrzedZmiana*.9?(this.skalaUsg/=.75,this.dopasowanie=!1,this.rozmiar()):e>.028&&this.skalaUsg>.45?(this.czasPrzedZmiana=e,this.skalaUsg*=.75,this.rozmiar()):this.czasPrzedZmiana=0),this.klatki=0,this.czasKlatek=0}if(this.tryb===`tee`){let e=this.ruchTee;(e.s||e.obrot||e.kat||e.zgiecie)&&this.zmienTee({s:e.s*t,obrot:e.obrot*t,kat:e.kat*t,zgiecie:e.zgiecie*t})}this.ruch.obrot&&this.obrot(this.ruch.obrot*t),this.ruch.pochyl&&this.pochyl(this.ruch.pochyl*t),this.ruch.kolysz&&this.kolysz(this.ruch.kolysz*t);let n=(e-this.start)/1e3;this.usMaterial.uniforms.uCzas.value=n;let r=n/.86%1;this.fazaSerca=r,this.usMaterial.uniforms.uFaza.value=r;let i=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},a=this.usMaterial.uniforms;a.uSkurcz.value=this.bicie?i(0,.3,r)*(1-i(.34,.5,r)):0,a.uZamkAort.value=this.bicie?1-(i(.04,.08,r)-i(.34,.38,r)):1,a.uZamkMitr.value=this.bicie?1-(i(.44,.5,r)-i(.97,1,r)):1,this.glowica.matrix.copy(this.macierz(this.p,this.d,this.u)),this.usRenderer.render(this.usScena,this.usKamera),this.sterowanie.update(),this.renderer3d.render(this.scena,this.kamera),this.naKlatke?.(this.zgodnosc()),this.klatkaId=requestAnimationFrame(this.petla)}usun(e=!1){cancelAnimationFrame(this.klatkaId),this.naKlatke=null,this.sterowanie.dispose(),this.tekstura.dispose(),this.teksturaEt.dispose(),this.usMaterial.dispose(),this.usRenderer.dispose(),this.renderer3d.dispose(),(e||!this.usRenderer.domElement.isConnected)&&(this.usRenderer.forceContextLoss(),this.renderer3d.forceContextLoss())}};export{ie as i,G as n,K as r,se as t};