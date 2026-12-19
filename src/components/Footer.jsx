import { site } from "../data/siteData";
import { smoothScrollTo } from "../utils/scroll";

const year = new Date().getFullYear();

export default function Footer() {
  const top = () => smoothScrollTo(0);
  return (
    <footer className="bg-[#F5F1EC]">
      <div className="wrap py-8 md:py-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6 items-end">
          <div className="col-span-12 md:col-span-5">
            <p className="font-sans text-[18px] md:text-[20px] font-medium tracking-[-0.02em] text-[#141414]">{site.name}</p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63]">Software Engineering / Full-Stack / AI</p>
          </div>
          <div className="col-span-12 md:col-span-4 flex md:justify-center gap-6">
            <a href={site.socials.github} target="_blank" rel="noreferrer noopener" className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63] hover:text-[#141414] transition-colors">GitHub</a>
            <a href={site.socials.linkedin} target="_blank" rel="noreferrer noopener" className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63] hover:text-[#141414] transition-colors">LinkedIn</a>
            <a href={`mailto:${site.email}`} className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63] hover:text-[#141414] transition-colors">Email</a>
          </div>
          <div className="col-span-12 md:col-span-3 md:text-right">
            <button onClick={top} className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6F6A63] hover:text-[#141414] transition-colors min-h-[44px]">
              Back to top ↑
            </button>
          </div>
        </div>
        <div className="mt-8 pt-5 border-t border-[#D8D2C9] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#7A756F]">© {year} {site.name}</p>
          <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#7A756F]">Designed &amp; built with intent</p>
        </div>
      </div>
    </footer>
  );
}
