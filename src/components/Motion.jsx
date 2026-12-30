import { useEffect, useRef, useState } from 'react';

// Fades cards and headings in as they scroll into view, including ones loaded later from the API
export function useMotion() {
  useEffect(() => {
    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.animationDelay = `${Math.min(i, 8) * 70}ms`;
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      });
    }, { threshold: 0.08 });
    const scan = () => document.querySelectorAll('.container .card, .container section > h2, .banner, .portal-body .card, .table-card')
      .forEach((el) => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    scan();
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

export function CountUp({ value }) {
  const [shown, setShown] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const target = Number(value) || 0;
    const start = from.current;
    const began = performance.now();
    let frame;
    const step = (now) => {
      const t = Math.min(1, (now - began) / 900);
      const next = Math.round(start + (target - start) * (1 - (1 - t) ** 3));
      from.current = next;
      setShown(next);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return shown;
}

export function Heartbeat({ className = '' }) {
  return (
    <svg className={`ecg ${className}`} viewBox="0 0 600 80" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="100" d="M0 40H110l14-10 14 10h22l10 14 14-48 16 62 12-28h24l18-14 18 14H600" />
    </svg>
  );
}
