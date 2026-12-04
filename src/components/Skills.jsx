import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaHandPointer, FaRedo } from "react-icons/fa";
import { allSkills, skillGroups } from "../data/portfolio";
import { Section, SectionHeading } from "./ui/Motion";

const groupColor = Object.fromEntries(skillGroups.map((g) => [g.label, g.color]));

/** Small deterministic "random" so every sticker has its own tilt and drop. */
const jitter = (i, spread) => (((i * 47 + 13) % 17) / 16 - 0.5) * 2 * spread;

const SkillIcon = ({ skill }) =>
  skill.icon ? <skill.icon className="h-3 w-3 sm:h-4 sm:w-4" /> : <span className="font-mono text-[12px] font-extrabold leading-none sm:text-[13px]">{skill.glyph}</span>;

const N = allSkills.length;
// The board fills from the bottom up: the last row lands first, on load and on every re-drop.
const drop = {
  hidden: (i) => ({ opacity: 0, y: -70 - (i % 5) * 14, rotate: jitter(i, 40), scale: 0.6 }),
  show: (i) => ({
    opacity: 1,
    y: 0,
    rotate: jitter(i, 5),
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 13, delay: 0.15 + (N - 1 - i) * 0.028 },
  }),
};

const useFinePointer = () => {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
};

const Skills = () => {
  // Hover (or tap) a domain to light it up. Clicking never locks it: moving away clears it.
  const [lit, setLit] = useState(null);
  const [round, setRound] = useState(0); // re-drop the board
  const board = useRef(null);
  const canDrag = useFinePointer();

  return (
    <Section id="skills">
      <SectionHeading title="My toolbox," highlight={`${allSkills.length}+ deep.`} />

      <motion.div
        className="nb-box overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {/* legend / filter bar */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b-[2.5px] border-line bg-surface2 px-4 py-3 sm:flex-wrap sm:overflow-visible sm:px-5">
          {skillGroups.map((g) => {
            const on = lit === g.label;
            return (
              <button
                key={g.id}
                onPointerEnter={(e) => e.pointerType === "mouse" && setLit(g.label)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setLit(null)}
                onClick={(e) => {
                  if (e.nativeEvent.pointerType === "mouse") setLit(g.label);
                  else setLit((l) => (l === g.label ? null : g.label)); // touch / keyboard: tap toggles
                }}
                onBlur={() => setLit(null)}
                aria-pressed={on}
                className={`flex shrink-0 items-center gap-2 rounded-lg border-2 border-line px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all duration-150 ${
                  on ? "-translate-x-0.5 -translate-y-0.5 border-[var(--surface)] bg-ink text-[var(--bg)] [box-shadow:0_0_0_2px_var(--line),3px_3px_0_2px_var(--shadow)]" : "bg-surface hover:-translate-y-0.5"
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-[3px] border-[1.5px] border-line" style={{ background: g.color }} />
                {g.label}
                <span className="opacity-60">{g.items.length}</span>
              </button>
            );
          })}
          <button
            onClick={() => { setLit(null); setRound((r) => r + 1); }}
            className="ml-auto flex shrink-0 items-center gap-2 rounded-lg border-2 border-line bg-surface px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-transform hover:-translate-y-0.5"
            aria-label="Shuffle the board"
          >
            <FaRedo size={10} /> Re-drop
          </button>
        </div>

        {/* the board */}
        <motion.div
          key={round}
          ref={board}
          className="relative flex flex-wrap content-center justify-center gap-x-2 gap-y-2.5 px-3 py-6 sm:gap-x-3 sm:gap-y-4 sm:px-8 sm:py-10 lg:min-h-[clamp(320px,50vh,520px)]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {allSkills.map((s, i) => {
            const dim = lit && s.group !== lit;
            return (
              <motion.div key={s.name} custom={i} variants={drop} className="relative">
                <motion.div
                  drag={canDrag}
                  dragConstraints={board}
                  dragSnapToOrigin
                  dragElastic={0.35}
                  dragTransition={{ bounceStiffness: 420, bounceDamping: 16 }}
                  whileHover={{ scale: 1.08, rotate: jitter(i + 1, 4) }}
                  whileDrag={{ scale: 1.15, rotate: jitter(i + 3, 10), zIndex: 40, cursor: "grabbing" }}
                  title={s.group}
                  className={`relative flex items-center gap-1.5 rounded-lg border-2 border-line bg-surface py-1 pl-1 pr-2.5 shadow-nb-sm sm:gap-2.5 sm:rounded-[10px] sm:py-1.5 sm:pl-1.5 sm:pr-4 transition-[opacity,filter] duration-300 ${
                    canDrag ? "cursor-grab" : ""
                  } ${dim ? "opacity-20 grayscale" : "opacity-100"}`}
                >
                  <span
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 border-line text-[#121212] sm:h-8 sm:w-8"
                    style={{ background: groupColor[s.group] }}
                  >
                    <SkillIcon skill={s} />
                  </span>
                  <span className="whitespace-nowrap text-[13px] font-bold tracking-tight sm:text-[15px]">{s.name}</span>
                </motion.div>
              </motion.div>
            );
          })}

          {canDrag && (
            <motion.span
              className="nb-sticker fill-lav pointer-events-none absolute bottom-3 right-4 hidden md:inline-flex"
              style={{ boxShadow: "3px 3px 0 var(--shadow)", rotate: -4 }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <FaHandPointer size={11} /> DRAG ME
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default Skills;
