import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";
import { experience } from "../data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui/Motion";

const productColors = ["fill-lav", "fill-apricot"];

const Node = ({ icon: Icon, live }) => (
  <span className="fill-ember absolute left-[-28px] top-6 z-10 sm:left-[-52px] grid h-9 w-9 sm:h-12 sm:w-12 -translate-x-1/2 place-items-center rounded-xl border-[2.5px] border-line shadow-nb-sm">
    <Icon />
    {live && <span className="absolute -right-1.5 -top-1.5 h-4 w-4 rounded-full border-2 border-line bg-[#2FD27A] text-[#2FD27A]"><span className="pulse-dot block h-full w-full" /></span>}
  </span>
);

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <Section id="experience">
      <SectionHeading title="Where I’ve" highlight="shipped." />

      <div ref={ref} className="relative pl-11 sm:pl-20">
        {/* timeline rail (drawn as you scroll) */}
        <div className="absolute bottom-0 left-4 top-0 -ml-[1.5px] w-[3px] bg-surface2 sm:left-7" />
        <motion.div className="absolute bottom-0 left-4 top-0 -ml-[1.5px] w-[3px] origin-top bg-ember sm:left-7" style={{ scaleY: line }} />

        {experience.map((job) => (
          <div key={job.company} className="relative pb-2">
            <Node icon={FaBriefcase} live={job.current} />
            <Reveal>
              <div className="nb-box overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-[2.5px] border-line bg-surface2 px-5 py-4 sm:px-6">
                  <div>
                    <h3 className="text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">{job.company}</h3>
                    <p className="font-semibold text-muted">{job.role}</p>
                  </div>
                  <span className="nb-sticker -rotate-2">{job.current && <span className="pulse-dot" />} CURRENT ROLE</span>
                </div>
                <div className="grid gap-5 p-3 sm:p-6 lg:grid-cols-2">
                  {job.products.map((p, i) => (
                    <motion.div
                      key={p.name}
                      className="nb-box nb-lift flex flex-col overflow-hidden"
                      initial={{ opacity: 0, y: 30, rotate: i ? 2 : -2 }}
                      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ type: "spring", stiffness: 160, damping: 18, delay: 0.15 + i * 0.12 }}
                    >
                      <div className={`${productColors[i % 2]} border-b-[2.5px] border-line px-5 py-3`}>
                        <p className="text-lg font-extrabold tracking-tight">{p.name}</p>
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em]">{p.tagline}</p>
                      </div>
                      <ul className="flex-1 space-y-2 p-4 text-[15px] sm:p-5">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex gap-3 leading-snug">
                            <span className="mt-0.5 font-mono font-bold text-ember">▸</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 border-t-2 border-dashed border-line px-5 py-4">
                        {p.tags.map((t) => <span key={t} className="nb-tag">{t}</span>)}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        ))}

      </div>
    </Section>
  );
};

export default Experience;
