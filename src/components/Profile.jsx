import { Reveal, Line } from "./Reveal";
import { profile } from "../data/siteData";

export default function Profile() {
  return (
    <section id="profile" className="border-b border-[#D8D2C9]">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="section-index">02 / Profile</p>
              <p className="mt-6 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63] leading-relaxed max-w-[220px]">
                A short introduction to the person behind the work.
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63] mb-5">The Statement</p>
              <h2 className="font-sans text-[clamp(2rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.04em] font-medium max-w-[980px]">
                Curious mind.
                <br />
                <span className="serif italic text-[#D94A2B] font-normal">Engineering mindset.</span>
                <br />
                Continuous growth.
              </h2>
            </Reveal>

            <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-10">
              <Reveal className="md:col-span-5" delay={0.05}>
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E7E1D9] border border-[#D8D2C9] rounded-[10px]">
                  <img
                    src="/images/profile.jpg"
                    alt="Shah Faisal Khan portrait"
                    className="absolute inset-0 h-full w-full object-cover object-[center_20%] editorial-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63]">Fig. 02 — Portrait</span>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63]">Peshawar, PK</span>
                </div>
              </Reveal>

              <div className="md:col-span-7 md:pt-2">
                <Reveal delay={0.1}>
                  <p className="text-[20px] md:text-[24px] leading-[1.7] text-[#1E1D1B] font-normal max-w-[620px]">
                    {profile.lead}
                  </p>
                </Reveal>
                <div className="mt-8 space-y-5">
                  {profile.paragraphs.map((p, i) => (
                    <Reveal key={i} delay={0.12 + i * 0.05}>
                      <p className="text-[16px] leading-[1.9] text-[#4A4641] max-w-[620px]">{p}</p>
                    </Reveal>
                  ))}
                </div>

                <Reveal delay={0.28} className="mt-10 pt-8 border-t border-[#D8D2C9]">
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                    {profile.facts.map((f) => (
                      <div key={f.label} className="border-b border-[#DDD7CE] pb-4">
                        <dt className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6F6A63]">{f.label}</dt>
                        <dd className="mt-2 text-[15px] leading-[1.6] text-[#141414]">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Line className="hidden" />
    </section>
  );
}
