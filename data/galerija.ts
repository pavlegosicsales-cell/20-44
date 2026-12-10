/*
  Sve fotografije sajta na jednom mestu, za /galerija i filtere po lokalima.
  `lokal` je slug iz data/lokali.ts, ili "kuca" za detalje koji ne pripadaju jednom lokalu
  (hodnik, neon, stari putokaz sa splava).

  Nove fotke (02.12.2026, Drive „2044 fotke za sajt"): originali stoje van repoa u `20/slike/`
  (TIFF-ovi do 37 MB), web verzije u public/images/galerija/ (najduža strana 2000px, q80).
  Fotke lokala sa svojim stranama se ne dupliraju ovde: uzimaju se iz data/gore.ts,
  data/opservatorijum.ts i data/stajga.ts.
*/

import { gore } from "@/data/gore";
import { opservatorijum } from "@/data/opservatorijum";
import { stajga } from "@/data/stajga";
import { prkos } from "@/data/prkos";

export type Fotka = { src: string; alt: string; w: number; h: number; lokal: string };

const G = "/images/galerija/";

const klub: Fotka[] = [
  { src: G + "klub-kugla-laseri.jpg", alt: "Disko kugla i crveni laseri iznad podijuma", w: 1336, h: 2000, lokal: "main-klub" },
  { src: G + "klub-prvi-red.jpg", alt: "Prvi red ispred DJ pulta u crvenom svetlu", w: 2000, h: 1336, lokal: "main-klub" },
  { src: G + "klub-ruka-plavo.jpg", alt: "Ruka u vazduhu pod plavim reflektorima", w: 2000, h: 1336, lokal: "main-klub" },
  { src: G + "klub-svetla.jpg", alt: "Pun podijum, crveni zraci preko publike", w: 2000, h: 1336, lokal: "main-klub" },
  { src: G + "klub-ruke-gore.jpg", alt: "Ruke gore na podijumu, crveno svetlo", w: 2000, h: 1336, lokal: "main-klub" },
  { src: G + "klub-ruke-kugla.jpg", alt: "Publika ispod disko kugle i crvenih neonskih linija", w: 1336, h: 2000, lokal: "main-klub" },
  { src: G + "klub-torbica.jpg", alt: "Detalj: torbica i tetovaža u crvenom svetlu", w: 1336, h: 2000, lokal: "main-klub" },
  { src: "/images/club-1.jpg", alt: "Podijum pod plavim laserima i crvenim zavesama", w: 1836, h: 1072, lokal: "main-klub" },
  { src: "/images/club-6.jpg", alt: "DJ-evi i publika ispred zida sa plakatima", w: 1170, h: 780, lokal: "main-klub" },
  { src: "/images/club-2.jpg", alt: "Pogled odozgo na DJ pult i publiku", w: 1170, h: 1560, lokal: "main-klub" },
  { src: "/images/club-7.jpg", alt: "DJ za pultom u pokretu, topla svetla", w: 1170, h: 782, lokal: "main-klub" },
  { src: "/images/club-5.jpg", alt: "Portret DJ-a ispred betonskog zida", w: 1170, h: 1560, lokal: "main-klub" },
  { src: "/images/club-4.jpg", alt: "DJ sa kačketom za pultom, tragovi svetla", w: 1170, h: 1560, lokal: "main-klub" },
  { src: "/images/club-3.jpg", alt: "Publika i DJ u mraku", w: 1170, h: 1560, lokal: "main-klub" },
];

const basta: Fotka[] = [
  { src: G + "basta-koncert-3.jpg", alt: "Koncert u bašti odozgo, puna bašta i crvene LED linije na lozi", w: 2000, h: 2000, lokal: "basta" },
  { src: G + "basta-koncert-1.jpg", alt: "Bend svira u bašti, publika pod plavim i žutim svetlom", w: 2000, h: 1500, lokal: "basta" },
  { src: G + "basta-koncert-2.jpg", alt: "Bašta iz ugla, bend i publika između crvenih LED linija", w: 2000, h: 1500, lokal: "basta" },
  { src: G + "basta-koncert-4.jpg", alt: "Gitaristi na bini u bašti, publika u ljubičastom svetlu", w: 2000, h: 1500, lokal: "basta" },
  { src: G + "basta-mural.jpg", alt: "Gužva u bašti ispod murala sa velikim očima", w: 2000, h: 1125, lokal: "basta" },
  { src: G + "basta-vece.jpg", alt: "Stolovi u bašti uveče, crvene LED linije duž zida", w: 960, h: 1280, lokal: "basta" },
  { src: G + "basta-noc.jpg", alt: "Prazna bašta noću, mural i barske stolice u crvenom svetlu", w: 1125, h: 2000, lokal: "basta" },
  { src: G + "basta-dan.jpg", alt: "Prazna bašta danju: beton, biljke i mural uz zid", w: 1125, h: 2000, lokal: "basta" },
];

