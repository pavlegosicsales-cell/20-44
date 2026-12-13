"use client";

/* Link koji glatko skroluje na #cilj na istoj strani (bez CSS scroll-behavior, koji kvari ScrollTrigger). */
export default function SkrolLink({
  cilj,
  className,
  children,
}: {
  cilj: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={`#${cilj}`}
      className={className}
      onClick={(e) => {
        const el = document.getElementById(cilj);
        if (!el) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
