import Image from "next/image";
import Link from "next/link";
import Amblem from "@/components/Amblem";
import Scramble from "@/components/Scramble";
import SkrolLink from "@/components/SkrolLink";
import { site } from "@/data/site";

/*
  Hero po WHP početnoj (.hero-stack .stack-section.top-layer, CSS izvučen 13.12.2026):
  - pozadina = .vid-bg: crno-bela fotka na 0.6 preko crne, maska linear-gradient(to top, 0 → #000 50 %) da se gasi nadole
  - .message-slider-wrap: traka odmah ispod nava (top 90 / telefon 70), obrub gore 1px bone/0.3,
    gradijent 0.4 → 0, stavka padding 20/30 (telefon 12/20), crtica levo 20px (telefon 10), link tačkasto podvučen
  - .stage-wrap: amblem max 460px, padding 40/20, centriran; dugme ispod (bordered-link)
  - .scrambled koordinate: uspravno dole levo (left 30 / telefon 10), početak teksta 40px od dna (telefon 60),
    isprekidana linija 150 % dužine teksta ide dalje nadole
*/
export default function Hero() {
  return (
    <section
      id="top"
      className="relative z-0 flex min-h-svh flex-col overflow-hidden bg-black md:sticky md:top-0 md:h-dvh"
    >
      {/* .vid-bg: opacity 0.6 + maska koja gasi dno */}
      <div className="absolute inset-0 [mask-image:linear-gradient(to_top,transparent_0%,#000_50%)]">
        <Image
          src="/images/hero.jpg"
          alt="Publika i DJ u mračnom prostoru 20/44"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60 grayscale"
        />
      </div>
      {/* Filmski grain */}
      <div className="section-grain" aria-hidden="true" />

      {/* .message-slider-wrap */}
      <div className="absolute left-0 top-[70px] z-[3] w-full border-t border-bone/30 bg-[linear-gradient(180deg,rgba(0,0,0,0.4)_10%,rgba(0,0,0,0)_100%)] text-[0.9em] md:top-[90px]">
        <p className="relative px-5 py-3 font-bold before:absolute before:bottom-[calc(50%-1px)] before:left-0 before:h-px before:w-2.5 before:bg-bone/30 md:px-[30px] md:py-5 md:before:w-5">
          <Link
            href="/kontakt"
            className="text-bone underline decoration-bone/80 decoration-dotted decoration-1 underline-offset-[0.3em] transition-colors duration-300 hover:text-accent hover:decoration-accent"
          >
            Rezervacije i upiti
          </Link>
        </p>
      </div>

      {/* .stack-section.top-layer: padding-top 90 (telefon 70), sadržaj centriran */}
      <div className="relative z-10 flex flex-1 flex-col justify-center pt-[70px] md:pt-[90px]">
        <h1 className="sr-only">20/44 — underground klub elektronske muzike, Savamala, Beograd</h1>
        {/* .stage-wrap: max 1000, padding 40/20 */}
        <div className="mx-auto w-full max-w-[1000px] px-5 py-10">
          <Amblem
            dugme={
              <SkrolLink
                cilj="kuca"
                className="inline-block border-2 border-bone px-[15px] py-3 text-[0.8rem] font-extrabold uppercase leading-none text-bone transition-colors duration-300 hover:bg-bone hover:text-ink md:px-5 md:py-[15px] md:text-base"
              >
                Uđi u prostor
              </SkrolLink>
            }
          />
        </div>
      </div>

      {/* .scrambled: −90°, 1.2em, line-height 40; početak teksta 60px od dna na telefonu, 40px od md */}
      <div className="absolute bottom-5 left-2.5 z-10 h-10 origin-top-left -rotate-90 motion-reduce:hidden md:bottom-0 md:left-[30px]">
        <span
          aria-hidden="true"
          className="absolute bottom-[calc(50%-1px)] right-[calc(100%+10px)] h-px w-[150%] opacity-50 [background-image:repeating-linear-gradient(to_right,currentColor_0_6px,transparent_6px_12px)] text-bone"
        />
        <Scramble
          text={site.adresa.koordinate}
          className="block whitespace-nowrap text-[1.2rem] font-bold leading-10 text-bone"
        />
      </div>
    </section>
  );
}
