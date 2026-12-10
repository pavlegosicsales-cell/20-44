/*
  Prkos bar — lokal 03 (prizemlje, desno). Zasebna strana /prkos.
  Do 10.12.2026 je na tom mestu na sajtu stajala „Pizzeria"; klijent: u prizemlju je zapravo Prkos bar.
  Copy je klijentov (stigao 10.12.2026), ne prepravljati ga.
  Fotke: originali van repoa u ../prkos slike/ (PERO*.jpg, 6000 px), web verzije u public/images/prkos/.
  `slike` = karusel na strani, `vise` = ostatak koji ide samo u galeriju.
*/

const P = (w: number, h: number) => ({ w, h });
const L = P(2000, 1333); // položena
const U = P(1333, 2000); // uspravna
const D = "/images/prkos/";

export const prkos = {
  naziv: "Prkos bar",
  podnaslov: "Prkos Bar je nastao iz potrebe da se stvari rade malo drugačije.",
  pasusi: [
    "Spoj autorskih koktela, savremene srpske kuhinje i urbane muzičke kulture, bez suvišnih pravila i pretencioznosti. Inspirisan beogradskim mentalitetom, Prkos neguje autentičnost, kreativnost i zdravu dozu neposlušnosti.",
  ],
  // Tri stuba iz klijentovog teksta
  oznake: ["Autorski kokteli", "Savremena srpska kuhinja", "Urbana muzička kultura"],
  mesto: "Karađorđeva 44 · Prizemlje",
  vreme: "Kokteli · Kuhinja · Muzika",
  ritam: [
    { kad: "Kokteli", sta: "Autorski" },
    { kad: "Kuhinja", sta: "Srpska" },
    { kad: "Kultura", sta: "Urbana" },
  ],
  zavrsna: "Autentičnost, kreativnost i zdrava doza neposlušnosti.",
  poster: {
    src: D + "prk-panel-sank.jpg",
    alt: "Crveni svetleći panel sa crtežom lica iznad šanka, gosti u senci",
    pozicija: "50% 22%",
  },
  slike: [
    { src: D + "prk-sala-sank.jpg", alt: "Puna sala ispred šanka pod crvenim svetlećim panelima", ...L },
    { src: D + "prk-barmen-sipa.jpg", alt: "Barmen sipa piće iz visine za šankom", ...U },
    { src: D + "prk-panel-izbliza.jpg", alt: "Crtež lica na crvenom svetlećem panelu iznad polica sa pićem", ...L },
    { src: D + "prk-dj.jpg", alt: "DJ za pultom u narandžastom svetlu", ...L },
    { src: D + "prk-koktel-staklo.jpg", alt: "Koktel u ruci ispred zida od staklenih blokova", ...U },
    { src: D + "prk-drustvo.jpg", alt: "Društvo se smeje uz koktele", ...L },
    { src: D + "prk-majica.jpg", alt: "Gošća pije koktel pored majice sa natpisom Prkos", ...L },
    { src: D + "prk-sank-pun.jpg", alt: "Gosti zbijeni uz šank", ...L },
    { src: D + "prk-koktel-cvet.jpg", alt: "Koktel sa limunom i cvetom", ...U },
    { src: D + "prk-panel-flasa.jpg", alt: "Podignuta flaša ispred svetlećeg panela i staklenih prizmi", ...L },
    { src: D + "prk-barmen-odozgo.jpg", alt: "Barmen za šankom, pogled odozgo", ...L },
    { src: D + "prk-dj-ruke.jpg", alt: "Ruke na mikseti", ...U },
    { src: D + "prk-gosti-prozor.jpg", alt: "Gosti uz zid od staklenih blokova", ...L },
  ],
  vise: [
    { src: D + "prk-barmen-sank.jpg", alt: "Barmen mućka koktel ispred osvetljenih polica", ...U },
    { src: D + "prk-barmen-pokret.jpg", alt: "Barmen u pokretu, razmazana svetla šanka", ...L },
    { src: D + "prk-dj-odozgo.jpg", alt: "DJ set odozgo: ploče i mikseta", ...L },
    { src: D + "prk-panel-lice.jpg", alt: "Svetleći panel sa licem, snimljen u pokretu", ...L },
    { src: D + "prk-barmen-police.jpg", alt: "Barmen ispred visokih polica sa flašama", ...L },
    { src: D + "prk-sala-pokret.jpg", alt: "Sala puna gostiju, snimljena u pokretu", ...L },
    { src: D + "prk-dj-sala.jpg", alt: "DJ pult u dnu sale, gosti ispred", ...L },
    { src: D + "prk-majica-ples.jpg", alt: "Leđa majice sa natpisom Prkos u gužvi", ...L },
    { src: D + "prk-gosti-kokteli.jpg", alt: "Gosti sa crvenim koktelima", ...L },
    { src: D + "prk-ekipa.jpg", alt: "Ekipa nazdravlja u narandžastom svetlu", ...L },
    { src: D + "prk-kokteli-ruke.jpg", alt: "Ruke sa koktelima izbliza", ...L },
    { src: D + "prk-zdravica.jpg", alt: "Zdravica čašama vina", ...L },
    { src: D + "prk-majica-ledja.jpg", alt: "Natpis Prkos na leđima majice", ...U },
    { src: D + "prk-znak-rukav.jpg", alt: "Znak cveta na rukavu, čaše u rukama", ...U },
    { src: D + "prk-barmen-naocare.jpg", alt: "Barmen sa naočarima priprema piće", ...U },
    { src: D + "prk-sank-gosti.jpg", alt: "Gosti za šankom ispred osvetljenog zida", ...L },
    { src: D + "prk-boca-sank.jpg", alt: "Flaša i šejker na šanku", ...U },
    { src: D + "prk-panel-zena.jpg", alt: "Crveni panel sa crtežom žene, ispod njega sala", ...U },
    { src: D + "prk-barmen-crno.jpg", alt: "Barmen u crnom za šankom", ...L },
  ],
} as const;
