import { motion, useReducedMotion } from "framer-motion";
import { site } from "../data/siteData";
import { scrollToHash } from "../utils/scroll";
import SocialIcon from "./SocialIcon";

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
            <motion.div {...v(0.5)} className="col-span-10 col-start-2 sm:col-span-8 sm:col-start-3 md:col-span-5 md:col-start-auto lg:col-span-4 lg:pt-1">
              <motion.div
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E7E1D9] border border-[#D8D2C9] rounded-[10px] shadow-[0_18px_50px_rgba(20,20,20,0.08)]">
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
              </motion.div>
              <p className="mt-3 font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63] text-center md:text-left">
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
                <SocialIcon kind="github" href={site.socials.github} />
                <SocialIcon kind="linkedin" href={site.socials.linkedin} />
              </div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63]">
                <span className="inline-flex items-center gap-2">
                  <motion.span aria-hidden="true" className="inline-block w-1.5 h-1.5 rounded-full bg-[#D94A2B]" animate={reduce ? undefined : { opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }} transition={reduce ? undefined : { duration: 1.8, repeat: Infinity }} />
                  Scroll to explore
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



