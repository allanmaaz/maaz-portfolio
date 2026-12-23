import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Lock, X, ArrowUpRight } from "lucide-react";
import { MonogramLogo } from "./SignatureSvg";
import { navigateTo } from "@/lib/navigation";

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: "01 // HOME", href: "/" },
  { label: "02 // MANIFESTO", href: "/manifesto" },
  { label: "03 // JOURNEY", href: "/journey" },
  { label: "04 // DISCIPLINES", href: "/disciplines" },
  { label: "05 // HALL OF FAME", href: "/hall-of-fame" },
  { label: "06 // STACK & TOOLS", href: "/stack" },
  { label: "07 // CONNECT", href: "/connect" },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDarkHeader, setIsDarkHeader] = useState(false);
  const [centerHidden, setCenterHidden] = useState(false);

  const { scrollY } = useScroll();
  const centerColor = useTransform(scrollY, [0, 140], ["#6B1829", "#4A101D"]);
  const centerOpacity = useTransform(scrollY, [0, 160, 300], [1, 1, 0]);
  const centerY = useTransform(scrollY, [0, 300], [0, -14]);
  const centerScale = useTransform(scrollY, [0, 140, 300], [1, 1.08, 0.82]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setCenterHidden(y > 290);
      const collage = document.getElementById("collage");
      const hof = document.getElementById("hall-of-fame");
      const stack = document.getElementById("stack");

      const inDarkManifesto =
        collage &&
        y >= 120 &&
        y < collage.offsetTop + collage.offsetHeight * 0.42;

      const inDarkHof =
        hof &&
        stack &&
        y >= hof.offsetTop - 80 &&
        y < stack.offsetTop - 80;

      setIsDarkHeader(Boolean(inDarkManifesto || inDarkHof));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 py-4 pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          {/* Desktop Left Wordmark / Mobile Left Resume CTA */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("/");
            }}
            className={`hidden sm:flex pointer-events-auto group flex-col leading-[0.88] transition-colors duration-300 ${
              isDarkHeader ? "text-[#F5EFE6]" : "text-[#240A10]"
            }`}
          >
            <span className="font-serif text-[19px] tracking-[0.04em] uppercase">
              Mohammed
            </span>
            <span className="font-display text-[19px] font-bold tracking-[0.02em] uppercase">
              Maaz
            </span>
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="sm:hidden pointer-events-auto inline-flex items-center gap-2 bg-[#6B1829] hover:bg-[#53111F] text-[#F5EFE6] font-display font-bold text-xs tracking-[0.08em] uppercase px-3.5 py-2.5 rounded-lg transition-transform active:scale-95 shadow-sm cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-[#E2C799]" />
            <span>Resume</span>
          </button>

          <motion.a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("/");
            }}
            aria-label="Mohammed Maaz Home"
            style={{
              color: centerColor,
              opacity: centerOpacity,
              y: centerY,
              scale: centerScale,
            }}
            className={`hidden sm:flex items-center justify-center ${
              centerHidden ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            <MonogramLogo className="w-7 h-7" color="currentColor" accentColor="#240A10" />
          </motion.a>

          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-2 bg-[#6B1829] hover:bg-[#53111F] text-[#F5EFE6] font-display font-bold text-xs tracking-[0.08em] uppercase px-4 py-2.5 rounded-lg transition-transform active:scale-95 shadow-sm cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-[#E2C799]" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 bg-[#EBE1D3] hover:bg-[#E2D4C0] text-[#240A10] border border-[#6B1829]/20 rounded-lg transition-colors shadow-sm cursor-pointer"
            >
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
                <line x1="0" y1="2.5" x2="18" y2="2.5" stroke="#240A10" strokeWidth="1.8" />
                <line x1="6" y1="9.5" x2="18" y2="9.5" stroke="#6B1829" strokeWidth="1.8" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-[#1A0A0E] text-[#F5EFE6] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
        >
          <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between">
            <div className="flex flex-col leading-[0.88]">
              <span className="font-serif text-xl uppercase text-[#F5EFE6]">Mohammed</span>
              <span className="font-display text-xl font-bold uppercase text-[#E2C799]">Maaz</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#6B1829] text-[#F5EFE6] hover:bg-[#821E32] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <nav className="max-w-[1440px] w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 my-auto py-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  navigateTo(item.href);
                }}
                className="group flex items-baseline justify-between border-b border-[#F5EFE6]/10 pb-3 hover:border-[#E2C799] transition-colors"
              >
                <span className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight group-hover:text-[#E2C799] transition-colors">
                  {item.label.split("//")[1]}
                </span>
                <span className="font-mono text-xs text-[#F5EFE6]/45 group-hover:text-[#E2C799]">
                  {item.label.split("//")[0]}
                </span>
              </a>
            ))}
          </nav>

          <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#F5EFE6]/10 pt-5 text-xs font-mono uppercase tracking-wider text-[#F5EFE6]/60">
            <span>allanmaazimdad@gmail.com</span>
            <div className="flex items-center gap-5">
              <a
                href="https://github.com/allanmaaz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#E2C799]"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/allanmaaz/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#E2C799]"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
