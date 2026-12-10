import type { Metadata } from "next";
import LokalStrana from "@/components/LokalStrana";
import { prkos as s } from "@/data/prkos";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Prkos bar — prizemlje 20/44 | Savamala, Beograd",
  description: `${s.podnaslov} ${s.pasusi[0]}`,
  openGraph: {
    title: "Prkos bar — 20/44",
    description: s.podnaslov,
    type: "website",
    images: [s.poster.src],
  },
};

export default function PrkosPage() {
  return (
    <LokalStrana
      s={{
        slug: "prkos-bar",
        naziv: s.naziv,
        naslov: (
          <span className="text-tex flex flex-col gap-1.5 font-black uppercase leading-[0.9] tracking-tighter">
            <span className="text-[clamp(2.75rem,4.4vw,4.25rem)]">Prkos</span>
            <span className="text-[clamp(1.4rem,2vw,1.9rem)] font-bold">Bar</span>
          </span>
        ),
        pozadina: [0, 1, 2, 3].map((i) => (
          <span key={i} className="text-[26vw] font-black uppercase leading-[0.8] tracking-tighter">
            Prkos
          </span>
        )),
        dekor: "Prizemlje",
        mesto: s.mesto,
        vreme: s.vreme,
        primarno: { href: site.mapaUrl, label: "Kako do nas", spolja: true },
        podnaslov: s.podnaslov,
        pasusi: s.pasusi,
        oznake: s.oznake,
        poster: s.poster,
        slike: s.slike,
        galerija: { eyebrow: "Kokteli, kuhinja, muzika", jak: "Malo", slab: "drugačije" },
        ritam: s.ritam,
        zavrsna: s.zavrsna,
      }}
    />
  );
}
