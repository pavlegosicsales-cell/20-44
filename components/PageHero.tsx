/*
  WHP editorijal naslov (.hero.half-height > h1.page-title), research/2026-11-23-…-teardown.md:
  min 30vh, sadržaj uz dno; nadnaslov (.prefix, 0.35em sans) iznad velikog teksturisanog naslova;
  padding 30/30/70 (telefon 20/20/60); ispod naslova title-detail linija na 37.5 % širine (telefon 50 %).
  Bledi kurzivni dekor pluta preko linije, kao na stranama lokala. Koriste ga /galerija, /kontakt, /o-nama.
*/
/*
  `slika` = WHP .hero.half-height.calendar (Pavle 13.12.2026, /galerija): fotka iza naslova na 0.3, sivo,
  viša od heroja za 250px i gasi se nadole (maska do 50 %); nadnaslov je tada sans (.prefix), ne mono.
*/
export default function PageHero({
  prefix,
  naslov,
  dekor,
  slika,
  children,
}: {
  prefix: string;
  naslov: React.ReactNode;
  dekor?: string;
  slika?: string;
  children?: React.ReactNode;
}) {
  const hero = (
    <header className="relative z-10 mx-auto flex min-h-[30vh] max-w-[1600px] flex-col justify-end pb-2.5 pt-28 md:pb-5 md:pt-36">
      <div className="relative">
        <h1 className="relative px-5 pb-[60px] pt-5 md:px-[30px] md:pb-[70px] md:pt-[30px]">
          {slika ? (
            <span className="block text-[clamp(1.1rem,1.75vw,1.75rem)] font-extrabold uppercase leading-[1.5] text-bone/90">{prefix}</span>
          ) : (
            <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-accent">[ {prefix} ]</span>
          )}
          <span
            className="text-tex block font-black uppercase leading-[0.92] tracking-tighter"
            style={{ fontSize: "clamp(2.6rem, 7vw, 6.5rem)" }}
          >
            {naslov}
          </span>
        </h1>
        {/* title-detail-base: linija sa vertikalom i polukrugom na spoju */}
        <div aria-hidden="true" className="absolute bottom-[30px] left-0 h-px w-1/2 bg-bone/40 md:w-[37.5%]">
          <span className="absolute -top-16 left-0 h-[4.5rem] w-px bg-gradient-to-b from-bone/0 to-bone/45" />
          <span className="absolute left-0 top-1/2 h-3 w-1.5 -translate-y-1/2 rounded-r-full border border-l-0 border-bone/70" />
        </div>
        {dekor && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-[30px] left-[30%] translate-y-[38%] whitespace-nowrap text-[clamp(1.8rem,3.6vw,3.4rem)] font-light italic leading-none tracking-tight text-bone/[0.13] max-sm:left-[22%] ${slika ? "max-sm:hidden" : ""}`}
          >
            {dekor}
          </span>
        )}
      </div>
      {children && <div className="px-5 md:px-[30px] md:pl-[12.5%]">{children}</div>}
    </header>
  );

  if (!slika) return hero;
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[calc(100%+250px)] overflow-hidden [mask-image:linear-gradient(to_top,transparent_0%,#000_50%)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={slika} alt="" className="h-full w-full object-cover opacity-30 grayscale" />
      </div>
      {hero}
    </div>
  );
}
