import { navigateTo } from "@/lib/navigation";

interface FooterSectionProps {
  onOpenResume: () => void;
}

const FAN_CARDS = [
  { name: "AIGENTRA", tag: "308 TESTS", img: "/cards/aigentra.jpg", rot: "-12deg", y: "translate-y-6" },
  { name: "SANSEND", tag: "50GB+ S3", img: "/cards/sansend.jpg", rot: "-7deg", y: "translate-y-2" },
  { name: "SAYN", tag: "ANDROID IME", img: "/cards/sayn.jpg", rot: "-3deg", y: "translate-y-0" },
  { name: "MAAZ", tag: "PORTRAIT", img: "/portrait.png", rot: "0deg", y: "-translate-y-2" },
  { name: "SENTINEL", tag: "5-AGENT AI", img: "/cards/sentinel.jpg", rot: "4deg", y: "translate-y-0" },
  { name: "ZWAPY", tag: "GEMINI AI", img: "/cards/zwapy.jpg", rot: "8deg", y: "translate-y-3" },
  { name: "GRUB 3D", tag: "THREE.JS", img: "/cards/grub3d.jpg", rot: "12deg", y: "translate-y-6" },
];

export function FooterSection({ onOpenResume }: FooterSectionProps) {
  return (
    <footer
      id="connect"
      className="relative w-full bg-[#F5EFE6] text-[#240A10] pt-16 overflow-hidden"
    >
      {/* Fanned-Out Card Arc */}
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-16">
        <div className="flex items-center justify-center -space-x-6 sm:-space-x-4 overflow-visible py-6">
          {FAN_CARDS.map((card) => (
            <a
              key={card.name}
              href="/hall-of-fame"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/hall-of-fame");
              }}
              style={{ transform: `rotate(${card.rot})` }}
              className={`group relative w-24 sm:w-36 h-36 sm:h-52 rounded-xl shadow-xl overflow-hidden p-3 sm:p-4 flex flex-col justify-between bg-[#1A0A0E] text-[#F5EFE6] border border-[#E2C799]/20 transition-transform duration-300 hover:-translate-y-4 hover:z-20 ${card.y}`}
            >
              <img
                src={card.img}
                alt={card.name}
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0E]/90 via-[#1A0A0E]/20 to-[#1A0A0E]/45" />
              <span className="relative z-10 font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-[#E2C799]">
                {card.tag}
              </span>
              <span className="relative z-10 font-display text-sm sm:text-xl font-bold uppercase tracking-tight text-[#F5EFE6]">
                {card.name}
              </span>
            </a>
          ))}
        </div>

        <div className="text-center mt-10 space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#240A10]">
            Connect with Maaz on socials
          </h2>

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
