import type { Metadata } from "next";
import LokalStrana from "@/components/LokalStrana";
import { stajga as s } from "@/data/stajga";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Studio Štajga — 2. sprat 20/44 | Savamala, Beograd",
  description: s.podnaslov,
  openGraph: {
    title: "Studio Štajga — 20/44",
    description: s.podnaslov,
    type: "website",
    images: [s.poster.src],
  },
};

export default function StajgaPage() {
  return (
    <LokalStrana
      s={{
        slug: "studio-stajga",
        naziv: s.naziv,
        naslov: (
          <span className="text-tex flex flex-col gap-1.5 font-black uppercase leading-[0.9] tracking-tighter">
            <span className="text-[clamp(1.4rem,2vw,1.9rem)] font-bold">Studio</span>
            <span className="text-[clamp(2.75rem,4.4vw,4.25rem)]">Štajga</span>
          </span>
        ),
        pozadina: [0, 1, 2, 3].map((i) => (
          <span key={i} className="text-[26vw] font-black uppercase leading-[0.8] tracking-tighter">
            Štajga
          </span>
        )),
        dekor: "Geozavod",
        mesto: s.mesto,
        vreme: s.vreme,
        primarno: { href: site.mapaUrl, label: "Kako do nas", spolja: true },
        podnaslov: s.podnaslov,
        pasusi: s.pasusi,
        oznake: s.formati,
        poster: s.poster,
        slike: s.slike,
        galerija: { eyebrow: "Pogled na Geozavod", jak: "Ljubičasti", slab: "sprat" },
        ritam: s.ritam,
      }}
    />
  );
}
