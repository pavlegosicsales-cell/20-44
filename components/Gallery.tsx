import ImgReveal from "@/components/ImgReveal";
import Carousel from "@/components/Carousel";
import TextType from "@/components/ui/text-type";
import { SectionalTitle, ViewAll } from "@/components/whp";

/*
  Galerija po WHP .image-carousel: fotke u boji, sledeća viri desno, bočne okrugle strelice,
  tačkice ispod; naslov sa cross-line detaljem i "view all" link sa linijom do ivice.
*/

const slike = [
  { src: "/images/galerija/klub-kugla-laseri.jpg", alt: "Disko kugla i crveni laseri iznad podijuma", w: 1336, h: 2000 },
  { src: "/images/galerija/basta-koncert-1.jpg", alt: "Koncert u bašti, publika pod plavim i žutim svetlom", w: 2000, h: 1500 },
  { src: "/images/galerija/klub-prvi-red.jpg", alt: "Prvi red ispred DJ pulta u crvenom svetlu", w: 2000, h: 1336 },
  { src: "/images/galerija/kuca-harmony.jpg", alt: "Neon „harmony of chaos\" iznad ulaza", w: 1500, h: 2000 },
  { src: "/images/galerija/klub-ruka-plavo.jpg", alt: "Ruka u vazduhu pod plavim reflektorima", w: 2000, h: 1336 },
  { src: "/images/club-1.jpg", alt: "Podijum pod plavim laserima i crvenim zavesama", w: 1836, h: 1072 },
  { src: "/images/galerija/basta-koncert-4.jpg", alt: "Gitaristi na bini u bašti, publika u ljubičastom svetlu", w: 2000, h: 1500 },
  { src: "/images/galerija/klub-ruke-kugla.jpg", alt: "Publika ispod disko kugle i crvenih neonskih linija", w: 1336, h: 2000 },
];

export default function Gallery() {
  return (
    <section id="galerija" className="relative overflow-x-clip border-t border-line bg-ink px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div data-reveal="whp" className="mb-10">
          <p className="mb-5 font-mono text-xs uppercase tracking-widest text-accent">
            <TextType text="[ Galerija ]" as="span" loop={false} startOnVisible typingSpeed={55} cursorCharacter="_" />
          </p>
          <SectionalTitle jak="Fotografija" slab="umesto reklame" />
        </div>
        <div data-reveal="whp">
        <Carousel label="Galerija 20/44">
          {slike.map((s) => (
            <figure
              key={s.src}
              className="relative h-[min(68vh,640px)] overflow-hidden border border-line"
              style={{ aspectRatio: `${s.w} / ${s.h}`, maxWidth: "85vw" }}
            >
              <div className="whp-zoom absolute inset-0">
                <ImgReveal src={s.src} alt={s.alt} fill sizes="(max-width: 640px) 85vw, 1100px" className="object-cover" />
              </div>
            </figure>
          ))}
        </Carousel>
        </div>
        <ViewAll href="/galerija">Sve fotografije, po lokalima</ViewAll>
      </div>
    </section>
  );
}
