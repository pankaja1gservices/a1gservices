import { useEffect, useState } from "react";
import { X } from "lucide-react";

const STORAGE_KEY = "owlnest-credit-popup-dismissed";

export function OwlNestPopup() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      dismissed = false;
    }
    if (dismissed) return;

    const timer = window.setTimeout(() => {
      setMounted(true);
      // Let the card mount before animating in.
      window.requestAnimationFrame(() => setVisible(true));
    }, 2500);

    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage unavailable; the popup simply reappears next load.
    }
  };

  if (!mounted) return null;

  return (
    <div
      aria-live="polite"
      className={`fixed bottom-24 left-4 z-50 w-[calc(100vw-2rem)] max-w-xs transition-all duration-700 ease-out md:bottom-6 md:left-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-navy-gradient p-5 pr-10 shadow-lift">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-accent/10 to-transparent" />
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss message"
          className="absolute right-3 top-3 rounded-full p-1 text-navy-foreground/60 transition-colors hover:bg-navy-foreground/10 hover:text-navy-foreground"
        >
          <X className="size-4" />
        </button>

        <p className="relative text-[0.6rem] font-medium uppercase tracking-[0.35em] text-gold">
          Developed by
        </p>
        <a
          href="https://owlnestmedia.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-2 block font-display text-lg font-bold leading-snug tracking-tight text-navy-foreground transition-colors hover:text-gold"
        >
          OwlNest Media Private Limited
        </a>
        <p className="relative mt-2 text-xs leading-relaxed text-navy-foreground/70">
          Website design, development and digital presence crafted by OwlNest Media.
        </p>
        <a
          href="https://owlnestmedia.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold transition-colors hover:bg-gold hover:text-navy"
        >
          owlnestmedia.com
        </a>
      </div>
    </div>
  );
}
