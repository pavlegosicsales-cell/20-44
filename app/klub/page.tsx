import type { Metadata } from "next";
import LokalStrana from "@/components/LokalStrana";
import { klub as s } from "@/data/klub";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Main klub — glavni podijum 20/44 | Savamala, Beograd",
  description: `${s.podnaslov} ${s.pasusi[0]}`,
  openGraph: {
    title: "Main klub — 20/44",
    description: s.podnaslov,
    type: "website",
    images: [s.poster.src],
  },
};

export default function KlubPage() {
  return (
    <LokalStrana
      s={{
        slug: "main-klub",
        naziv: s.naziv,
        naslov: (
          <span className="text-tex flex flex-col gap-1.5 font-black uppercase leading-[0.9] tracking-tighter">
            <span className="text-[clamp(1.4rem,2vw,1.9rem)] font-bold">Main</span>
            <span className="text-[clamp(2.75rem,4.4vw,4.25rem)]">Klub</span>
          </span>
        ),
        pozadina: [0, 1, 2, 3].map((i) => (
          <span key={i} className="text-[30vw] font-black uppercase leading-[0.8] tracking-tighter">
            20/44
          </span>
        )),
        dekor: "Od 2009.",
        mesto: s.mesto,
        vreme: s.vreme,
        primarno: { href: site.mapaUrl, label: "Kako do nas", spolja: true },
        podnaslov: s.podnaslov,
        pasusi: s.pasusi,
        oznake: s.oznake,
        poster: s.poster,
        slike: s.slike,
        galerija: { eyebrow: "Glavni podijum", jak: "Srce", slab: "kluba" },
        ritam: s.ritam,
        zavrsna: s.zavrsna,
      }}
    />
  );
}
