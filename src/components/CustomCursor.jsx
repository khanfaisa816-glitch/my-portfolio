import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor]';
const TEXT_SELECTOR = 'input, textarea, select, [contenteditable="true"], p, h1, h2, h3, h4, h5, h6, li, blockquote';
const PROJECT_SELECTOR = '[data-cursor="project"], article, [data-cursor="view"]';
const MAGNETIC_SELECTOR = '[data-cursor="magnetic"]';

export default function CustomCursor() {
  const reduce = useReducedMotion();
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const trailRef = useRef(null);
  const ripplesRef = useRef([]);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState({ mode: "default", color: null, label: "" });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(fine.matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !reduce);
    update();
    fine.addEventListener?.("change", update);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener?.("change", update);
    return () => {
      fine.removeEventListener?.("change", update);
      mq.removeEventListener?.("change", update);
    };
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("has-custom-cursor");

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let raf = 0;
    let currentMode = "default";
    let currentColor = null;
    let currentLabel = "";
    let targetEl = null;

    const modeFor = (el) => {
      if (!el) return { mode: "default", color: null, label: "" };
      if (el.closest(PROJECT_SELECTOR)) return { mode: "view", color: null, label: "VIEW" };
      const mag = el.closest(MAGNETIC_SELECTOR);
      if (mag) return { mode: "magnetic", color: mag.getAttribute("data-cursor-color"), label: "" };
      if (el.closest(TEXT_SELECTOR)) return { mode: "text", color: null, label: "" };
      if (el.closest(INTERACTIVE_SELECTOR)) return { mode: "link", color: null, label: "" };
      return { mode: "default", color: null, label: "" };
    };

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);
      targetEl = e.target instanceof Element ? e.target : null;
      const next = modeFor(targetEl);
      if (next.mode !== currentMode || next.color !== currentColor || next.label !== currentLabel) {
        currentMode = next.mode;
        currentColor = next.color;
        currentLabel = next.label;
        setState(next);
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    const onDown = (e) => {
      if (e.button !== 0 || !targetEl || targetEl.closest('input, textarea, select, [contenteditable="true"]')) return;
      const el = document.createElement("span");
      el.className = "cursor-ripple";
      el.style.left = `calc(${e.clientX}px - 6px)`;
      el.style.top = `calc(${e.clientY}px - 6px)`;
      document.body.appendChild(el);
      ripplesRef.current.push(el);
      setTimeout(() => {
        el.remove();
        ripplesRef.current = ripplesRef.current.filter((r) => r !== el);
      }, 620);
    };

    const tick = () => {
      // dot tracks tightly, ring follows with smooth lag, trail follows slower
      const ringTarget = currentMode === "magnetic" && targetEl?.getAttribute?.("data-cursor")
        ? (() => {
            const r = targetEl.getBoundingClientRect();
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          })()
        : pos;

      ring.x += (ringTarget.x - ring.x) * 0.16;
      ring.y += (ringTarget.y - ring.y) * 0.16;
      trail.x += (pos.x - trail.x) * 0.075;
      trail.y += (pos.y - trail.y) * 0.075;

      if (dotRef.current) dotRef.current.style.transform = `translate3d(calc(${pos.x}px - 50%), calc(${pos.y}px - 50%), 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(calc(${ring.x}px - 50%), calc(${ring.y}px - 50%), 0)`;
      if (labelRef.current) labelRef.current.style.transform = `translate3d(calc(${ring.x}px - 50%), calc(${ring.y}px - 14px), 0)`;
      if (trailRef.current) trailRef.current.style.transform = `translate3d(calc(${trail.x}px - 50%), calc(${trail.y}px - 50%), 0)`;

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("pointerdown", onDown, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
      ripplesRef.current.forEach((el) => el.remove());
      ripplesRef.current = [];
    };
  }, [enabled]);

  if (!enabled) return null;

  const accent = state.color || "#D94A2B";
  const mode = state.mode;

  return (
    <div className="custom-cursor" aria-hidden="true">
      <span
        ref={trailRef}
        className="cursor-trail"
        style={{ opacity: visible && mode !== "text" ? 1 : 0, borderColor: accent }}
      />
      <span
        ref={ringRef}
        className="cursor-ring"
        style={{
          opacity: visible && mode !== "text" ? 1 : 0,
          borderColor: accent,
          width: mode === "view" ? 64 : mode === "link" ? 42 : mode === "magnetic" ? 34 : 30,
          height: mode === "view" ? 64 : mode === "link" ? 42 : mode === "magnetic" ? 34 : 30,
          background: mode === "view" ? "rgba(217,74,43,0.06)" : "rgba(255,255,255,0.06)",
        }}
      />
      <span
        ref={labelRef}
        className="cursor-label"
        style={{ opacity: visible && mode === "view" ? 1 : 0, borderColor: accent }}
      >
        VIEW
      </span>
      <span
        ref={dotRef}
        className="cursor-dot"
        style={{
          opacity: visible ? 1 : 0,
          backgroundColor: mode === "view" ? accent : "#141414",
          width: mode === "text" ? 3 : 6,
          height: mode === "text" ? 3 : 6,
        }}
      />
    </div>
  );
}
