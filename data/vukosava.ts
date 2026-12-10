/*
  Vukosava najbolja drugarica — lokal 04 (1. sprat, levo). Zasebna strana /vukosava.
  Na sajtu je ranije bila „Vukosava bar" (radno ime). Copy je klijentov (stigao 10.12.2026,
  postoji i engleska verzija), ne prepravljati ga; samo su prave navodnice zamenjene sa „“.
  Fotke: originali van repoa u ../vukosava bar slike/ (stigle 04.12.2026), web u public/images/vukosava/.
  `slike` = karusel na strani, `vise` = ostatak koji ide samo u galeriju.
*/

const P = (w: number, h: number) => ({ w, h });
const D = "/images/vukosava/";

export const vukosava = {
  naziv: "Vukosava najbolja drugarica",
  telefon: { prikaz: "+381 63 535860", href: "tel:+38163535860" },
  podnaslov:
    "Smeštena na prvom spratu „20/44 house“, na adresi Karađorđeva 44, Vukosava najbolja drugarica jedan je od skrivenih dragulja beogradskog noćnog života.",
  pasusi: [
    "Prijatna atmosfera je ono što čini ovaj bar pravim izborom za neplanirani večernji izlazak s prijateljima i za duge opuštene razgovore uz koktel.",
    "Ono što Vukosavu posebno izdvaja jeste posvećenost kulturnim sadržajima. Tokom nedelje ovde se smenjuju večeri poezije, koncerti, plesne večeri, projekcije autorskih filmova i humanitarne akcije, dok su petak i subota rezervisani za muzičke selekcije rezident DJ-eva.",
    "Uz bogat izbor pića i mogućnost keteringa po dogovoru, „najbolja drugarica“ je jednako dobra i u organizaciji rođendanskih proslava i korporativnih zabava koje umesto suvoparnog protokola traže opušteniji ton i dobru energiju.",
    "Zahvaljujući neuobičajenom rasporedu (5 soba) i toplom ambijentu, ovde intimna druženja lako prerastaju u žurke koje se dugo pamte.",
    "Za sve informacije, rezervacije stolova i dogovore oko proslava i slobodnih termina, pišite nam u DM ili pozovite na broj +381 63 535860. Osim neradnog ponedeljka, Vukosava najbolja drugarica je tu za Vas svih ostalih dana od 18:00 do 01:00.",
  ],
  // Program iz drugog pasusa
  oznake: ["Večeri poezije", "Koncerti", "Plesne večeri", "Autorski filmovi", "Humanitarne akcije", "Rezident DJ-evi"],
  mesto: "Karađorđeva 44 · 1. sprat",
  vreme: "Utorak–nedelja 18:00–01:00 · Ponedeljak ne radi",
  // Nedelja iz drugog pasusa
  ritam: [
    { kad: "Tokom nedelje", sta: "Kultura" },
    { kad: "Petak i subota", sta: "Rezidenti" },
  ],
  zavrsna: "Intimna druženja lako prerastaju u žurke koje se dugo pamte.",
  poster: {
    src: D + "vuk-prolaz.jpg",
    alt: "Pogled kroz vrata na crveni neon i goste",
    pozicija: "50% 45%",
    ...P(1333, 2000),
  },
  slike: [
    { src: D + "vuk-sala.jpg", alt: "Sala Vukosava bara, crveni neon iznad prolaza", ...P(2000, 1325) },
    { src: "/images/lokal-vukosava-bar.jpg", alt: "Prazna soba sa foteljama, crveni neon iznad prolaza u sledeću sobu", ...P(1200, 1600) },
    { src: D + "vuk-pevacica.jpg", alt: "Pevačica za mikrofonom, gosti iza nje", ...P(2000, 1325) },
    { src: D + "vuk-neon-sladoled.jpg", alt: "Neon u obliku sladoleda na zidu od cigle", ...P(1346, 2000) },
    { src: D + "vuk-sank.jpg", alt: "Za šankom, polica sa flašama iza", ...P(2000, 1333) },
    { src: D + "vuk-stolovi.jpg", alt: "Gosti za stolovima, ogledala i lampe na zidu", ...P(2000, 1326) },
    { src: D + "vuk-ogledalo-gosti.jpg", alt: "Gošće uz okrugli sto i ogledalo u ljubičastom svetlu", ...P(2000, 1333) },
    { src: D + "vuk-nastup.jpg", alt: "Nastup pod reflektorom, ljubičasto svetlo", ...P(2000, 1337) },
    { src: D + "vuk-cvece.jpg", alt: "Pivo i plava vaza sa suvim cvećem", ...P(1333, 2000) },
    { src: D + "vuk-drugarice.jpg", alt: "Dve drugarice za stolom, gužva iza", ...P(2000, 1327) },
    { src: D + "vuk-disko-kugla.jpg", alt: "Disko kugla u ljubičastom svetlu", ...P(2000, 1333) },
    { src: D + "vuk-mikrofon.jpg", alt: "Devojka peva u ljubičastom svetlu", ...P(1333, 2000) },
    { src: D + "vuk-neon-gosti.jpg", alt: "Gosti za stolom uz neon u obliku sladoleda", ...P(2000, 1333) },
    { src: D + "vuk-poster-crveno.jpg", alt: "Uramljen poster u crvenom svetlu", ...P(1333, 2000) },
  ],
  vise: [
    { src: D + "vuk-selfi.jpg", alt: "Selfi troje gostiju pod roze svetlom", ...P(2000, 1333) },
    { src: D + "vuk-siluete.jpg", alt: "Siluete gostiju uz neon", ...P(1333, 2000) },
    { src: D + "vuk-pevacica-telefon.jpg", alt: "Pevačica sa telefonom za mikrofonom", ...P(2000, 1326) },
    { src: D + "vuk-neon-gost.jpg", alt: "Neon iznad gosta u šarenoj košulji", ...P(2000, 1333) },
    { src: D + "vuk-vino.jpg", alt: "Čaša vina u ljubičastom svetlu", ...P(1333, 2000) },
    { src: D + "vuk-zid-slike.jpg", alt: "Zid od cigle sa slikama i neonom", ...P(2000, 1333) },
    { src: D + "vuk-prozor.jpg", alt: "Siluete gostiju uz prozor i zid od cigle", ...P(2000, 1311) },
    { src: D + "vuk-ptice.jpg", alt: "Poster Hičkokovih „Ptica\" na zidu", ...P(1333, 2000) },
    { src: D + "vuk-ogledalo.jpg", alt: "Okruglo ogledalo na zidu od cigle", ...P(2000, 1333) },
    { src: D + "vuk-stolica.jpg", alt: "Stara stolica i ormarić u crvenom svetlu", ...P(2000, 1333) },
    { src: D + "vuk-sveca.jpg", alt: "Sveća na stolu u polumraku", ...P(1333, 2000) },
    { src: D + "vuk-flasa.jpg", alt: "Flaša likera na šanku", ...P(1333, 2000) },
  ],
} as const;
