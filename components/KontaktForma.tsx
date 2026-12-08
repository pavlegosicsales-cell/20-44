"use client";

import { cloneElement, useEffect, useRef, useState } from "react";
import { lokali } from "@/data/lokali";
import { site } from "@/data/site";
import { ArrowUpRight } from "@/components/icons";

/*
  Kontakt čarobnjak u 5 koraka: povod → detalji → poruka → kontakt → pregled.
  - Povod su WHP .info-link kartice (žute, zrno, 2:1, naslov dole desno); klik bira i odmah ide dalje.
  - Polja: 50px, stalan obrub 2px (bez njega se na crnoj ne vide dok se ne klikne, Pavle 02.12.), beli na fokusu, žuti na grešci.
  - Detalji zavise od povoda (rezervacija/proslava: lokal, datum, broj ljudi; booking: izvođač, link; press: medij).
  - Slanje: POST na site.formaUrl (Google Apps Script, text/plain da ne ide preflight).
    Dok adresa nije podešena, poslednje dugme otvara SMS ka klubu sa sastavljenom porukom.
*/

type Povod = "rezervacija" | "proslava" | "booking" | "press" | "drugo";

const povodi: { kljuc: Povod; naziv: string; opis: string }[] = [
  { kljuc: "rezervacija", naziv: "Rezervacija", opis: "Sto ili mesto za veče" },
  { kljuc: "proslava", naziv: "Proslava i najam", opis: "Rođendan, privatno okupljanje, prostor za događaj" },
  { kljuc: "booking", naziv: "Booking i saradnja", opis: "DJ-evi, bendovi, promoteri, umetnici" },
  { kljuc: "press", naziv: "Press i mediji", opis: "Intervjui, snimanja, akreditacije" },
  { kljuc: "drugo", naziv: "Nešto drugo", opis: "Pitanje, predlog, izgubljena stvar" },
];

const koraci = ["Povod", "Detalji", "Poruka", "Kontakt", "Pregled"];

type Podaci = {
  povod: Povod | "";
  lokal: string;
  datum: string;
  brojLjudi: string;
  izvodjac: string;
  link: string;
  medij: string;
  poruka: string;
  ime: string;
  email: string;
  telefon: string;
  website: string; // zamka za botove, ostaje prazno
};

const prazno: Podaci = {
  povod: "",
  lokal: "",
  datum: "",
  brojLjudi: "",
  izvodjac: "",
  link: "",
  medij: "",
  poruka: "",
  ime: "",
  email: "",
  telefon: "",
  website: "",
};

const SVEJEDNO = "Svejedno";
const sviLokali = [SVEJEDNO, ...lokali.map((l) => l.naziv)];
const danas = () => new Date().toISOString().slice(0, 10);

const polje =
  "h-[50px] w-full border-2 border-bone/40 bg-panel px-5 text-base text-bone outline-none transition-[border-color,background-color] duration-300 placeholder:text-bone/45 hover:border-bone/60 focus:border-bone focus:bg-[#1c1f1f] aria-[invalid=true]:border-accent [color-scheme:dark]";
const oznaka = "mb-2 block font-mono text-xs uppercase tracking-widest text-smoke";
const btn = "inline-flex items-center justify-center gap-2 border-2 px-5 py-[14px] text-base font-bold uppercase leading-none transition-colors duration-300";

function greske(k: number, p: Podaci): Record<string, string> {
  const g: Record<string, string> = {};
  if (k === 1) {
    if (p.povod === "rezervacija" || p.povod === "proslava") {
      if (!p.datum) g.datum = "Izaberi datum.";
      else if (p.datum < danas()) g.datum = "Datum je prošao.";
      const n = Number(p.brojLjudi);
      if (!p.brojLjudi || !Number.isInteger(n) || n < 1) g.brojLjudi = "Upiši broj ljudi.";
    }
    if (p.povod === "booking" && !p.izvodjac.trim()) g.izvodjac = "Kako se zove izvođač ili projekat?";
    if (p.povod === "press" && !p.medij.trim()) g.medij = "Za koji medij pišeš?";
  }
  // poruka nikad nije obavezna (Pavle 02.12.2026)
  if (k === 3) {
    if (!p.ime.trim()) g.ime = "Upiši ime.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email.trim())) g.email = "Proveri e-mail adresu.";
    if (p.telefon && !/^[+\d][\d\s/-]{5,}$/.test(p.telefon.trim())) g.telefon = "Proveri broj telefona.";
  }
  return g;
}

