import { motion } from "framer-motion";
import { FaLayerGroup, FaShieldAlt, FaCloud, FaRobot } from "react-icons/fa";
import { profile, stats } from "../data/portfolio";
import { CountUp, Reveal, Section, SectionHeading } from "./ui/Motion";

const statColors = ["fill-ember", "fill-lav", "fill-apricot", ""];

const strengths = [
  { icon: FaLayerGroup, title: "Full-stack product engineering", note: "React · Next.js · Node.js · NestJS", color: "bg-ember" },
  { icon: FaShieldAlt, title: "Secure, multi-tenant backends", note: "JWT · OAuth · RBAC · PostgreSQL", color: "bg-lav" },
  { icon: FaCloud, title: "Cloud deployment & DevOps", note: "AWS EC2 / RDS · Nginx · PM2 · SSL", color: "bg-apricot" },
  { icon: FaRobot, title: "AI-powered features", note: "Gemini API · prompt engineering", color: "bg-ember" },
];

const About = () => (
  <Section id="about">
    <SectionHeading title="A builder who ships" highlight="end to end." />

    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
      {/* README */}
      <Reveal className="h-full">
        <div className="nb-box nb-lift group flex h-full flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b-[2.5px] border-line bg-surface2 px-5 py-2.5">
            <span className="font-mono text-xs font-bold tracking-[0.12em] transition-colors group-hover:text-ember">~/sankeerth/README.md</span>
            <span className="flex gap-1.5">
              <i className="h-3 w-3 rounded-full border-2 border-line bg-ember transition-transform duration-300 group-hover:-translate-y-1" />
              <i className="h-3 w-3 rounded-full border-2 border-line bg-apricot transition-transform delay-75 duration-300 group-hover:-translate-y-1" />
              <i className="h-3 w-3 rounded-full border-2 border-line bg-lav transition-transform delay-150 duration-300 group-hover:-translate-y-1" />
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-center gap-4 p-5 text-base leading-relaxed text-muted sm:p-6">
            {profile.about.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.12 }}
              >
                <span className="mr-2 font-mono text-sm font-bold text-ember">0{i + 1}</span>
                {p}
              </motion.p>
            ))}
            <p className="flex items-center gap-2 font-mono text-sm font-bold text-ink">
              <span className="text-ember">$</span> echo &quot;let&apos;s build something&quot;
              <motion.span className="inline-block h-4 w-2.5 bg-ember" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 1] }} />
            </p>
          </div>
          <div className="flex items-center justify-between gap-3 border-t-[2.5px] border-line bg-ink px-5 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-[var(--bg)]">
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-ember transition-transform duration-300 group-hover:scale-150" /> main</span>
            <span className="hidden opacity-70 sm:inline">MARKDOWN · UTF-8</span>
          </div>
        </div>
      </Reveal>

      {/* strengths */}
      <Reveal delay={0.1} className="h-full">
        <div className="nb-box flex h-full flex-col overflow-hidden">
          <p className="border-b-[2.5px] border-line bg-ink px-5 py-2.5 font-mono text-[11px] font-bold tracking-[0.16em] text-[var(--bg)]">WHAT I&apos;M GOOD AT</p>
          <ul className="flex flex-1 flex-col">
            {strengths.map(({ icon: Icon, title, note, color }, i) => (
              <motion.li
                key={title}
                className="group flex flex-1 items-center gap-4 border-b-2 border-dashed border-line px-5 py-3 transition-colors last:border-b-0 hover:bg-surface2"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border-[2.5px] border-line text-[#121212] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 ${color}`}>
                  <Icon size={14} />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold leading-tight">{title}</span>
                  <span className="block font-mono text-[11px] font-semibold text-muted">{note}</span>
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>

    {/* stats strip */}
    <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.06}>
          <div className={`nb-box nb-lift flex h-full items-center gap-4 px-4 py-3.5 ${statColors[i]}`}>
            <div className="text-[2.1rem] font-extrabold leading-none tracking-[-0.05em]">
              <CountUp value={s.value} decimals={s.decimals || 0} suffix={s.suffix || ""} />
            </div>
            <p className={`font-mono text-[10.5px] font-bold uppercase leading-snug tracking-[0.1em] ${statColors[i] ? "" : "text-muted"}`}>{s.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default About;
