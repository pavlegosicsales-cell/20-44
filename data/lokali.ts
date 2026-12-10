/*
  Lokali (delovi zgrade) 20/44 — Karađorđeva 44, Savamala.
  Svaki lokal je zaseban deo objekta. Na interaktivnoj fasadi hover ga oboji CEO
  (od ćoška do ćoška, po fasadnom polju), klik vodi na njegovu sekciju (#lokal-<slug>).

  `hotspot.points` su SVG polygon tačke u koordinatnom sistemu viewBox="0 0 1255 960"
  (odgovara isečenoj liniji fasade house-line.png). Polja: prizemlje (3 bay-a),
  sprat (3 bay-a), atika/vrh (traka). Doteruju se preko rendera.

  `kratko` = kratak deskriptor (Ronin stil: sprat · naziv · kratko).
  Copy je originalan, u tonu brenda (kratke rečenice, fokus na muzici/atmosferi).
*/

export type Lokal = {
  broj: string; // "01".."07"
  slug: string;
  naziv: string;
  sprat: string;
  pozicija: string;
  kratko: string;
  opis: string;
  slika?: string; // bez fotke: tipografski blok umesto slike
  strana?: string; // zasebna strana lokala, ako postoji
  hotspot?: { points: string }; // bez hotspota: lokal se ne vidi na fasadi (Potpalublje, Bašta)
};

export const lokali: Lokal[] = [
  {
    broj: "01",
    slug: "main-klub",
    naziv: "Main klub",
    sprat: "Prizemlje",
    pozicija: "Centar",
    kratko: "Glavni podijum",
    // Klijentov tekst (01.12.2026, engleski, preveden)
    opis:
      "Glavni podijum ostaje srce kluba. Lokalni rezidenti i strani gosti, program koji ide kroz house, disco, techno, electro, breaks i mnogo toga između.",
    slika: "/images/club-1.jpg",
    strana: "/klub",
    hotspot: { points: "492,598 745,598 745,946 492,946" },
  },
  {
    broj: "02",
    slug: "bar-44",
    naziv: "Bar 44",
    sprat: "Prizemlje",
    pozicija: "Levo",
    kratko: "Bar & ploče",
    opis:
      "Prvo mesto na koje naiđeš. Bar bez pompe, sa pločama na zidu i ljudima koji ostaju do jutra. Odavde počinje veče.",
    slika: "/images/lokal-bar-44.jpg",
    hotspot: { points: "44,598 492,598 492,946 44,946" },
  },
  {
    broj: "03",
    slug: "prkos-bar",
    naziv: "Prkos bar",
    sprat: "Prizemlje",
    pozicija: "Desno",
    kratko: "Kokteli, kuhinja, muzika",
    opis:
      "Spoj autorskih koktela, savremene srpske kuhinje i urbane muzičke kulture, bez suvišnih pravila i pretencioznosti.",
    slika: "/images/prkos/prk-sala-sank.jpg",
    strana: "/prkos",
    hotspot: { points: "745,598 1212,598 1212,946 745,946" },
  },
  {
    broj: "04",
    slug: "vukosava-bar",
    // Puno ime „Vukosava najbolja drugarica" (klijentov tekst 10.12.2026); ranije radno ime „Vukosava bar".
    naziv: "Vukosava",
    sprat: "1. sprat",
    pozicija: "Levo",
    kratko: "Najbolja drugarica",
    opis:
      "Prijatna atmosfera je ono što čini ovaj bar pravim izborom za neplanirani večernji izlazak s prijateljima i za duge opuštene razgovore uz koktel.",
    slika: "/images/vukosava/vuk-sala.jpg",
    strana: "/vukosava",
    hotspot: { points: "44,158 468,158 468,590 44,590" },
  },
  {
    broj: "05",
    // Ranije "Galerija 20/44" (radno ime); pravo ime i tekst od klijenta 01.12.2026.
    slug: "opservatorijum",
    naziv: "Institut Opservatorijum",
    sprat: "1. sprat",
    pozicija: "Centar",
    kratko: "Izložbe, sesije, radionice",
    opis: "Mesto susreta. Između nauke i mašte stvorio se Opservatorijum.",
    slika: "/images/opservatorijum/ops-sala-sirina.jpg",
    strana: "/opservatorijum",
    hotspot: { points: "468,138 1212,138 1212,590 468,590" },
  },
  {
    broj: "06",
    slug: "studio-stajga",
    naziv: "Studio Štajga",
    sprat: "2. sprat",
    pozicija: "Levo",
    kratko: "Kreativni prostor",
    opis:
      "Autorski kreativni prostor koji povezuje muziku, film, dizajn i različite umetničke prakse kroz saradnju, razmenu ideja i znanja.",
    slika: "/images/stajga/stj-sintisajzeri.jpg",
    strana: "/stajga",
    hotspot: { points: "44,18 628,18 628,150 44,150" },
  },
  {
    broj: "07",
    slug: "lounge-bar",
    naziv: "GORE Lounge",
    sprat: "2. sprat",
    pozicija: "Desno",
    kratko: "Kafa, kokteli, muzika",
    opis:
      "Urbani lounge u kojem se susreću muzika, kultura i noćni život. Kafa tokom dana. Kokteli uveče. Muzika uvek.",
    slika: "/images/gore/gore-lounge.jpg",
    strana: "/gore",
    hotspot: { points: "628,18 1212,18 1212,150 628,150" },
  },
  // 08 i 09 su ranije bili izbačeni jer se ne vide na fasadi; klijent ih vratio 01.12.2026
  // (engleski tekst „Subdeck" / „Garden", preveden). Nemaju hotspot; Bašta ima fotke od 02.12.2026, Potpalublje još nema.
  {
    broj: "08",
    slug: "potpalublje",
    naziv: "Potpalublje",
    sprat: "Zaseban podijum",
    pozicija: "Crvena svetla",
    kratko: "Klub u klubu",
    opis:
      "Zaseban podijum sa sopstvenim karakterom. Omaž originalnom splavu: vraća deo one podrumske intimnosti, sa mračnijom atmosferom, crvenim svetlima i manjim podijumom.",
  },
  {
    broj: "09",
    slug: "basta",
    naziv: "Bašta",
    sprat: "Napolju",
    pozicija: "Leto",
    kratko: "Letnja bašta",
    slika: "/images/galerija/basta-koncert-3.jpg",
    opis:
      "Betonska oaza skrivena od gradske vreve, prostor 20/44 na otvorenom tokom leta. Zelenilo, loza preko betona i crvene LED linije. Opušteniji ambijent za piće ranije uveče, zagrevanje i duga letnja popodneva, pre nego što se žurka preseli unutra.",
  },
];

// Lokali sa sopstvenom stranom — za meni i footer (kraći naziv da ne prelama red).
export const stranaLinkovi = lokali
  .filter((l) => l.strana)
  .map((l) => ({ naziv: l.naziv.replace(/^Institut /, ""), href: l.strana! }));
