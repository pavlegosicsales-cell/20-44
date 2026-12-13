import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BgLetters from "@/components/BgLetters";
import ImgReveal from "@/components/ImgReveal";
import Carousel from "@/components/Carousel";
import Hronologija from "@/components/Hronologija";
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

        {/* Hero po WHP /apple-music-verification/ (Pavle 13.12.2026, CSS izvučen):
            .apple-music-background: fotka preko cele širine, min 70vh, opacity 0.4, maska koja je gasi nadole;
            .copop-apple-music-panel: kolona od 12.5 % (telefon samo levo 12.5 %), padding 120/30 (telefon 120/20),
            min 70vh, sadržaj vertikalno centriran; naslov .hero-text-title 3.8em teksturisan, kvadrat sa
            tačkastom linijom gore levo (left -30, top -20); pasusi bold, status 1.1em, beli bordered-link. */}
        <section className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-full min-h-[70vh] opacity-40 [mask-image:linear-gradient(to_top,transparent_0%,#000_100%)]"
          >
            <ImgReveal
              src="/images/galerija/klub-ruka-plavo.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="relative z-[2] mx-auto max-w-[1600px] pt-5 sm:pt-[30px]">
            <div className="ml-[12.5%] sm:mr-[12.5%]">
              <div className="flex min-h-[70vh] w-full flex-col justify-center px-5 py-[120px] sm:px-[30px]">
                <h1 className="relative mb-5">
                  <span aria-hidden="true" className="pointer-events-none absolute -left-5 -top-5 h-[47px] w-[100px] sm:-left-[30px]">
                    <span className="absolute left-0 top-0 h-2 w-2 bg-bone/80" />
                    <span className="absolute left-2 right-0 top-[3px] h-px [background-image:repeating-linear-gradient(to_right,rgba(233,240,240,0.7)_0_4px,transparent_4px_9px)]" />
                    <span className="absolute bottom-0 left-[3px] top-2 w-px [background-image:repeating-linear-gradient(to_bottom,rgba(233,240,240,0.7)_0_4px,transparent_4px_9px)]" />
                  </span>
                  <span className="sr-only">O nama: </span>
                  <span
                    className="text-tex block py-2.5 font-black uppercase leading-none tracking-tight sm:py-5"
                    style={{ fontSize: "clamp(2.6rem, 4.75vw, 3.8rem)" }}
                  >
                    Od splava do Savamale
                  </span>
                </h1>
                <div className="max-w-[1000px] space-y-2.5 text-[0.95rem] font-bold leading-[1.35] text-bone sm:space-y-5 sm:text-[1.1rem]">
                  <p className="text-pretty">{onama.uvod}</p>
                  <p className="text-pretty">{onama.pasusi[0]}</p>
                  <p>
                    Upoznaj <a href="#prostori" className="underline decoration-bone/80 decoration-dotted decoration-1 underline-offset-[0.3em] opacity-90 transition-colors duration-300 hover:text-accent hover:decoration-accent hover:opacity-100">{lokali.length} prostora pod jednim krovom</a>
                  </p>
                </div>
                <p className="mb-5 mt-5 max-w-[1000px] text-[0.9rem] font-bold sm:mb-[30px] sm:text-[1.1rem]">{onama.zavrsna}</p>
                <div>
                  <a
                    href="#hronologija-blok"
                    className="inline-block border-2 border-bone px-[15px] py-3 text-[0.8rem] font-extrabold uppercase leading-none text-bone transition-colors duration-300 hover:bg-bone hover:text-ink md:px-5 md:py-[15px] md:text-base"
                  >
                    Hronologija kluba
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ostatak klijentovog teksta (WHP .centre-col-wide: 12.5 % sa strane, telefon 20px) */}
        <section className="relative z-10 mx-5 pb-20 md:mx-[12.5%] md:pb-28">
          <div data-reveal-group className="max-w-2xl space-y-6 text-[1rem] font-medium leading-[1.6] text-bone/90 md:ml-[25%]">
            {onama.pasusi.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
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
        <section id="hronologija-blok" className="relative z-10 mx-auto max-w-[1600px] scroll-mt-24 border-t border-line" aria-labelledby="hronologija">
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
              <Hronologija stavke={onama.hronologija} />
            </div>
          </div>
        </section>

        {/* Filozofija + pravila (08.12.2026, Pavle: „mnogo ružno“). Po WHP-u:
            - WHP home .stack-section: fotka preko cele širine (ugašena u crno-belo, maska ka crnoj), krupan naslov preko nje
            - WHP /information .info-link: žute kartice 2:1 sa zrnom, tekst dole desno → 6 pravila, broj gore levo */}
        <section className="relative z-10 overflow-hidden border-t border-line" aria-labelledby="filozofija">
          {/* Bez zrna/sloja preko fotke: siva magla je zabranjena. Kontrast gore, maska ka čistoj crnoj. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[min(100vh,820px)]"
            style={{ maskImage: "linear-gradient(to bottom, #000 25%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 25%, transparent 100%)" }}
          >
            <div className="absolute inset-0 opacity-70 [filter:grayscale(1)_contrast(1.4)_brightness(0.95)]">
              <ImgReveal src="/images/galerija/klub-ruke-gore.jpg" alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: "50% 30%" }} />
            </div>
          </div>

          <div data-reveal="whp" className="relative mx-auto max-w-[1600px] px-5 pb-20 pt-24 md:px-[30px] md:pb-28 md:pt-40 lg:pl-[12.5%]">
            <p className="mb-6 font-mono text-xs uppercase tracking-widest text-accent">[ Filozofija ]</p>
            <h2 id="filozofija" className="font-black uppercase leading-[0.88] tracking-tighter" style={{ fontSize: "clamp(3rem, 8.5vw, 8.5rem)" }}>
              <span className="text-tex block">Nije klasičan</span>
              <span className="block font-medium text-bone/85">klub.</span>
            </h2>
            <div className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-lg font-bold leading-snug md:text-xl">
                Muzika, atmosfera i zajednica uvek su ispred komercijalnog noćnog provoda.
              </p>
              <p className="font-mono text-xs uppercase tracking-widest text-ash md:pr-[12.5%]">[ Šest pravila kuće ]</p>
            </div>

            <ol data-reveal-group className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-5 md:mt-16 lg:mr-[6%] lg:grid-cols-3" aria-label="Pravila kuće">
              {principi.map((p, i) => (
                <li
                  key={p}
                  className="tex-noise flex min-h-[96px] flex-col justify-between gap-4 bg-accent p-4 text-ink sm:aspect-[2/1] sm:p-5 md:p-6"
                >
                  <span className="font-mono text-xs font-bold tracking-widest">{String(i + 1).padStart(2, "0")} / 06</span>
                  <span className="self-end text-right font-black uppercase leading-[1.05] tracking-tight" style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.45rem)" }}>
                    {p}
                  </span>
                </li>
              ))}
            </ol>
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
            <Carousel label="Fotografije 20/44">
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
        <section id="prostori" className="relative z-10 scroll-mt-24 border-t border-line px-5 py-20 md:px-8 md:py-28">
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
