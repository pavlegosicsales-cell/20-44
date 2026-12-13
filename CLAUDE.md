# 20/44 klub sajt

Sajt za **20/44**, kultni beogradski underground klub elektronske muzike (Savamala, Karađorđeva 44).
Klijent ga zove „20/44" (ne „20/40"). Radi se u WAT frameworku, vidi `WAT.md`.
Korisnik je Pavle, piše na srpskom; odgovaraj na srpskom.

## Pokretanje

Na novom uredjaju sve radi `node tools/setup.mjs` (VS Code ga pokreće sam pri otvaranju foldera
preko `.vscode/tasks.json`, pa diže `npm run dev`): podešava git remote, povlači najnovije,
radi `npm install`. Dev: `npm run dev` → http://localhost:3000.
Screenshot: `node tools/screenshot.mjs <url> <label> <width>` → `.tmp/screenshots/`.

## Stack i struktura

Next.js 16 (App Router, TS) + Tailwind v4 + React 19; gsap, framer-motion, ogl.
- `app/` layout + page + globals.css
- `components/` Nav (full-screen žuti meni), Badge (kružni rotirajući pečat), Hero (slika + pečat +
  CTA + koordinate + grid), Marquee (žanrovi), InteractiveHouse (SVG hotspotovi preko `house.png`,
  hover žuti tint, klik skrol na `#lokal-<slug>`, na telefonu two-tap: prvi tap oboji, drugi skroluje,
  + pristupačna lista), About, Lokali (naizmenične sekcije), Gallery (monohromno → boja na hover),
  Contact, Footer
- `data/site.ts`, `data/lokali.ts` (9 lokala, hotspot poligoni u viewBox 1255x960)
- `public/images/` hero.jpg, house.png, club-1..7.jpg
- `brand assets/` originali; `brand assets/inspo/` Warehouse/ronin screenshotovi (referenca)
- `CONTEXT/` brand profil + `Design-System.md`; `workflows/build_frontend_page.md`