function sazetak(p: Podaci): [string, string, number][] {
  const red: [string, string, number][] = [["Povod", povodi.find((x) => x.kljuc === p.povod)?.naziv ?? "", 0]];
  if (p.lokal) red.push(["Lokal", p.lokal, 1]);
  if (p.datum) red.push(["Datum", p.datum.split("-").reverse().join("."), 1]);
  if (p.brojLjudi) red.push(["Broj ljudi", p.brojLjudi, 1]);
  if (p.izvodjac) red.push(["Izvođač", p.izvodjac, 1]);
  if (p.link) red.push(["Link", p.link, 1]);
  if (p.medij) red.push(["Medij", p.medij, 1]);
  if (p.poruka) red.push(["Poruka", p.poruka, 2]);
  red.push(["Ime", p.ime, 3], ["E-mail", p.email, 3]);
  if (p.telefon) red.push(["Telefon", p.telefon, 3]);
  return red;
}

export default function KontaktForma() {
  const [korak, setKorak] = useState(0);
  const [p, setP] = useState<Podaci>(prazno);
  const [g, setG] = useState<Record<string, string>>({});
  const [stanje, setStanje] = useState<"unos" | "salje" | "poslato" | "greska">("unos");
  const naslov = useRef<HTMLHeadingElement>(null);
  const prviPut = useRef(true);

  // na promenu koraka fokus ide na naslov koraka (čitači ekrana + tastatura)
  useEffect(() => {
    if (prviPut.current) {
      prviPut.current = false;
      return;
    }
    naslov.current?.focus({ preventScroll: true });
    naslov.current?.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [korak, stanje]);

  const set = (k: keyof Podaci) => (v: string) => {
    setP((s) => ({ ...s, [k]: v }));
    if (g[k]) setG((s) => ({ ...s, [k]: "" }));
  };

  const dalje = () => {
    const e = greske(korak, p);
    setG(e);
    if (Object.values(e).some(Boolean)) return;
    setKorak((k) => Math.min(k + 1, koraci.length - 1));
  };

  const tekstPoruke = () =>
    sazetak(p)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");

  const posalji = async () => {
    if (p.website) return; // bot
    if (!site.formaUrl) {
      window.location.href = `sms:${site.telefon.href.replace("tel:", "")}?body=${encodeURIComponent("20/44 upit\n" + tekstPoruke())}`;
      return;
    }
    setStanje("salje");
    try {
      await fetch(site.formaUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...p, povod: povodi.find((x) => x.kljuc === p.povod)?.naziv, izvor: "20-44 sajt /kontakt" }),
      });
      setStanje("poslato");
    } catch {
      setStanje("greska");
    }
  };

  const ispocetka = () => {
    setP(prazno);
    setG({});
    setKorak(0);
    setStanje("unos");
  };

  const rezervacija = p.povod === "rezervacija" || p.povod === "proslava";

  if (stanje === "poslato") {
    return (
      <section className="scroll-mt-28">
        <div className="gal-in tex-noise bg-accent px-5 py-10 text-ink md:px-[30px] md:py-14">
          <h2 ref={naslov} tabIndex={-1} className="font-black uppercase leading-[0.95] tracking-tight outline-none" style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}>
            Poruka je stigla.
          </h2>
          <p className="mt-4 max-w-md font-bold">Javljamo se na {p.email}. Do tada, muzika ide dalje.</p>
          <button type="button" onClick={ispocetka} className={`${btn} mt-8 border-ink hover:bg-ink hover:text-accent`}>
            Nova poruka
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="scroll-mt-28" aria-label="Kontakt forma">
      {/* Napredak */}
      <ol className="grid grid-cols-5 gap-1.5" aria-label="Koraci">
        {koraci.map((k, i) => (
          <li key={k} aria-current={i === korak ? "step" : undefined}>
            <span className={`block h-[3px] transition-colors duration-500 ${i <= korak ? "bg-accent" : "bg-line"}`} />
            <span
              className={`mt-2 block font-mono text-[10px] uppercase tracking-widest transition-colors ${
                i === korak ? "text-accent" : i < korak ? "text-bone" : "text-smoke"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
              <span className="max-sm:sr-only"> · {k}</span>
            </span>
          </li>
        ))}
      </ol>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (korak === koraci.length - 1) posalji();
          else dalje();
        }}
        className="mt-10"
      >
        {/* zamka za botove */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={p.website}
          onChange={(e) => set("website")(e.target.value)}
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
          aria-hidden="true"
        />

        <div key={korak} className="gal-in">
          <h2
            ref={naslov}
            tabIndex={-1}
            className="text-tex font-black uppercase leading-[0.95] tracking-tight outline-none"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.6rem)" }}
          >
            {["Zašto pišeš?", "Malo detalja", "Tvoja poruka", "Kako da ti se javimo?", "Proveri pa pošalji"][korak]}
          </h2>

          {/* 01 Povod */}
          {korak === 0 && (
            <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {povodi.map((x) => {
                const on = p.povod === x.kljuc;
                return (
                  <button
                    key={x.kljuc}
                    type="button"
                    onClick={() => {
                      setP((s) => ({ ...s, povod: x.kljuc }));
                      setKorak(1);
                    }}
                    aria-pressed={on}
                    className={`tex-noise group relative flex aspect-[2/1] flex-col items-end lg:aspect-[5/2] justify-end p-4 text-right text-ink transition-colors duration-300 md:p-5 ${
                      on ? "bg-bone" : "bg-accent hover:bg-bone focus-visible:bg-bone"
                    } ${x.kljuc === "drugo" ? "sm:col-span-2 sm:aspect-[4/1] lg:aspect-[5/1]" : ""}`}
                  >
                    <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-widest text-ink/60 md:left-5 md:top-5">
                      {String(povodi.indexOf(x) + 1).padStart(2, "0")}
                    </span>
                    <span className="font-black uppercase leading-none tracking-tight" style={{ fontSize: "clamp(1.15rem, 1.8vw, 1.6rem)" }}>
                      {x.naziv}
                    </span>
                    <span className="mt-1.5 max-w-[24ch] text-[0.8rem] font-bold leading-snug">{x.opis}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* 02 Detalji */}
          {korak === 1 && (
            <div className="mt-8 space-y-7">
              {p.povod === "booking" && (
                <>
                  <Polje id="izvodjac" label="Izvođač ili projekat" greska={g.izvodjac}>
                    <input id="izvodjac" className={polje} value={p.izvodjac} onChange={(e) => set("izvodjac")(e.target.value)} placeholder="Ime, kolektiv, label" />
                  </Polje>
                  <Polje id="link" label="Link (SoundCloud, RA, Instagram)" opciono>
                    <input id="link" type="url" inputMode="url" className={polje} value={p.link} onChange={(e) => set("link")(e.target.value)} placeholder="https://" />
                  </Polje>
                </>
              )}
              {p.povod === "press" && (
                <Polje id="medij" label="Medij" greska={g.medij}>
                  <input id="medij" className={polje} value={p.medij} onChange={(e) => set("medij")(e.target.value)} placeholder="Portal, radio, TV, magazin" />
                </Polje>
              )}

              <fieldset>
                <legend className={oznaka}>
                  Lokal {!rezervacija && <span className="normal-case tracking-normal text-smoke/70">(nije obavezno)</span>}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {sviLokali.map((l) => {
                    const on = p.lokal === l;
                    return (
                      <button
                        key={l}
                        type="button"
                        aria-pressed={on}
                        onClick={() => set("lokal")(l)}
                        className={`border-2 px-3 py-2 text-[0.8rem] font-bold uppercase leading-none transition-colors duration-300 ${
                          on ? "tex-noise border-accent bg-accent text-ink" : "border-bone/40 hover:border-bone"
                        }`}
                      >
                        {l}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {(rezervacija || p.povod === "press") && (
                <div className="grid gap-7 sm:grid-cols-2">
                  <Polje id="datum" label={p.povod === "press" ? "Rok ili datum" : "Datum"} greska={g.datum} opciono={p.povod === "press"}>
                    {/* iOS Safari: polje za datum ima svoju minimalnu širinu i izlazi iz okvira (Pavle 09.12.2026) →
                        bez nativnog izgleda, min-w-0, datum levo kao u ostalim poljima */}
                    <input
                      id="datum"
                      type="date"
                      min={danas()}
                      className={`${polje} block min-w-0 appearance-none text-left [&::-webkit-date-and-time-value]:text-left [&::-webkit-date-and-time-value]:leading-[46px]`}
                      value={p.datum}
                      onChange={(e) => set("datum")(e.target.value)}
                    />
                  </Polje>
                  {rezervacija && (
                    <Polje id="brojLjudi" label="Broj ljudi" greska={g.brojLjudi}>
                      {/* tekstualno polje sa brojevnom tastaturom: ne gubi unos kao type=number */}
                      <input
                        id="brojLjudi"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        className={polje}
                        value={p.brojLjudi}
                        onChange={(e) => set("brojLjudi")(e.target.value.replace(/\D/g, "").slice(0, 4))}
                        placeholder="npr. 6"
                      />
                    </Polje>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 03 Poruka */}
          {korak === 2 && (
            <div className="mt-8">
              <Polje id="poruka" label="Poruka" opciono>
                <textarea
                  id="poruka"
                  rows={7}
                  className={`${polje} h-auto resize-y py-4 leading-relaxed`}
                  value={p.poruka}
                  onChange={(e) => set("poruka")(e.target.value)}
                  placeholder={
                    p.povod === "booking"
                      ? "Ko ste, šta svirate, kakvo veče zamišljate…"
                      : p.povod === "proslava"
                        ? "Kakvo okupljanje, koliko dugo, šta vam treba…"
                        : "Piši slobodno."
                  }
                />
              </Polje>
            </div>
          )}

          {/* 04 Kontakt */}
          {korak === 3 && (
            <div className="mt-8 grid gap-7 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Polje id="ime" label="Ime i prezime" greska={g.ime}>
                  <input id="ime" autoComplete="name" className={polje} value={p.ime} onChange={(e) => set("ime")(e.target.value)} />
                </Polje>
              </div>
              <Polje id="email" label="E-mail" greska={g.email}>
                <input id="email" type="email" inputMode="email" autoComplete="email" className={polje} value={p.email} onChange={(e) => set("email")(e.target.value)} />
              </Polje>
              <Polje id="telefon" label="Telefon" greska={g.telefon} opciono>
                <input id="telefon" type="tel" inputMode="tel" autoComplete="tel" className={polje} value={p.telefon} onChange={(e) => set("telefon")(e.target.value)} placeholder="+381" />
              </Polje>
            </div>
          )}

          {/* 05 Pregled */}
          {korak === 4 && (
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {sazetak(p).map(([k, v, s]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr_auto] items-baseline gap-3 py-3.5 max-sm:grid-cols-[1fr_auto]">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-smoke">{k}</dt>
                  <dd className="whitespace-pre-line break-words font-medium max-sm:col-span-2 max-sm:row-start-2">{v}</dd>
                  <button
                    type="button"
                    onClick={() => setKorak(s)}
                    className="font-mono text-[10px] uppercase tracking-widest text-accent underline decoration-dotted underline-offset-4 hover:text-bone max-sm:col-start-2 max-sm:row-start-1"
                  >
                    Izmeni
                  </button>
                </div>
              ))}
            </dl>
          )}
        </div>

        {stanje === "greska" && (
          <p role="alert" className="mt-6 font-bold text-accent">
            Poruka nije otišla. Pokušaj ponovo ili pozovi {site.telefon.prikaz}.
          </p>
        )}

        {/* Navigacija koraka (na prvom koraku kartice same vode dalje) */}
        {korak > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
            <button type="button" onClick={() => setKorak((k) => k - 1)} className={`${btn} border-bone/40 text-bone hover:border-bone`}>
              <span aria-hidden="true">←</span> Nazad
            </button>
            <button
              type="submit"
              disabled={stanje === "salje"}
              className={`${btn} border-accent text-accent hover:bg-accent hover:text-ink disabled:opacity-40`}
            >
              {korak < koraci.length - 1 ? "Dalje" : stanje === "salje" ? "Šaljem…" : site.formaUrl ? "Pošalji" : "Pošalji SMS-om"}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </form>
    </section>
  );
}

function Polje({
  id,
  label,
  greska,
  opciono,
  children,
}: {
  id: string;
  label: string;
  greska?: string;
  opciono?: boolean;
  children: React.ReactElement<{ "aria-invalid"?: boolean; "aria-describedby"?: string }>;
}) {
  return (
    // min-w-0: ćelija grida ne sme da se raširi na minimalnu širinu nativnog polja (iOS datum)
    <div className="min-w-0">
      <label htmlFor={id} className={oznaka}>
        {label} {opciono && <span className="normal-case tracking-normal text-smoke/70">(nije obavezno)</span>}
      </label>
      {cloneElement(children, { "aria-invalid": !!greska, "aria-describedby": greska ? `${id}-greska` : undefined })}
      {greska && (
        <p id={`${id}-greska`} role="alert" className="mt-2 font-mono text-[11px] uppercase tracking-widest text-accent">
          {greska}
        </p>
      )}
    </div>
  );
}
