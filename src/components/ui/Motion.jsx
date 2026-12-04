import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const ease = [0.2, 0.8, 0.2, 1];

/** Fades + slides children in when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Counts from 0 to value the first time it becomes visible. */
export function CountUp({ value, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.6, ease, onUpdate: setV });
    return () => c.stop();
  }, [inView, value, reduce]);

  return <span ref={ref}>{(reduce ? value : v).toFixed(decimals)}{suffix}</span>;
}

/** 3D tilt that follows the pointer (mouse/pen only). */
export function Tilt({ children, className = "", max = 7 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 220, damping: 18 });
  const sy = useSpring(ry, { stiffness: 220, damping: 18 });

  const move = (e) => {
    if (reduce || e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
  };
  const leave = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Infinite horizontal ticker. Content is duplicated for a seamless loop. */
export function Marquee({ children, duration = 30, reverse = false, pausable = false, className = "", gap = "1.25rem" }) {
  return (
    <div className={`marquee ${className}`}>
      <div
        className={`marquee-track ${reverse ? "reverse" : ""} ${pausable ? "pausable" : ""}`}
        style={{ "--dur": `${duration}s` }}
      >
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" style={{ gap, paddingRight: gap }} aria-hidden={k === 1}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

/** A full-viewport-height section: content is vertically centred and clears the floating navbar. */
export function Section({ id, children, className = "" }) {
  return (
    <section
      id={id}
      className={`wrap flex min-h-[100svh] flex-col justify-center pb-14 pt-24 lg:pb-16 lg:pt-28 ${className}`}
    >
      {children}
    </section>
  );
}

const GLYPHS = "abcdefhknorstuvxz0123456789#$%&*+=<>/?";

/** Text that decodes from random glyphs into the real word when it scrolls into view. */
export function Scramble({ text, delay = 0.25, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(null);

  useEffect(() => {
    if (!inView || reduce) return;
    let raf;
    const start = performance.now() + delay * 1000;
    const duration = 250 + text.length * 55; // ms, time-based so it always settles on time
    const tick = (now) => {
      if (now < start) { raf = requestAnimationFrame(tick); return; }
      const p = (now - start) / duration;
      if (p >= 1) { setOut(text); return; }
      const settled = Math.floor(p * (text.length + 1));
      setOut(
        text
          .split("")
          .map((ch, i) => (ch === " " || i < settled ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join("")
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, text, delay]);

  return (
    <span ref={ref} className={`relative inline-block ${className}`} aria-label={text}>
      <span className="invisible" aria-hidden>{text}</span>
      <span className="absolute inset-0 overflow-hidden whitespace-nowrap" aria-hidden>{out ?? text}</span>
    </span>
  );
}

/** One-line section heading: title words rise in, the highlight stamps down and decodes. */
export function SectionHeading({ title, highlight, children }) {
  const words = title.split(" ");
  return (
    <div className="mb-7 flex flex-col gap-5 md:flex-row md:items-end md:justify-between lg:mb-8">
      <motion.h2
        className="flex flex-wrap items-center gap-x-[0.28em] gap-y-2 text-[clamp(1.85rem,min(3.5vw,7.5vh),3.4rem)] font-extrabold leading-[1] tracking-[-0.05em]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
      >
        {words.map((w, i) => (
          <span key={i} className="inline-flex overflow-hidden pb-[0.08em]">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.6, delay: i * 0.07, ease } } }}
            >
              {w}
            </motion.span>
          </span>
        ))}
        <motion.span
          className="fill-ember inline-block whitespace-nowrap rounded-lg border-[2.5px] border-line px-[0.22em] pb-[0.06em] shadow-nb"
          variants={{
            hidden: { opacity: 0, rotate: 10, scale: 1.6, y: -20 },
            show: { opacity: 1, rotate: -2, scale: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 15, delay: 0.1 + words.length * 0.07 } },
          }}
          whileHover={{ rotate: 2, scale: 1.04 }}
        >
          <Scramble text={highlight} delay={0.2 + words.length * 0.07} />
        </motion.span>
      </motion.h2>
      {children && <Reveal delay={0.2} className="shrink-0">{children}</Reveal>}
    </div>
  );
}
