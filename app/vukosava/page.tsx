import type { Metadata } from "next";
import LokalStrana from "@/components/LokalStrana";
import { vukosava as s } from "@/data/vukosava";

export const metadata: Metadata = {
  title: "Vukosava najbolja drugarica — 1. sprat 20/44 | Savamala, Beograd",
  description: `${s.podnaslov} Utorak–nedelja 18:00–01:00.`,
  openGraph: {
    title: "Vukosava najbolja drugarica — 20/44",
    description: s.podnaslov,
    type: "website",
    images: [s.poster.src],
  },
};

export default function VukosavaPage() {
  return (
    <LokalStrana
      s={{
        slug: "vukosava-bar",
        naziv: s.naziv,
        naslov: (
          <span className="text-tex flex flex-col gap-1.5 font-black uppercase leading-[0.9] tracking-tighter">
            <span className="text-[clamp(2.4rem,4vw,3.9rem)]">Vukosava</span>
            <span className="text-[clamp(1.2rem,1.8vw,1.7rem)] font-bold">najbolja drugarica</span>
          </span>
        ),
        pozadina: [0, 1, 2, 3].map((i) => (
          <span key={i} className="text-[20vw] font-black uppercase leading-[0.8] tracking-tighter">
            Vukosava
          </span>
        )),
        dekor: "5 soba",
        mesto: s.mesto,
        vreme: s.vreme,
        primarno: { href: s.telefon.href, label: `Rezervacije ${s.telefon.prikaz}` },
        podnaslov: s.podnaslov,
        pasusi: s.pasusi,
        oznake: s.oznake,
        poster: s.poster,
        slike: s.slike,
        galerija: { eyebrow: "Skriveni dragulj, 1. sprat", jak: "Pet", slab: "soba" },
        ritam: s.ritam,
        zavrsna: s.zavrsna,
      }}
    />
  );
}
