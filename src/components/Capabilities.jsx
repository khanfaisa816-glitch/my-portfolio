import { Reveal } from "./Reveal";
import { capabilities } from "../data/siteData";

export default function Capabilities() {
  return (
    <section id="capabilities" className="border-b border-[#D8D2C9] bg-[#F2EDE7]">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="section-index">03 / Capabilities</p>
              <p className="mt-6 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63] leading-relaxed max-w-[220px]">
                A practical index of technologies I work with and explore.
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b border-[#CFC8BE]">
                <h2 className="font-sans text-[clamp(2rem,4.8vw,4rem)] leading-[0.98] tracking-[-0.04em] font-medium max-w-[760px]">
                  Tools for building
                  <br />
                  <span className="serif italic font-normal text-[#6F6A63]">useful things.</span>
                </h2>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63]">
                  05 Categories
                </p>
              </div>
            </Reveal>

            <div className="mt-0">
              {capabilities.map((group, i) => (
                <Reveal key={group.name} delay={i * 0.04}>
                  <div className="group grid grid-cols-12 gap-x-4 gap-y-4 py-7 md:py-8 border-b border-[#D5CEC4] transition-colors duration-300 hover:bg-[#EBE5DD] -mx-4 px-4 md:-mx-6 md:px-6">
                    <div className="col-span-12 md:col-span-1">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#8A847D]">{group.index}</span>
                    </div>
                    <div className="col-span-12 md:col-span-4">
                      <h3 className="font-sans text-[24px] md:text-[28px] leading-[1.1] tracking-[-0.02em] font-medium text-[#141414]">
                        {group.name}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.7] text-[#6F6A63] max-w-[260px]">{group.note}</p>
                    </div>
                    <div className="col-span-12 md:col-span-7">
                      <div className="flex flex-wrap gap-x-3 gap-y-3 md:justify-start">
                        {group.items.map((item) => {
                          const isLearning = item.includes("(Learning)");
                          const label = item.replace(" (Learning)", "");
                          return (
                            <span
                              key={item}
                              className={`inline-flex items-center gap-2 px-3 py-2 border text-[13px] leading-none transition-colors duration-300 ${
                                isLearning
                                  ? "border-[#D94A2B]/30 text-[#B5472E] bg-[#D94A2B]/[0.04]"
                                  : "border-[#CFC8BE] text-[#2D2B28] bg-transparent group-hover:border-[#B8B1A8]"
                              }`}
                            >
                              {label}
                              {isLearning && <span className="font-mono text-[9px] tracking-[0.12em] uppercase">Learning</span>}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
