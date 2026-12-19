import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site, navLinks } from "../data/siteData";
import { useScrollY } from "../hooks/useMedia";
import { smoothScrollTo } from "../utils/scroll";

export default function Masthead() {
  const y = useScrollY();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const compact = y > 40;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 84;
    window.setTimeout(() => smoothScrollTo(Math.max(top, 0), reduce), open ? 120 : 0);
    history.pushState(null, "", href);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${compact ? "bg-[#F5F1EC]/96 backdrop-blur-sm" : "bg-[#F5F1EC]/86"}`}>
        <div className="wrap">
          <div className={`grid grid-cols-12 items-center gap-4 border-b border-[#D8D2C9] transition-all duration-500 ${compact ? "py-4" : "py-5 md:py-6"}`}>
            <a href="#home" onClick={(e) => go(e, "#home")} className="col-span-6 md:col-span-4 flex items-baseline gap-3 group">
              <span className="font-sans text-[13px] md:text-[14px] font-semibold tracking-[0.01em] text-[#141414]">
                Shah Faisal Khan
              </span>
              <span className="hidden lg:inline font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63]">
                Portfolio
              </span>
            </a>

            <p className="hidden md:block md:col-span-5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63]">
              Software Engineering / Full-Stack / AI
            </p>

            <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-5 md:gap-7">
              <span className="hidden sm:inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5a9a72] opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5a9a72]" />
                </span>
                Available
              </span>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase text-[#141414] min-h-[44px]"
              >
                <span>Menu</span>
                <span className="flex flex-col gap-[5px] w-6" aria-hidden="true">
                  <span className="block h-px bg-[#141414] transition-transform duration-300 group-hover:translate-x-1" />
                  <span className="block h-px bg-[#141414]" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[80] bg-[#141414] text-[#F5F1EC] overflow-y-auto overscroll-contain"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="wrap min-h-full flex flex-col">
              <div className="flex items-center justify-between py-5 md:py-6 border-b border-[#3A3A3A] sticky top-0 bg-[#141414] z-10">
                <span className="font-sans text-[14px] font-semibold tracking-[0.01em]">Shah Faisal Khan</span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase min-h-[44px] hover:text-[#D94A2B] transition-colors"
                >
                  <span>Close</span>
                  <span aria-hidden="true" className="text-lg leading-none">×</span>
                </button>
              </div>

              <div className="flex-1 flex flex-col justify-center py-10 md:py-14">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#8A857E] mb-8 md:mb-10">Index</p>
                <nav className="space-y-0">
                  {navLinks.map((l, i) => (
                    <motion.a
                      key={l.href}
                      href={l.href}
                      onClick={(e) => go(e, l.href)}
                      initial={reduce ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="group flex items-baseline gap-5 md:gap-8 py-4 md:py-5 border-b border-[#2E2E2E] hover:border-[#6A6A6A] transition-colors"
                    >
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#8A857E] w-8">{l.index}</span>
                      <span className="font-sans text-[clamp(2rem,6vw,4.6rem)] font-medium leading-[0.95] tracking-[-0.03em] group-hover:text-[#D94A2B] transition-colors duration-300">
                        {l.label}
                      </span>
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="py-6 border-t border-[#3A3A3A] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#8A857E]">
                  <a href={site.socials.github} target="_blank" rel="noreferrer noopener" className="hover:text-[#F5F1EC] transition-colors">GitHub</a>
                  <a href={site.socials.linkedin} target="_blank" rel="noreferrer noopener" className="hover:text-[#F5F1EC] transition-colors">LinkedIn</a>
                  <a href={`mailto:${site.email}`} className="hover:text-[#F5F1EC] transition-colors">Email</a>
                </div>
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8A857E]">{site.location}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
