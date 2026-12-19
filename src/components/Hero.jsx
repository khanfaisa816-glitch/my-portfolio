import { motion, useReducedMotion } from "framer-motion";
import { site } from "../data/siteData";
import { scrollToHash } from "../utils/scroll";

const ease = [0.22, 1, 0.36, 1];

function go(e, href) {
  e.preventDefault();
  scrollToHash(href, 84);
  history.pushState(null, "", href);
}

export default function Hero() {
  const reduce = useReducedMotion();
  const v = (d = 0) => reduce ? {} : { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, ease, delay: d } };

  return (
    <section id="home" className="pt-[84px] md:pt-[92px] border-b border-[#D8D2C9] overflow-hidden">
      <div className="wrap">
        {/* top meta row */}
        <motion.div {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.8, delay: 0.1 } })}
          className="grid grid-cols-12 gap-4 py-4 md:py-5 border-b border-[#D8D2C9] items-end">
          <p className="col-span-6 md:col-span-3 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63]">
            01 / Opening
          </p>
          <p className="col-span-6 md:col-span-3 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63] md:text-right">
            Peshawar, Pakistan
          </p>
          <p className="hidden md:block md:col-span-3 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63] md:text-right">
            Portfolio / 2026
          </p>
          <p className="hidden md:block md:col-span-3 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63] md:text-right">
            34.0151° N, 71.5249° E
          </p>
        </motion.div>

        {/* main headline */}
        <div className="relative pt-8 md:pt-10 lg:pt-10 pb-8 md:pb-10">
          <div className="grid grid-cols-12 gap-x-6 gap-y-8 items-start lg:items-start">
            <div className="col-span-12 lg:col-span-8 lg:pt-2">
              <motion.p {...v(0.15)} className="font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-[#6F6A63] mb-5 md:mb-6 flex items-center gap-4">
                <span className="inline-block w-8 h-px bg-[#D94A2B]" />
                {site.role}
              </motion.p>

              <div className="overflow-visible">
                <motion.h1 {...v(0.2)} className="display-title text-[clamp(2.6rem,7.6vw,7.8rem)]">
                  <span className="block">ENGINEERING</span>
                </motion.h1>
                <motion.h1 {...v(0.32)} className="display-title text-[clamp(2.6rem,7.6vw,7.8rem)] mt-[0.02em]">
                  <span className="block">
                    <span className="serif-i text-[#D94A2B]">The</span>{" "}
                    <span>Future,</span>
                  </span>
                </motion.h1>
                <motion.h1 {...v(0.44)} className="display-title text-[clamp(2.6rem,7.6vw,7.8rem)] mt-[0.02em]">
                  <span className="block">ONE IDEA</span>
                </motion.h1>
                <motion.h1 {...v(0.56)} className="display-title text-[clamp(2.6rem,7.6vw,7.8rem)] mt-[0.02em]">
                  <span className="block">AT A TIME<span className="text-[#D94A2B]">.</span></span>
                </motion.h1>
              </div>
            </div>

            {/* portrait / right column */}
            <motion.div {...v(0.5)} className="col-span-10 sm:col-span-6 md:col-span-5 lg:col-span-4 lg:pt-1">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E7E1D9] border border-[#D8D2C9] rounded-[10px]">
                <img
                  src="/images/profile.jpg"
                  alt="Portrait of Shah Faisal Khan"
                  className="absolute inset-0 h-full w-full object-cover object-[center_18%] editorial-img"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-between items-end">
                  <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#F5F1EC]/90 bg-[#141414]/55 px-2 py-1 rounded-[3px]">SFK / 2026</span>
                </div>
              </div>
              <p className="mt-3 font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63]">
                Fig. 01 — Shah Faisal Khan
              </p>
            </motion.div>
          </div>
        </div>

        {/* bottom intro row */}
        <motion.div {...v(0.7)} className="grid grid-cols-12 gap-x-6 gap-y-8 py-7 md:py-8 border-t border-[#D8D2C9] items-start">
          <div className="col-span-12 md:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63] leading-relaxed">
              Full-Stack Development<br />
              Artificial Intelligence<br />
              Meaningful Software
            </p>
          </div>

          <div className="col-span-12 md:col-span-5 md:col-start-5">
            <p className="text-[16px] md:text-[18px] leading-[1.75] text-[#3F3B36] max-w-[540px]">
              I’m a software engineering student focused on building intelligent, useful digital products — where clean engineering meets thoughtful design.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href="#work" onClick={(e) => go(e, "#work")} className="btn-ink">
                <span>View Selected Work</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </a>
              <a href="#contact" onClick={(e) => go(e, "#contact")} className="btn-line">
                <span>Start a Conversation</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>
              </a>
            </div>
          </div>

          <div className="col-span-12 md:col-span-3 md:col-start-10 md:text-right flex md:justify-end items-end">
            <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-5">
              <div className="flex items-center gap-3">
                <a href={site.socials.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="inline-flex items-center justify-center w-11 h-11 border border-[#CFC8BE] text-[#141414] hover:bg-[#141414] hover:text-[#F5F1EC] hover:border-[#141414] transition-colors duration-300 rounded-[4px]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                </a>
                <a href={site.socials.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className="inline-flex items-center justify-center w-11 h-11 border border-[#CFC8BE] text-[#141414] hover:bg-[#141414] hover:text-[#F5F1EC] hover:border-[#141414] transition-colors duration-300 rounded-[4px]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
              </div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63]">
                Scroll to explore
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
