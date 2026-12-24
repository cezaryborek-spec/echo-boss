import{x as e}from"./index-cvG15jr1.js";import{tt as t}from"./App-Dz_-VfXa.js";import{C as n,D as r,E as i,F as a,I as o,L as s,M as c,N as l,O as u,P as d,R as f,S as p,_ as m,a as h,b as g,d as _,f as v,g as y,h as b,i as x,j as S,l as C,m as w,n as T,o as E,p as D,s as O,t as k,u as A,v as j,w as M,x as N,y as P,z as F}from"./OrbitControls-XZBg6LM0.js";async function I(t){let n=await fetch(e(t));if(!n.ok)throw Error(`Nie udało się wczytać ${t} (${n.status})`);return n}async function L(e){let t=await(await I(e)).arrayBuffer(),n=new Uint8Array(t,0,2);if(n[0]!==31||n[1]!==139)return new Uint8Array(t);let r=new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Uint8Array(await new Response(r).arrayBuffer())}async function R(){let[e,t,n,r]=await Promise.all([I(`/serce/serce.json`).then(e=>e.json()),L(`/serce/echo.bin.gz`),L(`/serce/etykiety.bin.gz`),I(`/serce/powierzchnie.bin`).then(e=>e.arrayBuffer())]),[i,a,o]=e.wymiary;if(t.length!==i*a*o||n.length!==i*a*o)throw Error(`Dane serca są uszkodzone`);return{dane:e,echo:t,etykiety:n,powierzchnie:r}}var z={lv:{kolor:0xd9534f,krycie:.38},rv:{kolor:5214169,krycie:.32},la:{kolor:0xe58fb1,krycie:.36},ra:{kolor:8369382,krycie:.32},aorta:{kolor:0xe04040,krycie:.45},pien_plucny:{kolor:3895247,krycie:.45},zastawki:{kolor:0xf5f0d0,krycie:.95}},B={30:`LV`,31:`RV`,32:`LA`,33:`RA`,34:`Ao`,35:`PA`,41:`Ao zst.`,60:`LAA`,61:`LSPV`,62:`LIPV`,63:`RIPV`,64:`RSPV`,65:`SVC`,66:`IVC`},V={7:`MV`,8:`TV`,9:`AV`,10:`PV`},H=null;function U(){return H??=R().catch(e=>{throw H=null,e})}var W=[{nazwa:`koniuszkowy przegrodowy`,krotko:`kon. przegr.`,tetnica:`LAD`,kolor:`#e0559b`},{nazwa:`koniuszkowy przedni`,krotko:`kon. przedni`,tetnica:`LAD`,kolor:`#f8e71c`},{nazwa:`koniuszkowy boczny`,krotko:`kon. boczny`,tetnica:`LCx`,kolor:`#5fdc8f`},{nazwa:`koniuszkowy dolny`,krotko:`kon. dolny`,tetnica:`RCA`,kolor:`#4a90e2`}],G={nazwa:`koniuszek (segment 17)`,krotko:`koniuszek`,tetnica:`LAD`,kolor:`#ff5c7a`},K=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,q=`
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
`;function J(e){return new f(e[0],e[1],e[2])}function Y(e){return e*180/Math.PI}var X=class{dane;usRenderer;usScena=new c;usKamera=new i(-1,1,1,-1,0,1);usMaterial;renderer3d;scena=new c;kamera=new r(32,1,5,3e3);sterowanie;glowica=new w;wzorzec=new w;wachlarz;tekstura;teksturaEt;klatkaId=0;start=performance.now();ostatni=performance.now();skalaUsg=1;klatki=0;czasKlatek=0;dopasowanie=!0;czasPrzedZmiana=0;usPlotno;plotno3d;etykiety;echoDane;laty=[];korpus;koncowkaTee;sondaTee=null;przelyk3d;sondaDo=-1;tryb=`tte`;tee={s:70,obrot:0,kat:0,zgiecie:0};ruchTee={s:0,obrot:0,kat:0,zgiecie:0};p=new f;d=new f(0,1,0);u=new f(1,0,0);d0=new f(0,1,0);p0=new f;glebokosc=150;okno=``;cel=null;ruch={obrot:0,pochyl:0,kolysz:0};bicie=!0;fazaSerca=0;naKlatke=null;constructor(e,t,r){this.dane=r.dane,this.etykiety=r.etykiety,this.echoDane=r.echo,this.usPlotno=e,this.plotno3d=t;let[i,c,g]=r.dane.wymiary;this.usRenderer=new T({canvas:e,antialias:!1}),this.tekstura=new A(r.echo,i,c,g),this.tekstura.format=S,this.tekstura.type=o,this.tekstura.minFilter=j,this.tekstura.magFilter=j,this.tekstura.unpackAlignment=1,this.tekstura.needsUpdate=!0,this.teksturaEt=new A(r.etykiety,i,c,g),this.teksturaEt.format=S,this.teksturaEt.type=o,this.teksturaEt.minFilter=M,this.teksturaEt.magFilter=M,this.teksturaEt.unpackAlignment=1,this.teksturaEt.needsUpdate=!0;let v=r.dane.krok_mm;this.usMaterial=new l({glslVersion:D,vertexShader:K,fragmentShader:q,depthTest:!1,uniforms:{uVol:{value:this.tekstura},uEt:{value:this.teksturaEt},uKoniuszek:{value:J(r.dane.punkty.koniuszek)},uOs:{value:J(r.dane.os_dluga_lv)},uDlugosc:{value:r.dane.dlugosc_lv_mm},uSkurcz:{value:0},uZamkMitr:{value:1},uZamkAort:{value:1},uP:{value:this.p},uD:{value:this.d},uU:{value:this.u},uPoczatek:{value:J(r.dane.poczatek_mm)},uRozmiar:{value:new f(i*v,c*v,g*v)},uGlebokosc:{value:this.glebokosc},uProporcje:{value:1.42},uPolkat:{value:Math.PI/4},uCzas:{value:0},uWzmocnienie:{value:1.25},uTlo:{value:58/255},uE0:{value:J(r.dane.segmenty.e0)},uE90:{value:J(r.dane.segmenty.e90)},uSciany:{value:0},uFaza:{value:0},uAkin:{value:new F(0,0,0,0)},uAkinKon:{value:0},uAkinSila:{value:0},uRuchC:{value:new F(0,0,0,0)},uRuchA:{value:new f},uKolor:{value:0},uStrC:{value:Array.from({length:8},()=>new f)},uStrN:{value:Array.from({length:8},()=>new f(0,0,1))},uStrP:{value:Array.from({length:8},()=>new F)},uStrF:{value:Array.from({length:8},()=>new s)},uStrE:{value:Array.from({length:8},()=>new F)}}}),this.usScena.add(new N(new u(2,2),this.usMaterial)),this.renderer3d=new T({canvas:t,antialias:!0,alpha:!0}),this.kamera.up.set(0,0,1);let w=r.dane.punkty,P=J(w.LV).add(J(w.RV)).add(J(w.LA)).add(J(w.RA)).multiplyScalar(.25);this.kamera.position.copy(P).add(new f(60,-400,70)),this.sterowanie=new k(this.kamera,t),this.sterowanie.target.copy(P),this.sterowanie.enablePan=!1,this.sterowanie.minDistance=180,this.sterowanie.maxDistance=700,this.sterowanie.update(),this.scena.add(new b(0xffffff,3359829,1.6));let I=new _(0xffffff,1.4);I.position.set(-150,-300,250),this.scena.add(I);for(let[e,t]of Object.entries(r.dane.powierzchnie)){let i=new E,a=new Float32Array(r.powierzchnie,t.wierzcholki[0],t.wierzcholki[1]),o=new Uint32Array(r.powierzchnie,t.trojkaty[0],t.trojkaty[1]);i.setAttribute(`position`,new h(a,3)),i.setIndex(new h(o,1)),i.computeVertexNormals();let s=z[e]??{kolor:0xaaaaaa,krycie:.3},c=new n({color:s.kolor,transparent:s.krycie<.9,opacity:s.krycie,side:2,depthWrite:s.krycie>=.9,roughness:.65});this.scena.add(new N(i,c))}let L=new f(0,1,0);for(let e of r.dane.naczynia){let t=e.nazwa===`AO_ZST`?0xe04040:e.nazwa===`SVC`||e.nazwa===`IVC`?8369382:0xe58fb1,r=new N(new C(e.r*e.zwezenie,e.r,e.dl,18,1,e.zwezenie===1),new n({color:t,transparent:!0,opacity:.34,side:2,depthWrite:!1,roughness:.65})),i=J(e.n).normalize();r.position.copy(J(e.c)).addScaledVector(i,e.dl/2),r.quaternion.setFromUnitVectors(L,i),this.scena.add(r)}let R=new O(r.dane.przelyk.punkty.filter((e,t)=>t%6==0).map(J));this.przelyk3d=new N(new a(R,60,6.5,10),new n({color:0xd8c39a,transparent:!0,opacity:.2,side:2,depthWrite:!1})),this.przelyk3d.visible=!1,this.scena.add(this.przelyk3d);let B=new N(new C(9,6,46,20).translate(0,-25,0),new n({color:0xdfe6ee,roughness:.4}));this.korpus=B,this.koncowkaTee=new N(new x(11,5,15).translate(0,-3,0),new n({color:0xdfe6ee,roughness:.4})),this.koncowkaTee.visible=!1;let V=new N(new d(3.2,12,12).translate(8,-14,0),new n({color:0xffb454,emissive:7027200}));this.wachlarz=new N(this.geometriaWachlarza(this.glebokosc),new p({color:3526852,transparent:!0,opacity:.3,side:2,depthWrite:!1})),this.glowica.add(B,this.koncowkaTee,V,this.wachlarz),this.glowica.matrixAutoUpdate=!1,this.scena.add(this.glowica);let H=new m(new E,new y({color:4906624,transparent:!0,opacity:.9}));this.wzorzec.add(H),this.wzorzec.matrixAutoUpdate=!1,this.wzorzec.visible=!1,this.scena.add(this.wzorzec),this.rozmiar(),this.petla=this.petla.bind(this),this.klatkaId=requestAnimationFrame(this.petla)}geometriaWachlarza(e){let t=[0,0,0],n=[];for(let r=0;r<=24;r++){let i=-Math.PI/4+r/24*(Math.PI/2);t.push(Math.sin(i)*e,Math.cos(i)*e,0),r>0&&n.push(0,r,r+1)}let r=new E;return r.setAttribute(`position`,new v(t,3)),r.setIndex(n),r}punktyObrysu(e){let t=[new f(0,0,0)];for(let n=0;n<=24;n++){let r=-Math.PI/4+n/24*(Math.PI/2);t.push(new f(Math.sin(r)*e,Math.cos(r)*e,0))}return t}macierz(e,t,n){let r=new f().crossVectors(t,n);return new g().makeBasis(n,t,r.negate()).setPosition(e)}ortonormalizuj(){this.d.normalize(),this.u.addScaledVector(this.d,-this.u.dot(this.d)).normalize()}get n(){return new f().crossVectors(this.d,this.u)}ustawGlebokosc(e){e!==this.glebokosc&&(this.glebokosc=e,this.usMaterial.uniforms.uGlebokosc.value=e,this.wachlarz.geometry.dispose(),this.wachlarz.geometry=this.geometriaWachlarza(e))}ustawTryb(e){if(e===this.tryb)return;this.tryb=e,this.korpus.visible=e===`tte`,this.koncowkaTee.visible=e===`tee`,this.przelyk3d.visible=e===`tee`,this.sondaTee&&(this.sondaTee.visible=e===`tee`);let t=this.sterowanie.target;this.kamera.position.copy(t).add(e===`tee`?new f(250,330,90):new f(60,-400,70)),this.sterowanie.update()}przeliczTee(){let e=this.dane.przelyk,t=e.punkty.length,r=this.tee;r.s=P.clamp(r.s,0,t-1.001),r.obrot=P.clamp(r.obrot,-180,180),r.kat=P.clamp(r.kat,0,180),r.zgiecie=P.clamp(r.zgiecie,-45,50);let i=Math.min(Math.floor(r.s),t-2),o=r.s-i,s=(e,t)=>new f(e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o),c=s(e.styczne[i],e.styczne[i+1]).normalize(),l=s(e.czolo[i],e.czolo[i+1]);l.addScaledVector(c,-l.dot(c)).normalize(),l.applyAxisAngle(c,P.degToRad(r.obrot));let u=new f().crossVectors(l,c),d=P.degToRad(r.zgiecie),p=P.degToRad(r.kat);this.p.copy(s(e.punkty[i],e.punkty[i+1])),this.d.copy(l).multiplyScalar(Math.cos(d)).addScaledVector(c,-Math.sin(d));let m=c.clone().multiplyScalar(-Math.cos(d)).addScaledVector(l,-Math.sin(d));if(this.u.copy(u).multiplyScalar(Math.cos(p)).addScaledVector(m,Math.sin(p)),this.ortonormalizuj(),Math.abs(r.s-this.sondaDo)>1.5||!this.sondaTee){this.sondaDo=r.s;let t=e.punkty.slice(0,i+2).filter((e,t,n)=>t%5==0||t===n.length-1).map(J);if(t.length>=2){let e=new a(new O(t),Math.max(8,t.length*2),3.2,8);this.sondaTee?(this.sondaTee.geometry.dispose(),this.sondaTee.geometry=e):(this.sondaTee=new N(e,new n({color:0x9aa7b5,roughness:.5})),this.scena.add(this.sondaTee))}}}ustawTee(e){Object.assign(this.tee,e),this.przeliczTee()}zmienTee(e){for(let t of Object.keys(e))this.tee[t]+=e[t]??0;this.przeliczTee()}ustawKamere(e,t,n){this.kamera.position.copy(this.sterowanie.target).add(new f(e,t,n)),this.sterowanie.update()}wyroznijPrzelyk(e){let t=this.przelyk3d.material;t.opacity=e?.5:.2,t.color.set(e?0xf2d58a:0xd8c39a)}pokazSciany(e){this.usMaterial.uniforms.uSciany.value=+!!e}ustawOkno(e,t=!0){if(e===`tee`){this.ustawTryb(`tee`),this.okno=e;let n=(e,t)=>e+Math.random()*(t-e);this.tee=t?{s:n(45,95),obrot:n(-35,35),kat:n(0,180),zgiecie:0}:{s:70,obrot:0,kat:0,zgiecie:0},this.ustawGlebokosc(this.cel?.glebokosc??150),this.przeliczTee();return}this.ustawTryb(`tte`);let n=this.dane.punkty;this.okno=e,this.p.copy(J(this.dane.okna[e])),this.p0.copy(this.p);let r=e===`koniuszkowe`?J(n.MV).add(J(n.TV)).multiplyScalar(.5):J(n.LV).add(J(n.AV)).multiplyScalar(.5);if(this.d.copy(r).sub(this.p).normalize(),this.d0.copy(this.d),this.u.set(1,0,0),this.ortonormalizuj(),this.ustawGlebokosc(e===`koniuszkowe`?165:150),t){let e=e=>(Math.random()*2-1)*e;this.obrot(e(55)),this.pochyl(e(13)),this.kolysz(e(9))}}ustawCel(e){if(this.cel=e?this.dane.projekcje[e]:null,this.cel){let e=this.wzorzec.children[0];e.geometry.dispose(),e.geometry=new E().setFromPoints(this.punktyObrysu(this.cel.glebokosc)),this.wzorzec.matrix.copy(this.macierz(J(this.cel.p),J(this.cel.d),J(this.cel.u))),this.tryb===`tee`&&this.ustawGlebokosc(this.cel.glebokosc)}}pokazWzorzec(e){this.wzorzec.visible=e&&!!this.cel}obrot(e){this.u.applyAxisAngle(this.d,P.degToRad(e)),this.ortonormalizuj()}pochyl(e){let t=this.d.clone();this.d.applyAxisAngle(this.u,P.degToRad(e)),this.d.angleTo(this.d0)>P.degToRad(58)&&this.d.copy(t),this.ortonormalizuj()}kolysz(e){let t=this.n,n=this.d.clone(),r=this.u.clone();this.d.applyAxisAngle(t,P.degToRad(e)),this.u.applyAxisAngle(t,P.degToRad(e)),this.d.angleTo(this.d0)>P.degToRad(58)&&(this.d.copy(n),this.u.copy(r)),this.ortonormalizuj()}przesun(e,t){let n=this.p.clone().addScaledVector(this.u,e).addScaledVector(this.n,t);n.distanceTo(this.p0)<=22&&this.p.copy(n)}skoczDoCelu(){this.cel&&(this.cel.tee?this.ustawTee({...this.cel.tee}):(this.p.copy(J(this.cel.p)),this.d.copy(J(this.cel.d)),this.u.copy(J(this.cel.u)),this.ortonormalizuj()))}zgodnosc(){return this.cel?this.zgodnoscDla(this.cel):null}zgodnoscZ(e){let t=this.dane.projekcje[e];return t?this.zgodnoscDla(t):null}nalozLate(e,t,n){let r=new Uint8Array(e.length),i=new Uint8Array(e.length);for(let a=0;a<e.length;a++){let o=e[a];r[a]=this.echoDane[o],i[a]=this.etykiety[o],this.echoDane[o]=t[a],this.etykiety[o]=n[a]}this.laty.push({idx:e,echo:r,et:i}),this.tekstura.needsUpdate=!0,this.teksturaEt.needsUpdate=!0}ustawKolor(e){this.usMaterial.uniforms.uKolor.value=+!!e}ustawStrumienie(e){let t=this.usMaterial.uniforms;for(let n=0;n<8;n++){let r=e[n];t.uStrP.value[n].set(r?.dl??0,r?.r??0,r?.rozszerzanie??0,r?r.burzliwy?2:1:0),r&&(t.uStrC.value[n].set(...r.c),t.uStrN.value[n].set(...r.n).normalize(),t.uStrF.value[n].set(r.faza[0],r.faza[1]),t.uStrE.value[n].set(r.jamy[0]??0,r.jamy[1]??0,r.jamy[2]??0,r.jamy[3]??0))}}ustawAkineze(e){let t=this.usMaterial.uniforms;t.uAkinSila.value=e?e.sila:0,e&&t.uAkin.value.set(e.psi[0],e.psi[1],e.ax[0],e.ax[1]),t.uAkinKon.value=+!!e?.koniuszek}ustawRuchomaMase(e){let t=this.usMaterial.uniforms;t.uRuchC.value.set(e?.c[0]??0,e?.c[1]??0,e?.c[2]??0,e?e.r:0),t.uRuchA.value.set(e?.a[0]??0,e?.a[1]??0,e?.a[2]??0)}zdejmijLaty(){for(let e of this.laty.reverse())for(let t=0;t<e.idx.length;t++)this.echoDane[e.idx[t]]=e.echo[t],this.etykiety[e.idx[t]]=e.et[t];this.laty.length&&(this.tekstura.needsUpdate=!0,this.teksturaEt.needsUpdate=!0),this.laty=[]}zgodnoscDla(e){let t=J(e.n),n=J(e.d),r=this.n,i=Y(r.angleTo(t)),a=Math.min(i,180-i),o=i>90,s=Y(this.d.angleTo(n)),c=Math.abs(J(e.srodek).sub(this.p).dot(r)),l=i/45*.5+s/40*.3+c/30*.2;return{katPlaszczyzny:a,katWiazki:s,odleglosc:c,procent:Math.round(100*(1-Math.min(1,l))),odwrocony:o,trafienie:!o&&a<=9&&s<=12&&c<=7}}podpisy(e){let[n,r,i]=this.dane.wymiary,a=this.dane.krok_mm,o=this.dane.poczatek_mm,s=this.glebokosc,c=this.usMaterial.uniforms.uProporcje.value,l=this.dane.segmenty,u=new Map,d=new Map,f=(e,t,n,r)=>{let i=e.get(t);i?(i.x+=n,i.y+=r,i.n+=1):e.set(t,{x:n,y:r,n:1})};for(let t=0;t<46;t++)for(let p=0;p<64;p++){let m=(p+.5)/64,h=(t+.5)/46,g=(m-.5)*s*c*1.03,_=h*s*1.05-s*.025;if(_<0||Math.hypot(g,_)>s||Math.abs(Math.atan2(g,_))>Math.PI/4)continue;let v=this.p.x+_*this.d.x+g*this.u.x,y=this.p.y+_*this.d.y+g*this.u.y,b=this.p.z+_*this.d.z+g*this.u.z,x=Math.floor((v-o[0])/a),S=Math.floor((y-o[1])/a),C=Math.floor((b-o[2])/a);if(x<0||S<0||C<0||x>=n||S>=r||C>=i)continue;let w=this.etykiety[x+n*(S+r*C)];if(w===1){if(!e.sciany)continue;let t=v-l.poczatek[0],n=y-l.poczatek[1],r=b-l.poczatek[2],i=t*l.os[0]+n*l.os[1]+r*l.os[2],a=i/l.dlugosc,o=t-i*l.os[0],s=n-i*l.os[1],c=r-i*l.os[2],u=Y(Math.atan2(o*l.e90[0]+s*l.e90[1]+c*l.e90[2],o*l.e0[0]+s*l.e0[1]+c*l.e0[2]));u<0&&(u+=360);let p=a<0?0:a<1/3?1:a<2/3?2:3,g=p===0?0:p===1?Math.floor((u+45)%360/90):Math.min(5,Math.floor(u/60));f(d,p*10+g,m,h)}else(B[w]||V[w])&&f(u,w,m,h)}let p=[];if(e.struktury){for(let[e,t]of u)V[e]?t.n>=2&&p.push({nazwa:V[e],x:t.x/t.n,y:t.y/t.n,rodzaj:`zastawka`}):t.n>=(e>=60?5:14)&&p.push({nazwa:B[e],x:t.x/t.n,y:t.y/t.n,rodzaj:`jama`});let e=this.n;for(let t of this.dane.punkty_opisowe){let n=J(t.p).sub(this.p);if(Math.abs(n.dot(e))>4)continue;if(t.n&&t.kat){let n=Y(e.angleTo(J(t.n)));if(Math.min(n,180-n)>t.kat)continue}let r=n.dot(this.d),i=n.dot(this.u);r<4||Math.hypot(i,r)>s*.97||Math.abs(Math.atan2(i,r))>Math.PI/4-.04||p.push({nazwa:t.nazwa,x:i/(s*c*1.03)+.5,y:(r+s*.025)/(s*1.05),rodzaj:`punkt`})}}let m=[];if(e.sciany){let e=u.get(30),n=t=>{let n=t.x/t.n,r=t.y/t.n;if(!e)return[n,r];let i=n-e.x/e.n,a=r-e.y/e.n,o=Math.hypot(i,a)||1;return[n+i/o*.035,r+a/o*.035]};for(let e=0;e<t.length;e++){let r=d.get(30+e),i=d.get(20+e),a={x:(r?.x??0)+(i?.x??0),y:(r?.y??0)+(i?.y??0),n:(r?.n??0)+(i?.n??0)};if(a.n<6)continue;let[o,s]=n(a);p.push({nazwa:t[e].krotko,x:o,y:s,rodzaj:`sciana`,kolor:t[e].kolor});let c=[...(r?.n??0)>=3?[`podstawny`]:[],...(i?.n??0)>=3?[`środkowy`]:[]];m.push({nazwa:`ściana ${t[e].nazwa}`,kolor:t[e].kolor,tetnica:t[e].tetnica,poziomy:c})}for(let e=0;e<W.length;e++){let t=d.get(10+e);if(!t||t.n<4)continue;let[r,i]=n(t);p.push({nazwa:W[e].krotko,x:r,y:i,rodzaj:`sciana`,kolor:W[e].kolor}),m.push({nazwa:`segment ${W[e].nazwa}`,kolor:W[e].kolor,tetnica:W[e].tetnica,poziomy:[]})}let r=d.get(0);if(r&&r.n>=4){let[e,t]=n(r);p.push({nazwa:G.krotko,x:e,y:t,rodzaj:`sciana`,kolor:G.kolor}),m.push({nazwa:G.nazwa,kolor:G.kolor,tetnica:G.tetnica,poziomy:[]})}}return{podpisy:p,sciany:m}}etykietaW(e,t){let n=this.wokselW(e,t);return n<0?0:this.etykiety[n]}wokselW(e,t){let[n,r,i]=this.dane.wymiary,a=this.dane.krok_mm,o=this.dane.poczatek_mm,s=this.glebokosc,c=this.usMaterial.uniforms.uProporcje.value,l=(e-.5)*s*c*1.03,u=t*s*1.05-s*.025;if(u<0||Math.hypot(l,u)>s||Math.abs(Math.atan2(l,u))>Math.PI/4)return-1;let d=Math.floor((this.p.x+u*this.d.x+l*this.u.x-o[0])/a),f=Math.floor((this.p.y+u*this.d.y+l*this.u.y-o[1])/a),p=Math.floor((this.p.z+u*this.d.z+l*this.u.z-o[2])/a);return d<0||f<0||p<0||d>=n||f>=r||p>=i?-1:d+n*(f+r*p)}strukturaW(e,t,n=.03){let r=this.usMaterial.uniforms.uProporcje.value,i=e=>B[e]??V[e]??(e===1?`mięsień LV`:null),a=new Set;for(let o=-3;o<=3;o++)for(let s=-3;s<=3;s++){if(s*s+o*o>9)continue;let c=i(this.etykietaW(e+s/3*n,t+o/3*n*r));c&&a.add(c)}return{srodek:i(this.etykietaW(e,t)),wPoblizu:[...a]}}scianaWPunkcie(e,n){if(this.etykietaW(e,n)!==1)return null;let r=this.glebokosc,i=this.usMaterial.uniforms.uProporcje.value,a=(e-.5)*r*i*1.03,o=n*r*1.05-r*.025,s=this.dane.segmenty,c=this.p.x+o*this.d.x+a*this.u.x-s.poczatek[0],l=this.p.y+o*this.d.y+a*this.u.y-s.poczatek[1],u=this.p.z+o*this.d.z+a*this.u.z-s.poczatek[2],d=c*s.os[0]+l*s.os[1]+u*s.os[2];if(d/s.dlugosc<1/3)return`koniuszek`;let f=c-d*s.os[0],p=l-d*s.os[1],m=u-d*s.os[2],h=Y(Math.atan2(f*s.e90[0]+p*s.e90[1]+m*s.e90[2],f*s.e0[0]+p*s.e0[1]+m*s.e0[2]));return h<0&&(h+=360),t[Math.min(5,Math.floor(h/60))].nazwa}scianaW(e,t,n=.03){let r=this.usMaterial.uniforms.uProporcje.value,i=new Set;for(let a=-3;a<=3;a++)for(let o=-3;o<=3;o++){if(o*o+a*a>9)continue;let s=this.scianaWPunkcie(e+o/3*n,t+a/3*n*r);s&&i.add(s)}return{srodek:this.scianaWPunkcie(e,t),wPoblizu:[...i]}}rozmiar(){let e=Math.min(window.devicePixelRatio||1,2);for(let[t,n]of[[this.usRenderer,this.usPlotno],[this.renderer3d,this.plotno3d]]){let r=n.clientWidth,i=n.clientHeight;r!==0&&i!==0&&(t.setPixelRatio(t===this.usRenderer?e*this.skalaUsg:e),t.setSize(r,i,!1))}let t=this.usPlotno.clientWidth,n=this.usPlotno.clientHeight;t&&n&&(this.usMaterial.uniforms.uProporcje.value=t/n);let r=this.plotno3d.clientWidth,i=this.plotno3d.clientHeight;r&&i&&(this.kamera.aspect=r/i,this.kamera.updateProjectionMatrix())}petla(e){let t=Math.min(.1,(e-this.ostatni)/1e3);if(this.ostatni=e,t<.1&&e-this.start>1500&&(this.klatki+=1,this.czasKlatek+=t,this.klatki>=40)){let e=this.czasKlatek/this.klatki;this.dopasowanie&&(this.czasPrzedZmiana&&e>this.czasPrzedZmiana*.9?(this.skalaUsg/=.75,this.dopasowanie=!1,this.rozmiar()):e>.028&&this.skalaUsg>.45?(this.czasPrzedZmiana=e,this.skalaUsg*=.75,this.rozmiar()):this.czasPrzedZmiana=0),this.klatki=0,this.czasKlatek=0}if(this.tryb===`tee`){let e=this.ruchTee;(e.s||e.obrot||e.kat||e.zgiecie)&&this.zmienTee({s:e.s*t,obrot:e.obrot*t,kat:e.kat*t,zgiecie:e.zgiecie*t})}this.ruch.obrot&&this.obrot(this.ruch.obrot*t),this.ruch.pochyl&&this.pochyl(this.ruch.pochyl*t),this.ruch.kolysz&&this.kolysz(this.ruch.kolysz*t);let n=(e-this.start)/1e3;this.usMaterial.uniforms.uCzas.value=n;let r=n/.86%1;this.fazaSerca=r,this.usMaterial.uniforms.uFaza.value=r;let i=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},a=this.usMaterial.uniforms;a.uSkurcz.value=this.bicie?i(0,.3,r)*(1-i(.34,.5,r)):0,a.uZamkAort.value=this.bicie?1-(i(.04,.08,r)-i(.34,.38,r)):1,a.uZamkMitr.value=this.bicie?1-(i(.44,.5,r)-i(.97,1,r)):1,this.glowica.matrix.copy(this.macierz(this.p,this.d,this.u)),this.usRenderer.render(this.usScena,this.usKamera),this.sterowanie.update(),this.renderer3d.render(this.scena,this.kamera),this.naKlatke?.(this.zgodnosc()),this.klatkaId=requestAnimationFrame(this.petla)}usun(e=!1){cancelAnimationFrame(this.klatkaId),this.naKlatke=null,this.sterowanie.dispose(),this.tekstura.dispose(),this.teksturaEt.dispose(),this.usMaterial.dispose(),this.usRenderer.dispose(),this.renderer3d.dispose(),(e||!this.usRenderer.domElement.isConnected)&&(this.usRenderer.forceContextLoss(),this.renderer3d.forceContextLoss())}};export{U as i,L as n,R as r,X as t};