import Image from "next/image";
import { lokali } from "@/data/lokali";
import { Crosshair, ViewAll } from "@/components/whp";
import BgLetters from "@/components/BgLetters";

/*
  Lokali = WHP „News + updates" (početna), po njihovom CSS-u (izvučeno 13.12.2026):
  - .news-title 31.25 % desno poravnat; .hero-text-title: prvi red sans (span), drugi red teži, 3.8em
  - .news-listing 68.75 % sa isprekidanom vertikalom (opacity 0.3) i nišanom na vrhu svakog članka
  - .article.side-feature: aspect 2.75:1, kvadratna slika 36.36 % levo sa maskom (gasi se udesno,
    0.75 na 50 %), tekst od 27.27 % + 30px, vertikalno centriran
  - .article.text-only: 75 % širine, samo tekst + dugme (kod nas lokali bez fotke)
  - .date-time 0.9em u akcent boji, h3 1.8em, .bordered-link „Read more" bez strelice
  Razlika od WHP-a (Pavle 10.12.2026): bez razmaka između članaka i slika uvek od linije do linije,
  pa slika ima visinu članka (kad tekst ne stane u 2.75:1, članak raste i slika sa njim).
  Telefon (Pavle 13.12.2026: „kao na inspou"): WHP mobilni side-feature, slika 42.85 % sa strane, 2.15:1,
  tekst od 28.57 % + 20px, lista uvučena 12.5 % (zamenilo raniju sliku preko cele širine od 09.12.).
*/

export default function Lokali() {
  return (
    <section id="lokali" className="relative overflow-x-clip bg-ink py-20 md:py-28">
      {/* WHP bg-flood iza bloka */}
      <BgLetters>
        {[0, 1].map((i) => (
          <span key={i} className="text-[30vw] font-black uppercase leading-[0.8] tracking-tighter">
            20/44
          </span>
        ))}
      </BgLetters>

      <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col max-lg:ml-[12.5%] lg:flex-row">
        <div className="relative px-5 pb-2.5 sm:pb-8 md:px-[30px] lg:w-[31.25%] lg:pb-0 lg:text-right">
          <h2
            className="font-black uppercase leading-none tracking-tight text-accent lg:sticky lg:top-28"
            style={{ fontSize: "clamp(2.6rem, 4.2vw, 3.8rem)" }}
          >
            <span className="block font-extrabold">Lokali +</span>
            <span className="block">scene</span>
          </h2>
        </div>

        <div className="relative lg:w-[68.75%]">
          <span aria-hidden="true" className="dash-v absolute -left-px top-0 h-full w-px" />
          {/* WHP bledi kurzivni natpis preko liste („2006–2026") */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[8%] top-[38%] hidden whitespace-nowrap text-[clamp(3rem,5vw,4.5rem)] font-light italic leading-none tracking-tight text-bone/[0.08] lg:block"
          >
            2009–2026
          </span>

          {lokali.map((l) => {
            const kicker = `${l.broj} · ${l.sprat} · ${l.pozicija}`;
            const sadrzaj = (
              <>
                <div className="max-w-[900px]">
                  <p className="pb-[5px] text-[0.75rem] font-bold uppercase text-accent sm:text-[0.9rem]">{kicker}</p>
                  <h3
                    className="pb-5 font-extrabold uppercase leading-[1.1] tracking-tight max-sm:pb-2.5"
                    style={{ fontSize: "clamp(1.25rem, 1.9vw, 1.8rem)" }}
                  >
                    {l.naziv}
                  </h3>
                  <p className="text-sm font-bold uppercase sm:text-base">{l.kratko}</p>
                  <p className="mt-2 max-w-xl text-sm font-medium leading-[1.5] text-bone/90 sm:mt-3 sm:text-base">{l.opis}</p>
                </div>
                {l.strana && (
                  <a
                    href={l.strana}
                    className="mt-4 inline-block border-2 border-bone px-[15px] py-3 text-[0.8rem] font-extrabold uppercase leading-none text-bone transition-colors duration-300 hover:bg-bone hover:text-ink sm:mt-6 md:px-5 md:py-[15px] md:text-base"
                  >
                    Uđi u {l.naziv}
                  </a>
                )}
              </>
            );

            return (
              <article
                key={l.slug}
                id={`lokal-${l.slug}`}
                data-reveal="whp"
                className={`relative isolate flex scroll-mt-24 items-center ${
                  l.slika ? "aspect-[2.15/1] sm:aspect-[2.75/1]" : "sm:w-[85.71%] lg:w-3/4"
                }`}
              >
                <Crosshair className="absolute -left-2.5 -top-2.5 z-10" />

                {l.slika ? (
                  <>
                    <div className="absolute inset-y-0 left-0 -z-10 h-full w-[42.85%] overflow-hidden [mask-image:linear-gradient(to_left,transparent_0%,#000c_50%)] sm:w-[35.71%] lg:w-[36.36%]">
                      <div className="whp-zoom absolute inset-0">
                        <Image
                          src={l.slika}
                          alt={`${l.naziv} — 20/44`}
                          fill
                          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 45vw, 400px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="relative py-5 pl-[calc(28.57%+20px)] pr-5 sm:py-[30px] sm:pl-[calc(28.57%+30px)] sm:pr-[30px] lg:pl-[calc(27.27%+30px)]">
                      {sadrzaj}
                    </div>
                  </>
                ) : (
                  <div className="px-5 py-5 sm:py-[30px] md:px-[30px]">{sadrzaj}</div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px]">
        <ViewAll href="/#kuca">Cela kuća na mapi</ViewAll>
      </div>
    </section>
  );
}
