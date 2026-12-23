import { useEffect, useRef, useState } from "react";
import { Lock, Unlock, X, ArrowUpRight } from "lucide-react";

interface ResumePinModalProps {
  open: boolean;
  onClose: () => void;
}

const REQUIRED_PIN = "0205";

export function ResumePinModal({ open, onClose }: ResumePinModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      setTimeout(() => inputRef.current?.focus(), 40);
    } else if (!open && dialog.open) {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }
  }, [open]);

  const handleClose = () => {
    setPin("");
    setError(false);
    setUnlocked(false);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      handleClose();
    }
  };

  const handleChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    setPin(digits);
    setError(false);

    if (digits.length === 4) {
      if (digits === REQUIRED_PIN) {
        setUnlocked(true);
        window.open("/Mohammed_Maaz_Resume.pdf?v=2", "_blank", "noopener,noreferrer");
      } else {
        setError(true);
        setTimeout(() => setPin(""), 420);
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={handleBackdropClick}
      aria-labelledby="resume-pin-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm bg-[#251117] text-[#F5EFE6] border border-[#E2C799]/40 p-0 shadow-2xl notched-card"
    >
      <div className="p-6 sm:p-7 space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#F5EFE6]/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#6B1829] text-[#E2C799]">
              {unlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E2C799]">
                PROTECTED FILE
              </p>
              <h3 id="resume-pin-title" className="font-display text-xl font-bold uppercase tracking-tight">
                Resume Access
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close PIN modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#F5EFE6]/15 text-[#F5EFE6] hover:border-[#E2C799] hover:text-[#E2C799] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {unlocked ? (
          <div className="space-y-4 text-center py-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[#E2C799]">
              PIN VERIFIED &bull; UNLOCKED
            </p>
            <a
              href="/Mohammed_Maaz_Resume.pdf?v=2"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClose}
              className="inline-flex items-center justify-center gap-2 w-full bg-[#6B1829] hover:bg-[#821E32] text-[#F5EFE6] font-display font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg transition-colors"
            >
              <span>Open Resume PDF</span>
              <ArrowUpRight className="w-4 h-4 text-[#E2C799]" />
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs text-[#F5EFE6]/75 font-mono uppercase tracking-wider text-center">
              Enter 4-digit PIN to view resume
            </p>

            {/* 4 Digit Visual Boxes + Hidden Accessible Input */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="relative flex items-center justify-center gap-3 cursor-text"
            >
              <input
                ref={inputRef}
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                value={pin}
                onChange={(e) => handleChange(e.target.value)}
                aria-label="4-digit Resume PIN"
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
              />
              {Array.from({ length: 4 }).map((_, i) => {
                const filled = i < pin.length;
                const active = i === pin.length;
                return (
                  <div
                    key={i}
                    className={`w-12 h-14 rounded-lg border flex items-center justify-center font-mono text-xl transition-colors ${
                      error
                        ? "border-[#ef4444] bg-[#ef4444]/15 text-[#ef4444]"
                        : active
                          ? "border-[#E2C799] bg-[#1A0A0E] text-[#E2C799]"
                          : filled
                            ? "border-[#E2C799]/60 bg-[#6B1829]/45 text-[#F5EFE6]"
                            : "border-[#F5EFE6]/20 bg-[#1A0A0E] text-[#F5EFE6]/40"
                    }`}
                  >
                    {filled ? "•" : ""}
                  </div>
                );
              })}
            </div>

            {error && (
              <p className="text-center font-mono text-[10px] uppercase tracking-widest text-[#fca5a5]">
                Incorrect PIN — try again
              </p>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
