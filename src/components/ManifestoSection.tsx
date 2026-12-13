import { TopographyBg } from "./TopographyBg";

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="relative w-full bg-[#4A101D] text-[#F5EFE6] overflow-hidden pt-16 pb-28 sm:pt-24 sm:pb-36"
    >
      <TopographyBg variant="dark" />

      {/* Giant Mixed-Typography Manifesto Statement */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <div className="flex flex-col items-center gap-1.5 mb-8">
          <div className="inline-flex items-center gap-2 text-[#E2C799] font-mono text-[10px] uppercase tracking-[0.24em]">
            <span>&#10022;</span>
            <span>FULL-STACK &amp; AI SYSTEMS</span>
            <span>&#10022;</span>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5EFE6]/50">
            SINCE 2024
          </span>
        </div>

        <h2 className="font-display text-4xl sm:text-6xl md:text-[5.2rem] font-bold uppercase leading-[0.98] tracking-tight text-[#F5EFE6]">
          <span className="font-serif font-normal text-[#E2C799]">REDEFINING</span>{" "}
          SYSTEMS,
          <br />
          SHIPPING FOR{" "}
          <span className="font-serif font-normal text-[#E2C799]">SCALE</span>,
          <br />
          BRINGING IT ALL INTO
          <br />
          PRODUCTION. DEFINING A
          <br />
          <span className="font-serif font-normal text-[#E2C799]">LEGACY</span>{" "}
          IN SOFTWARE
          <br />
          ON AND OFF THE
          <br />
          CLOUD.
        </h2>
      </div>
    </section>
  );
}
