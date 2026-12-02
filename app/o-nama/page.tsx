import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BgLetters from "@/components/BgLetters";
import PageHero from "@/components/PageHero";
import ImgReveal from "@/components/ImgReveal";
import Carousel from "@/components/Carousel";
import LokalKartica from "@/components/LokalKartica";
import TextType from "@/components/ui/text-type";
import { SectionalTitle, ViewAll } from "@/components/whp";
import { ArrowUpRight } from "@/components/icons";
import { principi } from "@/components/About";
import { onama } from "@/data/onama";
import { lokali } from "@/data/lokali";

/*
  /o-nama po WHP editorijal šablonu (/twenty-years-in-manchester/): naslov → široka fotka sa
  .caption trakom → tekst u centralnoj koloni (12.5 % margine) → image karusel.
  Između: hronologija u rasporedu event panela (fotka levo, podaci desno), žuti panel filozofije
  i karusel kartica svih lokala.
*/

export const metadata: Metadata = {
  title: "O nama — 20/44 | Od splava na Savi do Karađorđeve 44",
  description: onama.uvod,
  openGraph: {
    title: "O nama — 20/44",
    description: onama.uvod,
    type: "website",
    images: ["/images/galerija/klub-svetla.jpg"],
  },
};

const karusel = [
  { src: "/images/galerija/basta-koncert-1.jpg", alt: "Koncert u bašti, publika pod plavim i žutim svetlom", w: 2000, h: 1500 },
  { src: "/images/galerija/klub-kugla-laseri.jpg", alt: "Disko kugla i crveni laseri iznad podijuma", w: 1336, h: 2000 },
  { src: "/images/gore/gore-publika.jpg", alt: "Puno potkrovlje GORE Lounge-a", w: 1336, h: 2000 },
  { src: "/images/galerija/klub-ruka-plavo.jpg", alt: "Ruka u vazduhu pod plavim reflektorima", w: 2000, h: 1336 },
  { src: "/images/stajga/stj-bend-uzivo.jpg", alt: "Mali koncert u Studiju Štajga", w: 1600, h: 1067 },
  { src: "/images/galerija/kuca-harmony.jpg", alt: "Neon „harmony of chaos\" iznad ulaza", w: 1500, h: 2000 },
  { src: "/images/opservatorijum/ops-vece-crveno.jpg", alt: "Veče u Opservatorijumu, crveno svetlo", w: 2000, h: 1333 },
  { src: "/images/galerija/klub-prvi-red.jpg", alt: "Prvi red ispred DJ pulta", w: 2000, h: 1336 },
];

const btn = "inline-flex items-center gap-2 border-2 px-5 py-[14px] text-base font-bold uppercase leading-none transition-colors duration-300";

