import Image from "next/image";

/*
  WHP .stack-link-set (calendar strana, „Lockers" / „Ticket purchasing info"; CSS izvučen 13.12.2026):
  paneli 75 % širine (telefon 87.5 %), 2:1 (telefon 1.5:1), padding 60/30/90/30, svaki drugi uz desnu ivicu
  i poravnat desno. Pozadinska fotka na 0.6 sa maskom (0.05 → 0.4), naslov 1.8em uppercase sa tačkastim
  podvlačenjem, podnaslov 10px ispod, ispod njih duga linija sa dvostrukom strelicom (112.5 % širine, 40px,
  okrenuta kod parnih). Hover: naslov u akcent boji, strelica se izduži 20px, fotka puna i 1.01.
*/

type Stavka = { href: string; naslov: string; podnaslov: string; slika: string; alt: string };

function Strelica() {
  // linija + dvostruki šiljak („>>") na kraju, kao WHP stack-link-detail.png
  return (
    <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <line x1="0" y1="20" x2="400" y2="20" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function StackLinkovi({ stavke }: { stavke: Stavka[] }) {
  return (
    <section aria-label="Još o kući" className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-0">
      <div className="my-5 flex flex-col md:mx-[12.5%]">
        {stavke.map((s, i) => {
          const desno = i % 2 === 1;
          return (
            <a
              key={s.href}
              href={s.href}
              className={`group relative w-[87.5%] text-bone sm:w-3/4 ${desno ? "ml-auto" : ""}`}
            >
              <div
                className={`relative z-[2] flex aspect-[1.5/1] w-full flex-col justify-center px-5 pb-20 pt-10 sm:aspect-[2/1] sm:px-[30px] sm:pb-[90px] sm:pt-[60px] ${
                  desno ? "items-end" : "items-start"
                }`}
              >
                <div className={`relative w-full ${desno ? "text-right" : ""}`}>
                  <span
                    className="block font-extrabold uppercase leading-[1.1] tracking-tight underline decoration-bone/80 decoration-dotted decoration-1 underline-offset-[0.175em] transition-colors duration-300 group-hover:text-accent group-hover:decoration-accent group-focus-visible:text-accent"
                    style={{ fontSize: "clamp(1.4rem, 1.9vw, 1.8rem)" }}
                  >
                    {s.naslov}
                  </span>
                  <span className="block pt-2.5 font-bold">{s.podnaslov}</span>
                  {/* duga strelica ispod teksta */}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-10 h-[30px] w-[112.5%] transition-[width] duration-300 group-hover:w-[calc(112.5%+10px)] sm:-bottom-[50px] sm:h-10 sm:group-hover:w-[calc(112.5%+20px)] ${
                      desno ? "right-0 rotate-180" : "left-0"
                    }`}
                  >
                    <Strelica />
                    <svg viewBox="0 0 40 40" className="absolute -right-1 top-0 h-full w-auto overflow-visible" aria-hidden="true">
                      <polyline points="6,4 34,20 6,36" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      <polyline points="-6,4 22,20 -6,36" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="absolute inset-0 -z-0 overflow-hidden">
                <div
                  className={`absolute inset-0 opacity-60 transition-[opacity,transform] duration-[600ms] group-hover:scale-[1.01] group-hover:opacity-100 ${
                    desno
                      ? "[mask-image:linear-gradient(to_right,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.4)_100%)]"
                      : "[mask-image:linear-gradient(to_left,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.4)_100%)]"
                  }`}
                >
                  <Image src={s.slika} alt={s.alt} fill sizes="(max-width: 640px) 90vw, 900px" className="object-cover" />
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
