import Image from "next/image";
import Badge from "@/components/Badge";
import Scramble from "@/components/Scramble";
import SkrolLink from "@/components/SkrolLink";
import DecryptedText from "@/components/ui/decrypted-text";
import { site } from "@/data/site";

/* Registraciona (crop) oznaka — tehnički detalj u uglovima. */
function CropMark({ pos }: { pos: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 h-4 w-4 border-ash/50 ${pos}`}
    />
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative z-0 flex min-h-svh flex-col justify-between overflow-hidden md:sticky md:top-0 md:h-dvh"
    >
      {/* Pozadinska slika */}
      <Image
        src="/images/hero.jpg"
        alt="Publika i DJ u mračnom prostoru 20/44 pod crvenim svetlom"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Zatamnjenje — lakše, da slika jače dođe do izražaja (dole ostaje tamnije zbog teksta) */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/15 to-ink/85" />
      {/* Filmski grain na hero slici */}
      <div className="section-grain" aria-hidden="true" />

      {/* Registracione oznake u uglovima */}
      <CropMark pos="left-4 top-20 border-l border-t md:left-6 md:top-24" />
      <CropMark pos="right-4 top-20 border-r border-t md:right-6 md:top-24" />
      <CropMark pos="bottom-4 left-4 border-b border-l md:bottom-6 md:left-6" />
      <CropMark pos="bottom-4 right-4 border-b border-r md:bottom-6 md:right-6" />

      {/* Tehničke oznake — gornji red */}
      <div className="relative z-10 flex items-start justify-between px-5 pt-24 md:px-8 md:pt-28">
        <span aria-hidden="true" />
        <p className="text-right font-mono text-[10px] uppercase leading-relaxed tracking-widest text-ash md:text-xs">
          <DecryptedText text="Elektronska" animateOn="view" speed={45} maxIterations={12} />
          <br />
          <DecryptedText text="muzička institucija" animateOn="view" speed={45} maxIterations={12} />
        </p>
      </div>

      {/* Centralni sadržaj */}
      <div className="relative z-10 flex flex-col items-center px-5 text-center">
        <h1 className="sr-only">20/44 — underground klub elektronske muzike, Savamala, Beograd</h1>
        <Badge className="badge-intro h-64 w-64 sm:h-72 sm:w-72 md:h-[22rem] md:w-[22rem]" />
        <p className="mt-8 max-w-md font-mono text-sm uppercase tracking-widest text-bone/80">
          <DecryptedText
            text={site.tagline}
            animateOn="view"
            sequential
            speed={38}
            revealDirection="center"
          />
        </p>
        {/* WHP hero „SIGN UP NOW": obični .bordered-link, 2px svetao obrub, 16px bold sans, padding 15/20,
            hover = puna svetla pozadina i taman tekst. */}
        <div className="mt-8">
          <SkrolLink
            cilj="kuca"
            className="inline-block border-2 border-bone px-[15px] py-3 text-[0.8rem] font-extrabold uppercase leading-none text-bone transition-colors duration-300 hover:bg-bone hover:text-ink md:px-5 md:py-[15px] md:text-base"
          >
            Uđi u prostor
          </SkrolLink>
        </div>
      </div>

      {/* WHP .scrambled koordinate: uspravno (−90°) dole levo, 1.2em, isprekidana linija ide dalje nadole.
          Na telefonu ih WHP krije; kod nas ostaju samo od md. */}
      <div className="absolute bottom-24 left-2.5 z-10 h-10 origin-top-left -rotate-90 motion-reduce:hidden md:left-[30px]">
        <span
          aria-hidden="true"
          className="absolute bottom-[calc(50%-1px)] right-[calc(100%+10px)] h-px w-[60vh] opacity-50 [background-image:repeating-linear-gradient(to_right,currentColor_0_6px,transparent_6px_12px)] text-bone"
        />
        <Scramble
          text={site.adresa.koordinate}
          className="block whitespace-nowrap text-base leading-10 text-bone md:text-[1.2rem]"
        />
      </div>

      {/* Donji red — scroll cue + deo grada */}
      <div className="relative z-10 flex items-end justify-between px-5 pb-6 md:px-8 md:pb-8">
        <p className="font-mono text-[10px] uppercase tracking-widest text-ash md:text-xs">
          <DecryptedText
            text={`${site.adresa.deo} · ${site.adresa.grad}`}
            animateOn="view"
            speed={45}
            maxIterations={12}
          />
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-ash md:text-xs">
          <DecryptedText text="Skroluj ↓" animateOn="view" speed={45} maxIterations={12} />
        </p>
      </div>
    </section>
  );
}