export default function ONamaPage() {
  return (
    <>
      <Nav />
      <main id="top" className="relative overflow-x-clip">
        <BgLetters>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="text-[34vw] font-black uppercase leading-[0.8] tracking-tighter">
              2009
            </span>
          ))}
        </BgLetters>

        <PageHero prefix="O nama" naslov={<>Od splava<br />do Savamale</>} dekor="Od 2009." />

        {/* Široka fotka + WHP .caption */}
        <figure className="relative z-10 mx-auto max-w-[1600px]">
          <div className="relative aspect-[16/9] overflow-hidden max-sm:aspect-[4/3]">
            <ImgReveal
              src="/images/galerija/klub-svetla.jpg"
              alt="Pun podijum Main kluba, crveni zraci preko publike"
              fill
              priority
              sizes="(max-width: 1600px) 100vw, 1600px"
              className="object-cover"
            />
          </div>
          <figcaption className="inline-block bg-panel/80 px-5 py-2.5 text-sm text-bone md:px-[30px]">
            Main klub, Karađorđeva 44
          </figcaption>
        </figure>

        {/* Tekst u centralnoj koloni (WHP .centre-col-wide: 12.5 % sa strane, telefon 20px) */}
        <section className="relative z-10 mx-5 py-20 md:mx-[12.5%] md:py-28">
          <p data-reveal className="text-tex max-w-4xl font-black uppercase leading-[1.05] tracking-tight" style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.6rem)" }}>
            {onama.uvod}
          </p>
          <div data-reveal-group className="mt-10 max-w-2xl space-y-6 text-[1rem] font-medium leading-[1.6] text-bone/90 md:ml-[25%]">
            {onama.pasusi.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="font-black uppercase text-accent">{onama.zavrsna}</p>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2 md:ml-[25%]">
            {onama.zanrovi.map((z) => (
              <li key={z} className="border-2 border-bone/60 px-3 py-1.5 text-[0.75rem] font-bold uppercase leading-none">
                {z}
              </li>
            ))}
          </ul>
        </section>

        {/* Hronologija: fotka uz levu ivicu, podaci desno (raspored WHP event panela) */}
        <section className="relative z-10 mx-auto max-w-[1600px] border-t border-line" aria-labelledby="hronologija">
          <div className="flex flex-col lg:flex-row lg:items-stretch">
            <figure className="relative aspect-[3/4] w-full overflow-hidden sm:aspect-square lg:aspect-auto lg:min-h-[640px] lg:w-1/2">
              <ImgReveal
                src="/images/galerija/kuca-tabla-ponton.jpg"
                alt="Stari putokaz: 20/44 klub, ponton"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="poster-slide object-cover"
                style={{ objectPosition: "50% 45%" }}
              />
              <figcaption className="absolute bottom-0 left-0 bg-ink/80 px-5 py-2.5 text-sm md:px-[30px]">Putokaz sa splava</figcaption>
            </figure>
            <div className="w-full pb-16 pt-5 lg:w-1/2 lg:pt-[30px]">
              <p className="tag-bleed tex-noise inline-block bg-accent py-[7px] pl-5 pr-2.5 text-[1.1rem] font-bold uppercase leading-[1.1] text-ink md:pl-[30px]">
                Hronologija
              </p>
              <h2 id="hronologija" className="sr-only">
                Hronologija
              </h2>
              <ol data-reveal-group className="mt-8 px-5 md:px-[30px]">
                {onama.hronologija.map((h, i) => (
                  <li key={h.kad} className="border-t border-line py-6">
                    <p className="font-mono text-xs uppercase tracking-widest text-smoke">{String(i + 1).padStart(2, "0")}</p>
                    <p
                      className={`mt-2 font-black uppercase leading-none tracking-tighter ${i === onama.hronologija.length - 1 ? "text-accent" : "text-tex"}`}
                      style={{ fontSize: "clamp(2.2rem, 4.2vw, 3.9rem)" }}
                    >
                      {h.kad}
                    </p>
                    <p className="mt-2 max-w-md font-bold uppercase leading-snug">{h.sta}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Filozofija: žuti panel + pravila kuće */}
        <section className="relative z-10 border-t border-line px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div data-reveal className="tex-noise relative self-start bg-accent px-5 py-[30px] text-ink md:px-[30px] md:py-10">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest">[ Filozofija ]</p>
              <h2 className="font-black uppercase leading-[0.95] tracking-tight" style={{ fontSize: "clamp(1.75rem, 2.6vw, 2.4rem)" }}>
                Nije klasičan klub.
              </h2>
              <p className="mt-4 text-[0.95rem] font-bold leading-snug">
                Muzika, atmosfera i zajednica uvek su ispred komercijalnog noćnog provoda.
              </p>
              <span aria-hidden="true" className="tick-ruler absolute bottom-0 left-5 h-[15px] w-[180px] md:left-[30px]" />
            </div>
            <div>
              <p className="mb-5 font-mono text-xs uppercase tracking-widest text-accent">[ Šest pravila ]</p>
              <ol data-reveal-group className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {principi.map((p, i) => (
                  <li key={p} className="flex items-start gap-3 border-t border-bone/15 pt-3">
                    <span className="text-3xl font-black leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span className="pt-0.5 text-[0.95rem] font-bold uppercase leading-snug">{p}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Image karusel (WHP editorijal) */}
        <section className="relative z-10 border-t border-line px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div data-reveal className="mb-10">
              <p className="mb-5 font-mono text-xs uppercase tracking-widest text-accent">
                <TextType text="[ Jedna zgrada ]" as="span" loop={false} startOnVisible typingSpeed={55} cursorCharacter="_" />
              </p>
              <SectionalTitle jak="Više" slab="scena" />
            </div>
            <Carousel label="Fotografije 20/44" arrowsSide>
              {karusel.map((f) => (
                <figure
                  key={f.src}
                  className="relative h-[min(68vh,640px)] overflow-hidden border border-line"
                  style={{ aspectRatio: `${f.w} / ${f.h}`, maxWidth: "85vw" }}
                >
                  <ImgReveal src={f.src} alt={f.alt} fill sizes="(max-width: 640px) 85vw, 900px" className="object-cover" />
                </figure>
              ))}
            </Carousel>
            <ViewAll href="/galerija">Sve fotografije</ViewAll>
          </div>
        </section>

        {/* Svi lokali */}
        <section className="relative z-10 border-t border-line px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div data-reveal className="mb-10">
              <SectionalTitle jak={`${lokali.length} prostora`} slab="pod jednim krovom" />
            </div>
            <Carousel label="Lokali 20/44" slideClassName="w-[78vw] sm:w-[340px]">
              {lokali.map((l) => (
                <LokalKartica key={l.slug} l={l} />
              ))}
            </Carousel>
            <div className="mt-14 flex flex-wrap gap-2.5">
              <a href="/kontakt" className={`${btn} border-accent bg-accent text-ink hover:bg-ink hover:text-accent`}>
                Piši nam
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="/#kuca" className={`${btn} border-bone text-bone hover:bg-bone hover:text-ink`}>
                Cela kuća na mapi
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
