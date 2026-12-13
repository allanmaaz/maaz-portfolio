import { navigateTo } from "@/lib/navigation";

interface FooterSectionProps {
  onOpenResume: () => void;
}

const FAN_CARDS = [
  { name: "AIGENTRA", tag: "308 TESTS", img: "/cards/aigentra.jpg", rot: "-14deg", y: "translate-y-10", z: "z-0" },
  { name: "SANSEND", tag: "50GB+ S3", img: "/cards/sansend.jpg", rot: "-9deg", y: "translate-y-5", z: "z-10" },
  { name: "SAYN", tag: "ANDROID IME", img: "/cards/sayn.jpg", rot: "-4deg", y: "translate-y-2", z: "z-20" },
  { name: "MAAZ", tag: "PORTRAIT", img: "/portrait.png", rot: "0deg", y: "-translate-y-2", z: "z-30" },
  { name: "SENTINEL", tag: "5-AGENT AI", img: "/cards/sentinel.jpg", rot: "4deg", y: "translate-y-2", z: "z-20" },
  { name: "ZWAPY", tag: "GEMINI AI", img: "/cards/zwapy.jpg", rot: "9deg", y: "translate-y-5", z: "z-10" },
  { name: "GRUB 3D", tag: "THREE.JS", img: "/cards/grub3d.jpg", rot: "14deg", y: "translate-y-10", z: "z-0" },
];

export function FooterSection({ onOpenResume }: FooterSectionProps) {
  return (
    <footer
      id="connect"
      className="relative w-full bg-[#F5EFE6] text-[#240A10] pt-20 overflow-hidden"
    >
      {/* Section Heading */}
      <div className="text-center px-4 mb-10">
        <h2 className="leading-[0.9] uppercase">
          <span className="block font-display text-3xl sm:text-5xl font-bold text-[#240A10]">
            WHAT&apos;S UP
          </span>
          <span className="block font-serif text-3xl sm:text-5xl font-normal text-[#6B1829]">
            ON SOCIALS
          </span>
        </h2>
      </div>

      {/* Large Fanned-Out Card Arc */}
      <div className="max-w-6xl mx-auto px-4 pt-4 pb-16">
        <div className="flex items-center justify-center -space-x-10 sm:-space-x-8 overflow-visible py-8">
          {FAN_CARDS.map((card) => (
            <a
              key={card.name}
              href="/hall-of-fame"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/hall-of-fame");
              }}
              style={{ transform: `rotate(${card.rot})` }}
              className={`group relative w-28 sm:w-44 md:w-52 h-44 sm:h-72 md:h-80 rounded-2xl shadow-2xl overflow-hidden p-3.5 sm:p-5 flex flex-col justify-between bg-[#1A0A0E] text-[#F5EFE6] border border-[#E2C799]/20 transition-transform duration-300 hover:-translate-y-6 hover:z-40 ${card.y} ${card.z}`}
            >
              <img
                src={card.img}
                alt={card.name}
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0E]/90 via-[#1A0A0E]/15 to-[#1A0A0E]/40" />
              <span className="relative z-10 font-mono text-[8px] sm:text-[10px] uppercase tracking-widest text-[#E2C799]">
                {card.tag}
              </span>
              <span className="relative z-10 font-display text-sm sm:text-2xl font-bold uppercase tracking-tight text-[#F5EFE6]">
                {card.name}
              </span>
            </a>
          ))}
        </div>

        <div className="text-center mt-12 space-y-5">
          <h3 className="font-serif text-2xl sm:text-3xl text-[#240A10]">
            Connect with Maaz on socials
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
            <a
              href="https://github.com/allanmaaz"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6B1829] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/allanmaaz/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6B1829] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:allanmaazimdad@gmail.com"
              className="hover:text-[#6B1829] transition-colors"
            >
              Email
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-[#6B1829] transition-colors uppercase cursor-pointer"
            >
              Resume
            </button>
          </div>
        </div>
      </div>

      {/* Rising Maroon Glow + Curved Espresso-Maroon Footer Tab */}
      <div className="relative pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#6B1829]/55 via-[#6B1829]/15 to-transparent"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5">
          <div className="bg-[#1A0A0E] text-[#F5EFE6] rounded-t-3xl px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-x border-[#E2C799]/15">
            <div className="flex flex-col leading-[0.88] text-center sm:text-left">
              <span className="font-serif text-base uppercase">Mohammed</span>
              <span className="font-display text-base font-bold uppercase text-[#E2C799]">
                Maaz
              </span>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-widest text-[#F5EFE6]/55">
              &copy; 2024&ndash;2026 ALLANMAAZ &bull; SINCE 2024
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
