import { Reveal } from "./Reveal";
import { site } from "../data/siteData";

export default function Proof() {
  const username = site.socials.github.split("/").filter(Boolean).pop();
  return (
    <section id="proof" className="border-b border-[#D8D2C9] bg-[#141414] text-[#F5F1EC]">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#8A857E] flex items-center gap-4">
                <span className="w-7 h-px bg-[#D94A2B] inline-block" />
                07 / Public Record
              </p>
              <p className="mt-6 font-mono text-[10px] tracking-[0.16em] uppercase text-[#8A857E] leading-relaxed max-w-[220px]">
                Real code, real progress — no inflated stats.
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <Reveal>
              <h2 className="font-sans text-[clamp(2rem,4.8vw,4rem)] leading-[0.98] tracking-[-0.04em] font-medium max-w-[760px]">
                Code is the
                <br />
                <span className="serif italic font-normal text-[#CFC9C1]">real archive.</span>
              </h2>
              <p className="mt-6 text-[16px] md:text-[18px] leading-[1.85] text-[#A8A29A] max-w-[620px]">
                I use GitHub to learn, experiment, and share what I build. The work is public — the progress is honest.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-10">
              <div className="border border-[#3A3A3A] bg-[#1A1A1A] p-5 md:p-6 overflow-x-auto rounded-[10px]">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#8A857E]">Contribution Graph</p>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#8A857E]">@{username}</p>
                </div>
                <img
                  src={`https://ghchart.rshah.org/D94A2B/${username}`}
                  alt={`GitHub contribution graph for ${site.name}`}
                  className="w-full min-w-[640px] h-auto"
                  loading="lazy"
                  style={{ filter: "invert(1) hue-rotate(180deg) saturate(0.55) brightness(0.92) contrast(1.05)" }}
                />
              </div>
              <p className="mt-3 font-mono text-[10px] tracking-[0.14em] uppercase text-[#7A7570]">
                Live data from GitHub profile — no fabricated metrics.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-[#3A3A3A]">
              <a href={site.socials.github} target="_blank" rel="noreferrer noopener" className="group py-6 md:pr-8 md:border-r border-b md:border-b-0 border-[#3A3A3A]">
                <p className="meta-label !text-[#7A7570]">GitHub Profile</p>
                <p className="mt-3 font-sans text-[24px] md:text-[30px] tracking-[-0.02em] text-[#F5F1EC] group-hover:text-[#D94A2B] transition-colors duration-300">
                  @{username} <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </p>
              </a>
              <a href="https://github.com/khanfaisa816-glitch/find_back" target="_blank" rel="noreferrer noopener" className="group py-6 md:pl-8">
                <p className="meta-label !text-[#7A7570]">Featured Repository</p>
                <p className="mt-3 font-sans text-[24px] md:text-[30px] tracking-[-0.02em] text-[#F5F1EC] group-hover:text-[#D94A2B] transition-colors duration-300">
                  find_back <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </p>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