**9 lokala:** Main klub, Bar 44, Prkos bar (prizemlje desno; do 10.12.2026 na sajtu je tu pogrešno stajala „Pizzeria"); Vukosava bar, Institut Opservatorijum (1. sprat);
Studio Štajga, GORE Lounge (2. sprat) su na fasadi kuće (hotspot). Potpalublje (08, engl. „Subdeck") i
Bašta (09, „Garden") se ne vide na fasadi: nemaju `hotspot`, kuća ih prikazuje u redu „Van fasade" ispod liste.
Vraćeni su 01.12.2026 iz klijentovog engleskog teksta (preveden); još nemaju fotke (`slika` je opciona,
bez nje lista i kartice crtaju veliki bledi broj). Isti tekst: istorija u Filozofiji (2009, 15 godina na splavu,
2024. Karađorđeva 44), naslov kuće „Jedna zgrada, više scena.", opis Main kluba. Telefon: +381 60 078 0700.
Institut Opservatorijum je pravo ime prostora koji je na sajtu ranije bio „Galerija 20/44" (ista bela sala,
potvrđeno po fotkama 01.12.2026). Strane lokala: `/klub`, `/gore`, `/opservatorijum`, `/stajga`, `/prkos`, `/vukosava`, sve preko šablona
`components/LokalStrana.tsx` (podaci u `data/klub.ts`, `data/gore.ts`, `data/opservatorijum.ts`, `data/stajga.ts`, `data/prkos.ts`, `data/vukosava.ts`).
**Main klub (10.12.2026):** strana `/klub` samo od klijentovog teksta (opis + istorija iz onama), bez radnog vremena
(nepotvrđeno); klub-* fotke prve, club-1..7 posle (nije potvrđeno da li su sa splava).
**Lokali na početnoj (10.12.2026, Pavle):** svaka slika od linije do linije, bez razmaka i bez preklapanja: članci bez
margine, side slika ima visinu članka (ne kvadrat). Merenje: `.tmp/lokalimera.mjs` / `.tmp/lokalilive.mjs`.
**Vukosava (10.12.2026):** puno ime „Vukosava najbolja drugarica" (u `lokali.ts` naziv „Vukosava", slug ostaje `vukosava-bar`).
Klijentov tekst ceo (5 pasusa, ne menjati), sopstveni telefon +381 63 535860, radi utorak–nedelja 18–01, ponedeljak ne radi, 5 soba.
Fotke su iz `data/galerija.ts` prebačene u `data/vukosava.ts` (`slike` karusel, `vise` samo galerija).
**Prkos bar (10.12.2026):** klijentov tekst (3 rečenice, ne menjati), 33 fotke u `public/images/prkos/` (originali van repoa
u `../prkos slike/`, 4 skoro-duplikata izbačena); `slike` = karusel strane, `vise` = samo galerija. Logo kluba je „ПRKOS"
sa obrnutim „PRKOS" ispod (vidi se na majicama), na sajtu je za sad tekstualni naslov dok ne stigne vektor.
Štajga tekst je stigao na ćirilici i preslovljen je na latinicu (sajt je na latinici). Štajga fotke (9) stigle 01.12.2026:
originali u `brand assets/stajga/`, web u `public/images/stajga/`. Meni i footer sami dodaju sve lokale sa poljem `strana`.

**GORE Lounge** (lokal 07, slug `lounge-bar`) ima zasebnu stranu `/gore` (`app/gore/page.tsx`,
podaci `data/gore.ts`). Tekst je klijentov (stigao 22.11.2026, postoji i engleska verzija), ne
prepravljati ga. Fotke: originali u `brand assets/gore/`, web verzije u `public/images/gore/`.
Znak lokala (`components/GoreMark.tsx`): „GORE" latinicom, ispod „ГОРЕ" ćirilicom okrenuto za 180°,
kao svetleći znak u prostoru. Archivo nema ćirilicu, pa je Г napravljeno od preslikanog „L".
Lokal u `data/lokali.ts` sa poljem `strana` dobija dugme ka svojoj strani.
Raspored `/gore` je po WHP event strani (teardown: `research/2026-11-23-thewarehouseproject-podstrane-teardown.md`):
poster uz levu ivicu + detalji (žuta `.tag-bleed` oznaka do ivice ekrana, teksturisan naslov, linija sa čvorom,
mesto/vreme, dugmad, tekst) → karusel fotki → ritam dana → karusel „Ostali lokali". `components/Carousel.tsx`
je WHP Slick bez Slicka (scroll-snap, strelice, tačkice, prevlačenje mišem, neaktivni slajdovi na 20 %).
Isti šablon važi za buduće strane drugih lokala.
Uz to: ogromna bleda slova u pozadini sa parallaxom (`components/BgLetters.tsx`, WHP bg-flood),
WHP kartice (svetle, `.tex-noise`, oznaka od ivice kartice), cross-line ispod naslova sekcija,
„view-all" link sa linijom do ivice ekrana.

**Podstrane (02.12.2026):** `/galerija`, `/kontakt`, `/o-nama`, sve sa `components/PageHero.tsx`
(WHP editorijal naslov: nadnaslov, teksturisan naslov, title-detail linija, bledi dekor).
- `/galerija`: `components/GalerijaMreza.tsx`, podaci `data/galerija.ts` (sve fotke sajta sa oznakom lokala;
  strane lokala daju svoje iz data/gore|opservatorijum|stajga.ts). Filteri po lokalima, pamte se u `?lokal=<slug>`
  (strane lokala linkuju „Sve fotografije u galeriji"), masonry kolone, pregled preko celog ekrana kroz portal u body
  (z-200, iznad nava). Nove fotke sa Drive-a: originali van repoa u `../slike/` (TIFF do 37 MB), web u
  `public/images/galerija/` (basta-*, klub-*, kuca-*).
  Vukosava bar (04.12.2026): 26 fotki u `public/images/vukosava/` (originali van repoa u `../vukosava bar slike/`);
  `vuk-sala.jpg` je slika lokala. Strana `/vukosava` od 10.12.2026.
- `/kontakt`: `components/KontaktForma.tsx`, čarobnjak u 5 koraka (povod kao WHP žute info kartice → detalji po
  povodu → poruka → kontakt → pregled sa „Izmeni"). Šalje na `site.formaUrl` (Google Apps Script, još prazno);
  dok je prazno, poslednje dugme otvara SMS ka klubu. Mejl kluba još nemamo.
- `/o-nama`: klijentov tekst (`data/onama.ts`, preveden), hronologija pored table „ПОНТОН" sa splava, filozofija +
  pravila (`principi` iz About.tsx), karusel, kartice svih lokala (`components/LokalKartica.tsx`, deli se sa stranama lokala).
Meni: Početna, O nama, Lokali, Galerija, Kontakt; strane lokala su manje podstavke ispod „Lokali" (Pavle 02.12.: ravna lista je bila nabudžena). Polja forme imaju stalan obrub, poruka nije obavezna.

**Nav i footer su po WHP-u na celom sajtu** (23.11.2026): ikonica od tačkica koja se pretvara u X,
žuti panel zdesna sa stavkama koje ulaze redom; footer uvučen 12,5 % sa belom hatch trakom koja raste,
znak levo (`components/FooterEmblem.tsx`, SVG sa `textLength` da svi redovi budu iste širine, kao WHP footer-emblems.svg) i linkovi u bold sans fontu sa uglovima desno. `.tex-noise` = fino zrno (alfa 0.22/-0.05, izmereno ~6 % tamnjenja);
jače zrno je prljalo žutu.

**Početna po WHP početnoj (23.11.2026):** Filozofija = dva WHP `.cta-panel` (fotka na 60 %, merni stub desno,
žuti panel sa zrnom 50 % širine od 12,5 %, tamno dugme, niz crtica na dnu); Lokali = WHP „News + updates"
(naslov levo 31,25 %, lista 68,75 % sa isprekidanom linijom i nišanima, članci naizmenično side-feature /
full-background, `id="lokal-<slug>"` ostaje); Galerija = WHP image karusel u boji + „view all" ka Instagramu.
Zajednički delovi su u `components/whp.tsx` (SectionalTitle, ViewAll, Crosshair).

**Izuzetak od „sharp" pravila:** strelice i tačkice karusela i krugovi društvenih mreža su okrugli
kao na WHP-u (Pavle, 23.11.2026). Sve ostalo ostaje bez zaobljenja. Serif i WHP teget pozadina su odbijeni.
Pravilo: strana „u stilu" reference = prvo site-teardown reference (postojeći su u `research/`), pa gradnja.
Nav linkovi su `/#sekcija` da bi radili i sa podstrana.

**08.12.2026:** karusel više nema bočne strelice (stajale su preko slajda koji viri), sve su dole desno pored
tačkica i nacrtane kao WHP krug (`StrelicaKrug` u `components/whp.tsx`, isti i u pregledu galerije).
Naslov liste lokala je samo „Lokali" (WHP-ovo „+ updates" nema smisla). Footer ima tamnu Google mapu sa žutim
nišanom. `/o-nama` hronologija (`components/Hronologija.tsx`) ima liniju koja se puni na skrol. Početna koristi
WHP News + updates ulaz: `data-reveal="whp"` (40px, 1,2 s) + `.whp-zoom` na omotaču slike (1.2 → 1, 1,8 s).
`/kontakt` ima „Najčešća pitanja" po WHP /information (`components/CestaPitanja.tsx`, `data/pitanja.ts`), samo
od činjenica koje već postoje; starosna granica, ulaz i slično čekaju klub.

**13.12.2026, WHP drugi talas (CSS izvučen sa thewarehouseproject.com, ne pogađan):**
- Nav kao WHP header: bar 90px (telefon 70), logo 65px od leve 20, „Prostor" = bordered-link 2px žuto bold sans
  16px, „Meni" bold sans + tačkice 60×60; na skrol tamna pozadina 0.95. Dok je meni otvoren header je z-80 (iznad panela).
- Meni panel: isprekidana linija u visini dna nava, nišan ispod „Zatvori ×" sa vertikalom, bleda „20/44" slova.
- Hero: glavno dugme = WHP „SIGN UP NOW" (beli bordered-link, `components/SkrolLink.tsx` glatko na #kuca);
  koordinate uspravno (−90°) dole levo sa isprekidanom linijom, kao WHP `.scrambled` (samo od md).
- Lokali = WHP News + updates 1:1 (side-feature 2.75:1, slika 36.36 %, tekst od 27.27 %+30, text-only za lokale bez
  fotke, naslov „Lokali + / scene", bleda slova i „2009–2026"), ALI bez razmaka i slika od linije do linije (Pavle 10.12.).
- `RuledBreak` (whp.tsx, WHP visual-break ruled): traka sa crticama od 12.5 % do ivice; na početnoj posle Lokala i Galerije.
- `components/StackLinkovi.tsx` = WHP calendar „Lockers / Ticket purchasing info" paneli (2:1, naizmenično levo/desno,
  duga strelica »); na početnoj ka /galerija i /kontakt.
- /galerija hero = WHP calendar hero (`PageHero slika=...`: siva fotka 0.3 koja se gasi, sans nadnaslov, „Galerija"),
  zaobljeno žuto dugme „Instagram →", filteri = WHP event-jump-nav (traka sa kosom šrafurom, zaobljeni tamni dugmići,
  „na vrh" krug; zalepljena posvetli). Zaobljeni dugmići su ovde svesni izuzetak od sharp pravila (Pavle: „ovako").
- Telefon po WHP ≤600 pravilima (Pavle 13.12.: „kao na inspou"): Lokali ostaju side-feature (slika 42.85 %, 2.15:1,
  tekst od 28.57 %+20, i dalje bez razmaka), koordinate u heroju vidljive na left 10, linija+nišan menija na
  top 70 / levo 18 / desno 30, meni padding 30, stack paneli do ivice ekrana (87.5 %), RuledBreak padding 10.
- Hero početne = WHP početni hero 1:1 (13.12.2026, Pavle: „sličnije ovome“): crno-bela fotka na 0.6 sa maskom koja
  gasi dno, traka ispod nava (`.message-slider-wrap`, link „Rezervacije i upiti“ → /kontakt), `components/Amblem.tsx` =
  WHP #Main-Emblem geometrija (prstenovi, stubići, tekst ukrug, „MMIX — MMXXVI“, naš logo u centru) + njihov gsap ulaz
  (3.5 s), dugme ulazi poslednje. Badge.tsx (rotirajući pečat) izbačen; koordinate 40px od dna (telefon 60).
- /o-nama hero = WHP /apple-music-verification/ (fotka klub-ruka-plavo na 0.4 koja se gasi nadole, kolona 12.5 %,
  min 70vh, kvadrat sa tačkastom linijom uz naslov, bold pasusi, beli bordered-link ka hronologiji). PageHero tu više nema.

## Brend i dizajn

- Akcenat **žuta #FED11C** (namerno gazi crvenu iz brand profila); baza crno/sivo/belo, skoro-crna #0a0b0b.
- Stil „sharp": bez zaobljenja (globalni `border-radius:0`) + `.grain` overlay.
- Fontovi: **Archivo** (bold grotesque display) + **Geist Mono** (tehničke oznake).
- Dizajn pravac: thewarehouseproject.com, adaptirano (žuta umesto lime, originalan sadržaj).
- Ton: kratke rečenice, fokus na muzici. Nikad „VIP", „luksuz", „najluđa žurka".
- Cilj v1: početna strana, atmosfera i identitet, bez agresivnog CTA.

### Pozadinska tekstura: NIKAD magla
Klijent je oštro odbio maglovite overlaye („fuj, odvratno"). Svaki kontinualni glatki sloj
(nizak baseFrequency feTurbulence, screen blend) posvetli crnu u ravnomernu sivu i čita se kao magla.
Dozvoljeno: retke, diskretne oznake na pretežno čistoj crnoj (ogrebotine, tačkice, blaga prljavština).
- Tačkice: feTurbulence + tvrd prag na alfi (`0 0 0 26 -22`), retko, opacity ~0.14.
- Ogrebotine: stvarni SVG `<line>` elementi (dužine 60–240px, near-vertical + dijagonale,
  stroke-width 0.6–1.7, stroke-opacity 0.35–0.9) + `<circle>` tačkice + kratke crtice,
  deterministički u tile ~560×800 koji se ponavlja → `.fx-stain`. Screen blend, opacity sloja ~0.7.
- Grid i fini grain su ok.

## Način rada

- Opisi zahteva su za desktop; mobilnu adaptaciju radi sam, u istom potezu, bez pitanja.
- Ne pitaj da/ne. Kad je izmena proverena (build prolazi), commituj i pushuj bez pitanja.
  Pitaj samo za stvarne odluke.

## Git i deploy (lako se pobrka)

Dva remota:
- `site` = `pavlegosicsales-cell/20-44`, grana `main`. **Vercel deployuje odavde** → https://20-44-phi.vercel.app
- `origin` = `pavlegosicsales-cell/AICONNECT`, grana `twenty-forty-four` (arhiva, drži se u sinhronu)

Lokalna grana je `main` (laptop) ili `twenty-forty-four` (desktop); komande ispod rade za obe.

- Pre rada: `git pull site main` (drugi uredjaj je možda pushovao).
- Objava: `git push site HEAD:main && git push origin HEAD:twenty-forty-four`.
  Oba remota uvek na istom commitu.
