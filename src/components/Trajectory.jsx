import { Reveal } from "./Reveal";
import { trajectory } from "../data/siteData";

export default function Trajectory() {
  return (
    <section id="trajectory" className="border-b border-[#D8D2C9] bg-[#F2EDE7]">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="section-index">05 / Trajectory</p>
              <p className="mt-6 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63] leading-relaxed max-w-[220px]">
                The steps that shaped how I think, learn, and build.
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <Reveal>
              <div className="pb-8 border-b border-[#CFC8BE]">
                <h2 className="font-sans text-[clamp(2rem,4.8vw,4rem)] leading-[0.98] tracking-[-0.04em] font-medium max-w-[760px]">
                  Learning by building.
                  <br />
                  <span className="serif italic font-normal text-[#6F6A63]">Building by learning.</span>
                </h2>
              </div>
            </Reveal>

            <div>
              {trajectory.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.04}>
                  <article className="grid grid-cols-12 gap-x-4 gap-y-3 py-7 md:py-8 border-b border-[#D5CEC4] group">
                    <div className="col-span-3 md:col-span-2">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#8A847D]">{item.index}</span>
                    </div>
                    <div className="col-span-9 md:col-span-3">
                      <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D94A2B] leading-relaxed">{item.period}</p>
                    </div>
                    <div className="col-span-12 md:col-span-7 md:col-start-6">
                      <h3 className="font-sans text-[22px] md:text-[28px] leading-[1.15] tracking-[-0.02em] font-medium text-[#141414]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.85] text-[#5A5651] max-w-[620px]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
