import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaCheck, FaArrowRight } from "react-icons/fa";
import { projects, profile } from "../data/portfolio";
import { Section, SectionHeading, Tilt } from "./ui/Motion";

const headColors = ["fill-ember", "fill-lav", "fill-apricot"];
const filters = [
  { id: "all", label: "All" },
  { id: "work", label: "Work" },
  { id: "personal", label: "Personal" },
];

const ProjectCard = ({ p, index }) => (
  <Tilt className="h-full" max={5}>
    <article className="nb-box nb-lift group flex h-full flex-col overflow-hidden">
      <div className={`${headColors[index % 3]} flex min-h-[46px] items-center justify-between gap-3 border-b-[2.5px] border-line px-5 py-2`}>
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em]">{p.tagline}</span>
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="flex shrink-0 items-center gap-1.5 rounded-md border-2 border-[#121212] bg-[#121212] px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.08em] text-[#FFFBF7] transition-transform hover:-translate-y-0.5"
            aria-label={`${p.name} source on GitHub`}
          >
            <FaGithub size={12} /> SOURCE <FaArrowRight size={9} className="-rotate-45 transition-transform group-hover:rotate-0" />
          </a>
        )}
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

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
