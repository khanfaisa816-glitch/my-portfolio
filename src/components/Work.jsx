import { Reveal } from "./Reveal";
import { work } from "../data/siteData";

export default function Work() {
  const p = work[0];
  return (
    <section id="work" className="border-b border-[#D8D2C9]">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="section-index">04 / Selected Work</p>
              <p className="mt-6 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63] leading-relaxed max-w-[220px]">
                A closer look at a project built with care and purpose.
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <Reveal>
              <div className="flex items-start justify-between gap-6 border-b border-[#D8D2C9] pb-6">
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63]">{p.caseNo}</p>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63]">{p.year}</p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="mt-6 font-sans text-[clamp(3rem,8vw,7rem)] leading-[0.88] tracking-[-0.05em] font-medium text-[#141414]">
                {p.name}<span className="text-[#D94A2B]">.</span>
              </h2>
              <p className="mt-6 max-w-[760px] text-[20px] md:text-[26px] leading-[1.45] tracking-[-0.01em] text-[#2E2C29]">
                {p.thesis}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 border-y border-[#D8D2C9] py-6">
                <div>
                  <p className="meta-label">Type</p>
                  <p className="mt-2 text-[14px] text-[#141414]">{p.type}</p>
                </div>
                <div>
                  <p className="meta-label">Role</p>
                  <p className="mt-2 text-[14px] text-[#141414]">Design & Development</p>
                </div>
                <div>
                  <p className="meta-label">Stack</p>
                  <p className="mt-2 text-[14px] text-[#141414] leading-[1.7]">{p.stack.join(", ")}</p>
                </div>
                <div>
                  <p className="meta-label">Links</p>
                  <div className="mt-2 flex flex-col gap-2 text-[14px]">
                    <a href={p.live} target="_blank" rel="noreferrer noopener" className="link-arrow text-[#141414]">
                      <span>Live Site</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a href={p.github} target="_blank" rel="noreferrer noopener" className="link-arrow text-[#141414]">
                      <span>Source Code</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="mt-10">
              <figure data-cursor="view" className="border border-[#D8D2C9] bg-[#EAE5DE] overflow-hidden rounded-[10px]">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt="FindBack application interface preview"
                    className="w-full h-full object-cover object-top editorial-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 px-4 py-3 border-t border-[#D8D2C9] bg-[#F5F1EC]">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63]">Fig. 03 — FindBack interface</span>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63]">Web Application</span>
                </figcaption>
              </figure>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-10">
              <Reveal className="md:col-span-7" delay={0.05}>
                <p className="meta-label mb-4">Overview</p>
                <p className="text-[17px] md:text-[18px] leading-[1.9] text-[#3F3B36]">
                  {p.description}
                </p>
              </Reveal>
              <Reveal className="md:col-span-5" delay={0.1}>
                <div className="space-y-8 md:pl-6 md:border-l md:border-[#D8D2C9]">
                  <div>
                    <p className="meta-label mb-3">The Problem</p>
                    <p className="text-[15px] leading-[1.8] text-[#4A4641]">{p.problem}</p>
                  </div>
                  <div>
                    <p className="meta-label mb-3">What I Built</p>
                    <p className="text-[15px] leading-[1.8] text-[#4A4641]">{p.built}</p>
                  </div>
                  <div>
                    <p className="meta-label mb-3">Intent</p>
                    <p className="text-[15px] leading-[1.8] text-[#4A4641]">{p.outcome}</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="mt-12 pt-6 border-t border-[#D8D2C9] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63]">
                  Archive in progress — more work to come.
                </p>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor="magnetic"
                  data-cursor-color="#D94A2B"
                  className="group inline-flex items-center gap-3 self-start sm:self-auto px-5 py-3 border border-[#CFC8BE] bg-[#F5F1EC] text-[#141414] font-mono text-[11px] tracking-[0.14em] uppercase transition-all duration-300 hover:border-[#D94A2B] hover:text-[#D94A2B] hover:bg-[#FBF4F1]"
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2F8F62] group-hover:bg-[#D94A2B] transition-colors" aria-hidden="true" />
                  <span>Visit FindBack</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"><path d="M7 17 17 7M7 7h10v10"/></svg>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}


