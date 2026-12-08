import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ImgReveal from "@/components/ImgReveal";
import Carousel from "@/components/Carousel";
import BgLetters from "@/components/BgLetters";
import { SectionalTitle, ViewAll } from "@/components/whp";
import TextType from "@/components/ui/text-type";
import { ArrowUpRight } from "@/components/icons";
import { lokali } from "@/data/lokali";
import LokalKartica from "@/components/LokalKartica";

/*
  Šablon strane lokala po WHP event strani (research/2026-11-23-thewarehouseproject-podstrane-teardown.md):
  event panel (poster | detalji) → karusel fotki → ritam → "ostali lokali" karusel kartica.
  Koriste ga /gore, /opservatorijum, /stajga. Sadržaj je u data/<lokal>.ts.
*/

export type Slika = { src: string; alt: string; w: number; h: number };

export type StranaLokala = {
  slug: string; // slug iz data/lokali.ts (broj, sprat)
  naziv: string; // za čitače ekrana
  naslov: React.ReactNode; // vizuelni h1 (znak ili tekst)
  pozadina: React.ReactNode; // ogromna bleda slova (WHP bg-flood)
  dekor: string; // bledi kurziv preko linije naslova (WHP "2006–2026")
  mesto: string;
  vreme: string;
  primarno: { href: string; label: string; spolja?: boolean };
  podnaslov: string;
  pasusi: readonly string[];
  oznake: readonly string[];
  poster: { src: string; alt: string; pozicija?: string };
  slike?: readonly Slika[];
  galerija?: { eyebrow: string; jak: string; slab: string };
  ritam?: readonly { kad: string; sta: string }[];
  zavrsna?: string;
};

/* WHP title-detail-base: duga linija ispod naslova, vertikalna crta na ivici kolone (gore bleđa)
   i polukrug "D" na spoju. */
function TitleDetail() {
  return (
    <div aria-hidden="true" className="relative h-px w-3/4 max-w-md bg-bone/40">
      <span className="absolute -top-16 left-0 h-[7.75rem] w-px bg-gradient-to-b from-bone/10 via-bone/45 to-bone/45" />
      <span className="absolute left-0 top-1/2 h-3 w-1.5 -translate-y-1/2 rounded-r-full border border-l-0 border-bone/70" />
    </div>
  );
}

/* WHP .bordered-link: 2px obrub, padding 15/20, 16px bold sans uppercase */
const btn = "inline-flex items-center gap-2 border-2 px-5 py-[14px] text-base font-bold uppercase leading-none transition-colors duration-300";

