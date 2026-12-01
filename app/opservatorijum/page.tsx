import type { Metadata } from "next";
import LokalStrana from "@/components/LokalStrana";
import { opservatorijum as o } from "@/data/opservatorijum";

export const metadata: Metadata = {
  title: "Institut Opservatorijum — 1. sprat 20/44 | Savamala, Beograd",
  description: `${o.podnaslov} ${o.pasusi[0]} ${o.zavrsna}`,
  openGraph: {
    title: "Institut Opservatorijum — 20/44",
    description: o.pasusi[0],
    type: "website",
    images: [o.poster.src],
  },
};

export default function OpservatorijumPage() {
  return (
    <LokalStrana
      s={{
        slug: "opservatorijum",
        naziv: o.naziv,
        naslov: (
          <span className="text-tex flex flex-col gap-1.5 font-black uppercase leading-[0.9] tracking-tighter">
            <span className="text-[clamp(1.4rem,2vw,1.9rem)] font-bold">Institut</span>
            <span className="text-[clamp(2rem,3.9vw,3.6rem)]">Opservatorijum</span>
          </span>
        ),
        pozadina: [0, 1, 2, 3].map((i) => (
          <span key={i} className="text-[34vw] font-black uppercase leading-[0.8] tracking-tighter">
            Obs
          </span>
        )),
        dekor: "Tu smo. Tu ste.",
        mesto: o.mesto,
        vreme: o.vreme,
        primarno: { href: `mailto:${o.email}`, label: "Piši nam" },
        podnaslov: o.podnaslov,
        pasusi: o.pasusi,
        oznake: o.formati,
        poster: o.poster,
        slike: o.slike,
        galerija: { eyebrow: "Između nauke i mašte", jak: "Mesto", slab: "susreta" },
        ritam: o.ritam,
        zavrsna: o.zavrsna,
      }}
    />
  );
}