const kuca: Fotka[] = [
  { src: G + "kuca-tabla-ponton.jpg", alt: "Stari putokaz: 20/44 klub, ponton", w: 1500, h: 2000, lokal: "kuca" },
  { src: G + "kuca-harmony.jpg", alt: "Neon „harmony of chaos\" iznad ulaza", w: 1500, h: 2000, lokal: "kuca" },
  { src: G + "kuca-hodnik.jpg", alt: "Gužva u hodniku pod crvenim neonskim linijama", w: 1336, h: 2000, lokal: "kuca" },
];

// Vukosava bar (04.12.2026): originali van repoa u `20/vukosava bar slike/` (29 fotki, 3 skoro iste izostavljene)
const V = "/images/vukosava/";
const vukosava: Fotka[] = [
  { src: V + "vuk-sala.jpg", alt: "Sala Vukosava bara, crveni neon iznad prolaza", w: 2000, h: 1325, lokal: "vukosava-bar" },
  { src: V + "vuk-neon-gosti.jpg", alt: "Gosti za stolom uz neon u obliku sladoleda", w: 2000, h: 1333, lokal: "vukosava-bar" },
  { src: V + "vuk-pevacica.jpg", alt: "Pevačica za mikrofonom, gosti iza nje", w: 2000, h: 1325, lokal: "vukosava-bar" },
  { src: V + "vuk-selfi.jpg", alt: "Selfi troje gostiju pod roze svetlom", w: 2000, h: 1333, lokal: "vukosava-bar" },
  { src: V + "vuk-neon-sladoled.jpg", alt: "Neon u obliku sladoleda na zidu od cigle", w: 1346, h: 2000, lokal: "vukosava-bar" },
  { src: V + "vuk-sank.jpg", alt: "Za šankom, polica sa flašama iza", w: 2000, h: 1333, lokal: "vukosava-bar" },
  { src: V + "vuk-stolovi.jpg", alt: "Gosti za stolovima, ogledala i lampe na zidu", w: 2000, h: 1326, lokal: "vukosava-bar" },
  { src: V + "vuk-siluete.jpg", alt: "Siluete gostiju uz neon", w: 1333, h: 2000, lokal: "vukosava-bar" },
  { src: V + "vuk-pevacica-telefon.jpg", alt: "Pevačica sa telefonom za mikrofonom", w: 2000, h: 1326, lokal: "vukosava-bar" },
  { src: V + "vuk-ogledalo-gosti.jpg", alt: "Gošće uz okrugli sto i ogledalo u ljubičastom svetlu", w: 2000, h: 1333, lokal: "vukosava-bar" },
  { src: V + "vuk-disko-kugla.jpg", alt: "Disko kugla u ljubičastom svetlu", w: 2000, h: 1333, lokal: "vukosava-bar" },
  { src: V + "vuk-poster-crveno.jpg", alt: "Uramljen poster u crvenom svetlu", w: 1333, h: 2000, lokal: "vukosava-bar" },
  { src: V + "vuk-neon-gost.jpg", alt: "Neon iznad gosta u šarenoj košulji", w: 2000, h: 1333, lokal: "vukosava-bar" },
  { src: V + "vuk-cvece.jpg", alt: "Pivo i plava vaza sa suvim cvećem", w: 1333, h: 2000, lokal: "vukosava-bar" },
  { src: V + "vuk-drugarice.jpg", alt: "Dve drugarice za stolom, gužva iza", w: 2000, h: 1327, lokal: "vukosava-bar" },
  { src: V + "vuk-nastup.jpg", alt: "Nastup pod reflektorom, ljubičasto svetlo", w: 2000, h: 1337, lokal: "vukosava-bar" },
  { src: V + "vuk-mikrofon.jpg", alt: "Devojka peva u ljubičastom svetlu", w: 1333, h: 2000, lokal: "vukosava-bar" },
  { src: V + "vuk-prolaz.jpg", alt: "Pogled kroz vrata na crveni neon i goste", w: 1333, h: 2000, lokal: "vukosava-bar" },
  { src: V + "vuk-vino.jpg", alt: "Čaša vina u ljubičastom svetlu", w: 1333, h: 2000, lokal: "vukosava-bar" },
  { src: V + "vuk-zid-slike.jpg", alt: "Zid od cigle sa slikama i neonom", w: 2000, h: 1333, lokal: "vukosava-bar" },
  { src: V + "vuk-prozor.jpg", alt: "Siluete gostiju uz prozor i zid od cigle", w: 2000, h: 1311, lokal: "vukosava-bar" },
  { src: V + "vuk-ptice.jpg", alt: "Poster Hičkokovih „Ptica\" na zidu", w: 1333, h: 2000, lokal: "vukosava-bar" },
  { src: V + "vuk-ogledalo.jpg", alt: "Okruglo ogledalo na zidu od cigle", w: 2000, h: 1333, lokal: "vukosava-bar" },
  { src: V + "vuk-stolica.jpg", alt: "Stara stolica i ormarić u crvenom svetlu", w: 2000, h: 1333, lokal: "vukosava-bar" },
  { src: V + "vuk-sveca.jpg", alt: "Sveća na stolu u polumraku", w: 1333, h: 2000, lokal: "vukosava-bar" },
  { src: V + "vuk-flasa.jpg", alt: "Flaša likera na šanku", w: 1333, h: 2000, lokal: "vukosava-bar" },
  { src: "/images/lokal-vukosava-bar.jpg", alt: "Vukosava bar", w: 1200, h: 1600, lokal: "vukosava-bar" },
];

