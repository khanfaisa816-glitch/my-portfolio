export default function Marquee() {
  const items = ["Full-Stack Development", "Artificial Intelligence", "Thoughtful Software", "UET Peshawar", "Open to Opportunities"];
  return (
    <div className="border-b border-[#D8D2C9] bg-[#F5F1EC] py-4 md:py-5 overflow-hidden" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className="inline-flex items-center gap-6 px-6 md:px-8 font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-[#6F6A63] whitespace-nowrap">
            <span className="w-1.5 h-1.5 bg-[#D94A2B] inline-block flex-shrink-0" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
