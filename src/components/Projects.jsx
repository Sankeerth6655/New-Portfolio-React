import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaCheck, FaArrowRight, FaGlobeAmericas } from "react-icons/fa";
import { projects, profile } from "../data/portfolio";
import { Section, SectionHeading, Tilt } from "./ui/Motion";

const headColors = ["fill-ember", "fill-lav", "fill-apricot"];
const filters = [
  { id: "all", label: "All" },
  { id: "work", label: "Work" },
  { id: "personal", label: "Personal" },
];

const domain = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const press =
  "shadow-nb-sm transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

/**
 * Live-site button in the neo-brutal style: globe + domain + arrow box.
 * Hover: a lavender fill wipes in from the left, the globe spins, the arrow swings from ↗ to → and nudges forward.
 */
const LiveLink = ({ href, name }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={`Open ${name} live at ${domain(href)}`}
    className={`group/live fill-ember relative flex min-w-0 grow-[9] basis-[17.5rem] items-stretch overflow-hidden rounded-[10px] border-[2.5px] border-line ${press}`}
  >
    {/* colour wipe */}
    <span className="absolute inset-0 origin-left scale-x-0 bg-lav transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/live:scale-x-100" aria-hidden />

    <span className="relative flex min-w-0 flex-1 items-center gap-2 px-3 py-2.5">
      <FaGlobeAmericas size={14} className="shrink-0 transition-transform duration-700 ease-out group-hover/live:rotate-[360deg]" />
      <span className="text-[13.5px] font-bold leading-tight tracking-[-0.01em] [overflow-wrap:anywhere]">{domain(href)}</span>
    </span>
    <span className="relative grid w-10 shrink-0 place-items-center border-l-[2.5px] border-line">
      <FaArrowRight size={13} className="-rotate-45 transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/live:translate-x-0.5 group-hover/live:rotate-0" />
    </span>
  </a>
);

const CodeLink = ({ href, name, wide }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={`${name} source code on GitHub`}
    className={`group/src flex grow basis-[5.5rem] items-center justify-center gap-2 rounded-[10px] border-[2.5px] border-line bg-ink px-3.5 py-2 text-sm font-bold text-[var(--bg)] ${wide ? "basis-full" : ""} ${press}`}
  >
    <FaGithub size={16} className="transition-transform duration-500 group-hover/src:rotate-[360deg]" />
    {wide ? "View source code" : "Code"}
  </a>
);

const ProjectCard = ({ p, index }) => (
  <Tilt className="h-full" max={5}>
    <article className="nb-box nb-lift group flex h-full flex-col overflow-hidden">
      <div className={`${headColors[index % 3]} flex min-h-[42px] items-center border-b-[2.5px] border-line px-5 py-2`}>
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em]">{p.tagline}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.5rem] font-extrabold leading-none tracking-[-0.04em] transition-colors group-hover:text-ember">{p.name}</h3>
        <p className="mt-2.5 text-[0.97rem] leading-relaxed text-muted">{p.description}</p>

        {p.kind === "work" && (
          <ul className="mt-4 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm font-semibold">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border-2 border-line bg-ember text-[#121212]"><FaCheck size={8} /></span>
                {f}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {p.tags.map((t) => <span key={t} className="nb-tag">{t}</span>)}
        </div>

        {(p.live || p.github) && (
          <div className="mt-4 flex flex-wrap gap-2.5">
            {p.live && <LiveLink href={p.live} name={p.name} />}
            {p.github && <CodeLink href={p.github} name={p.name} wide={!p.live} />}
          </div>
        )}
      </div>
    </article>
  </Tilt>
);

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const list = projects.filter((p) => filter === "all" || p.kind === filter);

  return (
    <Section id="projects">
      <SectionHeading title="Things I’ve" highlight="built.">
        <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-[10px] border-[2.5px] border-line bg-surface p-1 shadow-nb-sm">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`relative rounded-md px-4 py-2 font-mono text-xs font-bold tracking-[0.08em] transition-colors ${filter === f.id ? "text-[var(--bg)]" : "text-ink"}`}
            >
              {filter === f.id && <motion.span layoutId="proj-filter" className="absolute inset-0 rounded-md bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative z-10">{f.label.toUpperCase()} · {projects.filter((p) => f.id === "all" || p.kind === f.id).length}</span>
            </button>
          ))}
        </div>
        <a href={profile.github} target="_blank" rel="noreferrer" className="nb-chip group h-[46px]">
          <FaGithub size={15} /> MORE ON GITHUB <FaArrowRight size={11} className="transition-transform group-hover:translate-x-1" />
        </a>
        </div>
      </SectionHeading>

      <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => {
            const index = projects.indexOf(p);
            return (
              <motion.div
                key={p.name}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <ProjectCard p={p} index={index} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};

export default Projects;
