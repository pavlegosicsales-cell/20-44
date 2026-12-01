/*
  Institut Opservatorijum — lokal 05 (1. sprat, centar). Zasebna strana /opservatorijum.
  Ranije na sajtu pod radnim imenom "Galerija 20/44" (isti prostor: bela sala sa šinskim svetlima).
  Copy je klijentov (dostavljen 01.12.2026), ne menjati sadržaj bez njih. Postoji i engleska verzija.
*/

const P = (w: number, h: number) => ({ w, h });

export const opservatorijum = {
  naziv: "Institut Opservatorijum",
  podnaslov: "Mesto susreta.",
  pasusi: [
    "Između nauke i mašte stvorio se Opservatorijum.",
    "Prostor koji će u vakumu nepostojanja prostora za umetnost različitih oblika i pojavnosti, prigrliti iste i uspostaviti ih kao religiju svima potrebnu u datim okolnostima.",
    "Opservatorijum je takođe otvoren za saradnje kroz različite formate i najam prostora za: radionice/događaje/prezentacije/promocije/izložbe/slušalačke sesije/performanse.",
  ],
  // Formati iz klijentovog teksta
  formati: ["Radionice", "Događaji", "Prezentacije", "Promocije", "Izložbe", "Slušalačke sesije", "Performanse"],
  mesto: "Karađorđeva 44 · 1. sprat",
  vreme: "Saradnje i najam prostora",
  email: "observatorium.association@gmail.com",
  // Završne rečenice klijentovog teksta
  ritam: [
    { kad: "Očekujmo", sta: "Nemoguće." },
    { kad: "Mi", sta: "Tu smo." },
    { kad: "Vi", sta: "Tu ste." },
  ],
  zavrsna: "Očekujmo nemoguće. Tu smo. Tu ste.",
  poster: {
    src: "/images/opservatorijum/ops-crvena-sala.jpg",
    alt: "Posetilac u crveno osvetljenoj sali ispred zida sa stripovima",
    pozicija: "50% 45%",
  },
  slike: [
    { src: "/images/opservatorijum/ops-sala-dan.jpg", alt: "Bela sala Opservatorijuma danju, ćilim i fotelje", ...P(2000, 1500) },
    { src: "/images/opservatorijum/ops-vece-crveno.jpg", alt: "Veče u crvenom svetlu, publika za stolovima", ...P(2000, 1333) },
    { src: "/images/opservatorijum/ops-maske.jpg", alt: "Zid sa šarenim maskama i crvena linija svetla", ...P(1500, 2000) },
    { src: "/images/opservatorijum/ops-gitara-svece.jpg", alt: "Gitarista uz sveće i efekte", ...P(1333, 2000) },
    { src: "/images/opservatorijum/ops-sesija-cilimi.jpg", alt: "Publika na ćilimima tokom slušalačke sesije", ...P(2000, 1333) },
    { src: "/images/opservatorijum/ops-kutak-tv.jpg", alt: "Kutak sa starim televizorom i foteljama", ...P(2000, 1333) },
    { src: "/images/opservatorijum/ops-gramofoni.jpg", alt: "Gramofoni i mikseta u crvenom svetlu", ...P(1500, 2000) },
    { src: "/images/opservatorijum/ops-postavka.jpg", alt: "Postavljanje izložbe na beli zid", ...P(1500, 2000) },
    { src: "/images/opservatorijum/ops-plakati.jpg", alt: "Plakati na belom zidu", ...P(1333, 2000) },
    { src: "/images/opservatorijum/ops-sala-stolice.jpg", alt: "Sala sa stolicama spremna za događaj", ...P(1500, 2000) },
  ],
} as const;
