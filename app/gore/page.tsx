import type { Metadata } from "next";
import GoreMark from "@/components/GoreMark";
import LokalStrana from "@/components/LokalStrana";
import { gore } from "@/data/gore";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "GORE Lounge — 2. sprat 20/44 | Savamala, Beograd",
  description: `${gore.podnaslov} ${gore.zavrsna}`,
  openGraph: {
    title: "GORE Lounge — 20/44",
    description: gore.zavrsna,
    type: "website",
    images: [gore.poster.src],
  },
};

export default function GorePage() {
  return (
    <LokalStrana
      s={{
        slug: "lounge-bar",
        naziv: gore.naziv,
        naslov: <GoreMark tex className="text-[clamp(2.75rem,4.4vw,4.25rem)]" />,
        pozadina: [0, 1, 2, 3].map((i) => <GoreMark key={i} className="text-[34vw]" />),
        dekor: "Sprat iznad",
        mesto: gore.mesto,
        vreme: gore.vreme,
        primarno: { href: site.mapaUrl, label: "Kako do nas", spolja: true },
        podnaslov: gore.podnaslov,
        pasusi: gore.pasusi,
        oznake: gore.zanrovi,
        poster: gore.poster,
        slike: gore.slike,
        galerija: { eyebrow: "Pod krovom", jak: "Sprat", slab: "iznad svega" },
        ritam: gore.ritam,
        zavrsna: gore.zavrsna,
      }}
    />
  );
}
