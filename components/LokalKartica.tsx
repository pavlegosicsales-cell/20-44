import Image from "next/image";
import type { Lokal } from "@/data/lokali";

/* WHP .event-card: svetla teksturisana kartica, mesto sa crticom od ivice, žuta oznaka koja kreće
   od leve ivice kartice, veliki naslov, tamno dugme. Koriste je strane lokala i /o-nama. */
export default function LokalKartica({ l }: { l: Lokal }) {
  return (
    <a
      href={l.strana ?? `/#lokal-${l.slug}`}
      className="group tex-noise flex h-full flex-col overflow-hidden bg-[#dededa] text-ink"
    >
      <div className="relative aspect-square overflow-hidden bg-ink">
        {l.slika ? (
          <Image
            src={l.slika}
            alt={`${l.naziv} — 20/44`}
            fill
            sizes="(max-width: 640px) 78vw, 340px"
            className="object-cover transition-[scale] duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          /* lokal još bez fotke: veliki bledi broj */
          <span aria-hidden="true" className="absolute bottom-3 left-5 text-[9rem] font-black leading-none tracking-tighter text-bone/10">
            {l.broj}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col items-start pb-7 pr-5">
        <p className="flex items-center gap-2 pt-4 font-mono text-[11px] uppercase tracking-widest text-ink/70">
          <span className="h-px w-4 bg-ink/60" />
          {l.sprat}
        </p>
        <span className="tex-noise mt-2 bg-accent py-2 pl-5 pr-3 font-mono text-[11px] uppercase tracking-widest">{l.kratko}</span>
        <p className="pb-6 pl-5 pt-4 text-[1.7rem] font-black uppercase leading-none tracking-tighter">{l.naziv}</p>
        <span className="ml-5 mt-auto inline-flex items-center border-2 border-ink px-4 py-3 text-sm font-bold uppercase leading-none transition-colors duration-300 group-hover:bg-ink group-hover:text-bone">
          {l.strana ? "Uđi u lokal" : "Pogledaj lokal"}
        </span>
      </div>
    </a>
  );
}
