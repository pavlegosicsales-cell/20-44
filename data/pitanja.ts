import { site } from "@/data/site";
import { lokali } from "@/data/lokali";
import { opservatorijum } from "@/data/opservatorijum";
import { principi } from "@/components/About";

/*
  Česta pitanja (/kontakt, raspored WHP /information „Most frequently asked“, 08.12.2026).
  SAMO činjenice koje već postoje na sajtu (radno vreme, adresa, lokali, istorija, pravila kuće).
  Ništa se ne dopisuje: starosna granica, ulaz, garderoba, dress code i slično čekaju odgovor kluba.
*/

export type Pitanje = {
  pitanje: string;
  tekst?: string[]; // pre liste
  lista?: string[];
  posle?: string[]; // posle liste
  link?: { naziv: string; href: string; spolja?: boolean };
};

export const pitanja: Pitanje[] = [
  {
    pitanje: "Kada radi klub?",
    lista: site.radnoVreme.map((r) => `${r.dan}: ${r.vreme.replace(" — ", " – ")}`),
    posle: ["Program se objavljuje nedeljno i podložan je promenama."],
  },
  {
    pitanje: "Gde se nalazite?",
    tekst: [`${site.adresa.ulica}, ${site.adresa.deo}, ${site.adresa.grad}.`, site.adresa.koordinate],
    link: { naziv: "Otvori mapu", href: site.mapaUrl, spolja: true },
  },
  {
    pitanje: "Gde mogu da vidim program?",
    tekst: ["Program objavljujemo nedeljno na mrežama kluba."],
    lista: site.socials.map((s) => s.naziv),
    link: { naziv: "Instagram 20/44", href: site.socials[0].href, spolja: true },
  },
  {
    pitanje: "Koji prostori postoje u zgradi?",
    tekst: [`Jedna zgrada, više scena. Trenutno ${lokali.length} prostora:`],
    lista: lokali.map((l) => `${l.naziv} (${l.sprat.toLowerCase()})`),
    link: { naziv: "Svi lokali", href: "/#lokali" },
  },
  {
    pitanje: "Kakva muzika se pušta?",
    tekst: ["House, disco, techno, electro i breaks. Muzika je uvek ispred svega."],
  },
  {
    pitanje: "Da li je ovo isti 20/44 sa splava?",
    tekst: [
      "Da. Klub je osnovan 2009. i 15 godina je radio na splavu na Savi.",
      "Od 2024. je u Karađorđevoj 44: isti duh, poznata lica, isti muzički identitet.",
    ],
    link: { naziv: "O nama", href: "/o-nama" },
  },
  {
    pitanje: "Koja su pravila kuće?",
    lista: [...principi],
  },
  {
    pitanje: "Kako da organizujem proslavu, booking ili press?",
    tekst: [
      `Popuni formu iznad ili pozovi ${site.telefon.prikaz}.`,
      `Za saradnje i najam Instituta Opservatorijum (1. sprat) piši direktno na ${opservatorijum.email}.`,
    ],
  },
];