const ostali: Fotka[] = [
  { src: "/images/lokal-bar-44.jpg", alt: "Bar 44", w: 1600, h: 1065, lokal: "bar-44" },
];

const izStrane = (slike: readonly { src: string; alt: string; w: number; h: number }[], lokal: string): Fotka[] =>
  slike.map((s) => ({ src: s.src, alt: s.alt, w: s.w, h: s.h, lokal }));

const grupe: Fotka[][] = [
  klub,
  basta,
  izStrane(gore.slike, "lounge-bar"),
  izStrane(opservatorijum.slike, "opservatorijum"),
  izStrane(stajga.slike, "studio-stajga"),
  izStrane([{ src: prkos.poster.src, alt: prkos.poster.alt, w: 1333, h: 2000 }, ...prkos.slike, ...prkos.vise], "prkos-bar"),
  vukosava,
  kuca,
  ostali,
];

/* „Sve": naizmenično iz svake grupe (klub, bašta, GORE, …), da se prostori mešaju
   umesto da idu u blokovima. Unutar filtera ostaje redosled iz grupe. */
function naizmenicno(g: Fotka[][]): Fotka[] {
  const out: Fotka[] = [];
  const max = Math.max(...g.map((x) => x.length));
  for (let i = 0; i < max; i++) for (const x of g) if (x[i]) out.push(x[i]);
  // ista fotka može biti i poster i u karuselu: bez duplikata
  return out.filter((f, i) => out.findIndex((o) => o.src === f.src) === i);
}

export const fotke = naizmenicno(grupe);

/* Redosled filtera; prikazuju se samo oni koji imaju bar jednu fotku. */
export const filteri: { kljuc: string; naziv: string }[] = [
  { kljuc: "main-klub", naziv: "Main klub" },
  { kljuc: "basta", naziv: "Bašta" },
  { kljuc: "lounge-bar", naziv: "GORE Lounge" },
  { kljuc: "opservatorijum", naziv: "Opservatorijum" },
  { kljuc: "studio-stajga", naziv: "Studio Štajga" },
  { kljuc: "vukosava-bar", naziv: "Vukosava bar" },
  { kljuc: "bar-44", naziv: "Bar 44" },
  { kljuc: "prkos-bar", naziv: "Prkos bar" },
  { kljuc: "kuca", naziv: "Detalji kuće" },
].filter((f) => fotke.some((x) => x.lokal === f.kljuc));
