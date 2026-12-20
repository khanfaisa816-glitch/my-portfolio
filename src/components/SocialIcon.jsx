import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const BRAND = {
  github: { label: "GitHub", color: "#24292F", glow: "rgba(36,41,47,0.38)", soft: "rgba(36,41,47,0.10)" },
  linkedin: { label: "LinkedIn", color: "#0A66C2", glow: "rgba(10,102,194,0.38)", soft: "rgba(10,102,194,0.10)" },
};

function GitHubMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.073 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.662.35-1.114.636-1.37-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.03-2.754-.103-.26-.447-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.816 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM6.814 20.452H3.861V9h2.953v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function SocialIcon({ kind, href, className = "", size = 46 }) {
  const reduce = useReducedMotion();
  const brand = BRAND[kind];
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [ripples, setRipples] = useState([]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.2 });
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.2 });

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.22);
  };
  const onLeave = () => { setHovered(false); mx.set(0); my.set(0); };
  const onPress = (e) => {
    if (reduce) return;
    const r = ref.current?.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setRipples((p) => [...p, { id, x: r ? e.clientX - r.left : size / 2, y: r ? e.clientY - r.top : size / 2 }]);
    setTimeout(() => setRipples((p) => p.filter((rp) => rp.id !== id)), 650);
  };

  const isGitHub = kind === "github";
  const hoverAnim = reduce ? {} : isGitHub ? { y: -5, scale: 1.1, rotate: -8 } : { y: -7, scale: 1.1, rotate: 0 };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={brand.label}
      data-cursor="magnetic"
      data-cursor-color={brand.color}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onPointerDown={onPress}
      onFocus={() => setHovered(true)}
      onBlur={onLeave}
      style={{ x, y, width: size, height: size }}
      initial={false}
      animate={hovered && !reduce ? hoverAnim : { y: 0, scale: 1, rotate: 0 }}
      whileTap={reduce ? undefined : { scale: 0.9, y: 0 }}
      transition={{ type: "spring", stiffness: 420, damping: 22, mass: 0.45 }}
      className="group relative inline-flex items-center justify-center rounded-[10px] outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#D94A2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F1EC]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[10px] border transition-all duration-300"
        style={{
          borderColor: hovered ? brand.color : "#CFC8BE",
          boxShadow: hovered ? `0 10px 28px ${brand.glow}, 0 0 0 4px ${brand.soft}` : "0 4px 14px rgba(20,20,20,0.05)",
          backgroundColor: hovered ? "#FCFAF7" : "#F5F1EC",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-[13px] border opacity-60 transition-colors duration-300"
        style={{ borderColor: hovered ? brand.soft : "rgba(217,74,43,0.10)" }}
      />
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-[13px]"
          style={{ border: `1px solid ${hovered ? brand.color : "rgba(217,74,43,0.18)"}` }}
          animate={{ scale: hovered ? [1, 1.18, 1] : [1, 1.08, 1], opacity: hovered ? [0.55, 0, 0.55] : [0.35, 0.05, 0.35] }}
          transition={{ duration: hovered ? 1.1 : 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <motion.span
        aria-hidden="true"
        className="relative z-[2] transition-colors duration-300"
        style={{ color: hovered ? brand.color : "#3F3B36" }}
        animate={hovered && !reduce ? (isGitHub ? { rotate: [0, -10, 8, 0] } : { y: [0, -2, 0] }) : { rotate: 0, y: 0 }}
        transition={hovered && !reduce ? { duration: isGitHub ? 0.55 : 0.45, ease: "easeOut" } : { duration: 0.2 }}
      >
        {isGitHub ? <GitHubMark /> : <LinkedInMark />}
      </motion.span>
      {ripples.map((rp) => (
        <motion.span
          key={rp.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full"
          style={{ left: rp.x, top: rp.y, width: 10, height: 10, marginLeft: -5, marginTop: -5, backgroundColor: brand.color }}
          initial={{ opacity: 0.35, scale: 0.2 }}
          animate={{ opacity: 0, scale: 5.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[4px] border border-[#D8D2C9] bg-[#FCFAF7] px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase text-[#4A4641] shadow-[0_8px_20px_rgba(20,20,20,0.08)] transition-all duration-200"
        style={{ opacity: hovered ? 1 : 0, transform: `translateX(-50%) translateY(${hovered ? 0 : -4}px)` }}
      >
        {brand.label}
        <span className="absolute left-1/2 top-[-4px] h-2 w-2 -translate-x-1/2 rotate-45 border-l border-t border-[#D8D2C9] bg-[#FCFAF7]" />
      </span>
      <span
        aria-hidden="true"
        className="absolute -top-1 -right-1 z-[3] h-2.5 w-2.5 rounded-full border-2 border-[#F5F1EC] transition-colors duration-300"
        style={{ backgroundColor: hovered ? brand.color : "#D94A2B" }}
      />
    </motion.a>
  );
}