export default function LokalStrana({ s }: { s: StranaLokala }) {
  const lokal = lokali.find((l) => l.slug === s.slug)!;
  const ostali = lokali.filter((l) => l.slug !== s.slug);
  const ritam = s.ritam ?? [];
  // Duže reči u traci (npr. "Nemoguće.") dobijaju manji font da ne izađu iz kolone.
  const dugaRec = ritam.some((r) => r.sta.length > 8);

  return (
    <>
      <Nav />
      <main id="top" className="relative overflow-x-clip">
        {/* WHP bg-flood: ogromna bleda slova iza svega, sporiji skrol */}
        <BgLetters>{s.pozadina}</BgLetters>

        {/* Event panel — poster uz levu ivicu, detalji desno */}
        <section className="relative z-10 mx-auto max-w-[1600px] pt-20 md:pt-24">
          <div className="flex flex-col lg:flex-row lg:items-start">
            <figure className="relative z-10 aspect-square w-full overflow-hidden lg:w-1/2">
              <ImgReveal
                src={s.poster.src}
                alt={s.poster.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectPosition: s.poster.pozicija ?? "50% 50%" }}
                className="poster-slide object-cover"
              />
            </figure>

            {/* Detalji — mere sa WHP .event-details (1440px): padding-top 30, koraci od 30px,
                oznaka 17.6px, naslov 48px, mesto/vreme 17.6px, dugme 16px, tekst 14.4px */}
            <div className="w-full pb-16 pt-5 lg:w-1/2 lg:pt-[30px]">
              <p className="tag-bleed tex-noise inline-block bg-accent py-[7px] pl-5 pr-2.5 text-[1.1rem] font-bold uppercase leading-[1.1] text-ink md:pl-[30px]">
                Lokal {lokal.broj} · {lokal.sprat}
              </p>

              <div className="relative">
                <h1 className="px-5 pb-[30px] pt-5 md:px-[30px] md:pt-[30px]">
                  <span className="sr-only">{s.naziv}</span>
                  <span aria-hidden="true">{s.naslov}</span>
                </h1>
                <TitleDetail />
                {/* WHP: bledi kurzivni natpis koji pluta preko linije ispod naslova ("2006–2026") */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-[38%] translate-y-[38%] whitespace-nowrap text-[clamp(2rem,3.6vw,3.4rem)] font-light italic leading-none tracking-tight text-bone/[0.13]"
                >
                  {s.dekor}
                </span>
              </div>

              <div className="px-5 pt-5 md:px-[30px] md:pt-[30px]">
                <p className="text-[1.1rem] font-black uppercase leading-tight tracking-tight">{s.mesto}</p>
                <p className="text-[1.1rem] leading-tight">{s.vreme}</p>
              </div>

              <div className="flex flex-wrap gap-2.5 px-5 pt-5 md:px-[30px] md:pt-[30px]">
                <a
                  href={s.primarno.href}
                  {...(s.primarno.spolja ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${btn} border-accent bg-accent text-ink hover:bg-ink hover:text-accent`}
                >
                  {s.primarno.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="/#lokali" className={`${btn} border-bone text-bone hover:bg-bone hover:text-ink`}>
                  Svi lokali
                </a>
              </div>

              <div className="space-y-5 break-words px-5 pt-5 text-[0.9rem] leading-[1.55] md:px-[30px] md:pt-[30px]">
                <p className="font-bold uppercase">{s.podnaslov}</p>
                {s.pasusi.map((p) => (
                  <p key={p} className="font-medium">
                    {p}
                  </p>
                ))}
                <ul className="flex flex-wrap gap-2 pt-1">
                  {s.oznake.map((z) => (
                    <li key={z} className="border-2 border-bone/60 px-3 py-1.5 text-[0.75rem] font-bold uppercase leading-none">
                      {z}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Karusel fotki (WHP .image-carousel) */}
        {s.slike && s.slike.length > 0 && s.galerija && (
          <section className="relative z-10 border-t border-line px-5 py-20 md:px-8 md:py-28">
            <div className="mx-auto max-w-6xl">
              <div data-reveal className="mb-10">
                <p className="mb-5 font-mono text-xs uppercase tracking-widest text-accent">
                  <TextType text={`[ ${s.galerija.eyebrow} ]`} as="span" loop={false} startOnVisible typingSpeed={55} cursorCharacter="_" />
                </p>
                <SectionalTitle jak={s.galerija.jak} slab={s.galerija.slab} />
              </div>
              <Carousel label={`Fotografije — ${s.naziv}`}>
                {s.slike.map((f) => (
                  <figure
                    key={f.src}
                    className="relative h-[min(68vh,640px)] overflow-hidden border border-line"
                    style={{ aspectRatio: `${f.w} / ${f.h}`, maxWidth: "85vw" }}
                  >
                    <ImgReveal src={f.src} alt={f.alt} fill sizes="(max-width: 640px) 85vw, 900px" className="object-cover" />
                  </figure>
                ))}
              </Carousel>
              <ViewAll href={`/galerija?lokal=${s.slug}`}>Sve fotografije u galeriji</ViewAll>
            </div>
          </section>
        )}

        {/* Ritam (09.12.2026, Pavle: „mnogo gadno“ za staru traku od 3 polja). WHP editorijal: svaka reč
            ogroman red preko cele širine, mono oznaka levo; poslednja reč na žutoj .tag-bleed traci do
            leve ivice ekrana (kao oznaka „Hronologija“ / WHP event tag). */}
        {ritam.length > 0 && (
          <section aria-label={s.zavrsna ?? s.naziv} className="relative z-10 overflow-x-clip border-t border-line py-16 md:py-24">
            <div className="mx-auto max-w-[1600px] px-5 md:px-[30px] lg:pl-[12.5%]">
              <p className="mb-6 font-mono text-xs uppercase tracking-widest text-accent md:mb-10">[ Ritam ]</p>
              <ol data-reveal-group>
                {ritam.map((r, i) => {
                  const poslednji = i === ritam.length - 1;
                  return (
                    <li
                      key={r.kad}
                      className="grid items-center gap-2 border-t border-line py-5 md:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] md:gap-0 md:py-7"
                    >
                      <p
                        className={`relative z-10 font-mono text-xs uppercase tracking-widest md:pr-8 md:text-right ${
                          poslednji ? "text-smoke md:text-ink" : "text-smoke"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")} · {r.kad}
                      </p>
                      <div>
                        <span
                          className={`inline-block font-black uppercase leading-[0.92] tracking-tighter ${
                            poslednji ? "tag-bleed tex-noise bg-accent py-1 pr-5 text-ink md:pr-8" : "text-tex"
                          }`}
                          style={{ fontSize: dugaRec ? "clamp(2.4rem, 7vw, 6.5rem)" : "clamp(2.75rem, 8.5vw, 7.75rem)" }}
                        >
                          {r.sta}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        )}

        {/* Ostali lokali (WHP "Other upcoming events") */}
        <section className="relative z-10 border-t border-line px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div data-reveal className="mb-10">
              <SectionalTitle jak="Ostali" slab="lokali u kući" />
            </div>
            <Carousel label="Ostali lokali 20/44" slideClassName="w-[78vw] sm:w-[340px]">
              {ostali.map((l) => (
                <LokalKartica key={l.slug} l={l} />
              ))}
            </Carousel>
            <ViewAll href="/#kuca">Cela kuća na mapi</ViewAll>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
