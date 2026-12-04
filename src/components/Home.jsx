import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight, FaDownload, FaGithub, FaLinkedinIn, FaMapMarkerAlt } from "react-icons/fa";
import { profile } from "../data/portfolio";
import { Tilt } from "./ui/Motion";
import resume from "../assets/Sankeerth-Resume.pdf";

const ease = [0.2, 0.8, 0.2, 1];

/** Giant name: letters slide up one by one, then each letter bounces + turns ember on hover. */
const BigName = ({ text }) => (
  <h1
    aria-label={text}
    className="flex select-none text-[clamp(2.6rem,15vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.06em] lg:text-[clamp(3rem,min(8.4vw,16vh),9rem)]"
  >
    {text.split("").map((ch, i) => (
      <span key={i} className="inline-flex overflow-hidden pb-[0.12em] pr-[0.02em]" aria-hidden>
        <motion.span
          className="inline-block cursor-default transition-[color,text-shadow] duration-150 [text-shadow:0.055em_0.055em_0_var(--a)] hover:text-ember hover:[text-shadow:0.055em_0.055em_0_var(--ink)]"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          whileHover={{ y: "-0.08em" }}
          transition={{ y: { duration: 0.7, delay: 0.1 + i * 0.045, ease }, default: { type: "spring", stiffness: 500, damping: 14 } }}
        >
          {ch}
        </motion.span>
      </span>
    ))}
    <span className="inline-flex overflow-hidden pb-[0.12em]" aria-hidden>
      <motion.span
        className="inline-block text-ember"
        initial={{ y: "110%", rotate: 40 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.1 + text.length * 0.045 }}
      >
        .
      </motion.span>
    </span>
  </h1>
);

const RoleRotator = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <motion.span
      layout
      className="fill-ember relative inline-flex overflow-hidden rounded-xl border-[2.5px] border-line px-4 py-1.5 shadow-nb"
      initial={{ opacity: 0, rotate: 8, scale: 0.7 }}
      animate={{ opacity: 1, rotate: -2, scale: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.7 }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={profile.roles[i]}
          className="block whitespace-nowrap"
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
};

const fade = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

const focus = [
  { label: "Full Stack", cls: "fill-ember" },
  { label: "SaaS", cls: "fill-lav" },
  { label: "AI Integration", cls: "fill-apricot" },
  { label: "AWS Cloud", cls: "" },
  { label: "REST APIs", cls: "" },
  { label: "Auth & RBAC", cls: "" },
];

const Row = ({ label, children }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="nb-label">{label}</span>
    <span className="flex items-center gap-1.5 text-right font-semibold">{children}</span>
  </div>
);

const IdCard = () => (
  <motion.div
    className="relative mx-auto w-full max-w-[440px] xl:max-w-[480px]"
    initial={{ opacity: 0, y: 40, rotate: 4 }}
    animate={{ opacity: 1, y: 0, rotate: 0 }}
    transition={{ duration: 0.9, delay: 0.4, ease }}
  >
    <Tilt>
      <div className="nb-box overflow-hidden">
        <div className="flex items-center justify-between border-b-[2.5px] border-line bg-ink px-4 py-2.5 font-mono text-[11px] font-bold tracking-[0.16em] text-[var(--bg)]">
          <span>~/whoami</span>
          <span className="flex gap-1.5">
            <i className="h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-ember" />
            <i className="h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-apricot" />
            <i className="h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-lav" />
          </span>
        </div>

        <div className="grid grid-cols-[auto_1fr] items-center gap-5 p-5">
          <motion.div
            className="fill-ember grid h-24 w-24 place-items-center rounded-xl border-[2.5px] border-line text-[2.75rem] font-extrabold tracking-[-0.07em] shadow-nb sm:h-28 sm:w-28 sm:text-5xl"
            whileHover={{ rotate: -8, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 12 }}
          >
            {profile.initials}
          </motion.div>
          <div className="min-w-0">
            <p className="nb-label">Name</p>
            <p className="text-2xl font-extrabold leading-tight tracking-tight">{profile.name}</p>
            <p className="nb-label mt-3">Role</p>
            <p className="font-semibold">{profile.role}</p>
          </div>
        </div>

        <div className="mx-5 grid gap-3 border-t-2 border-dashed border-line py-4 text-sm">
          <Row label="Currently">{profile.currently.company}</Row>
          <Row label="Based in"><FaMapMarkerAlt className="text-ember" /> {profile.location}</Row>
          <Row label="Status">
            <span className="text-[#1FA463]"><span className="pulse-dot block" /></span> Open to opportunities
          </Row>
        </div>

        <div className="flex flex-wrap gap-2 border-t-[2.5px] border-line bg-surface2 px-5 py-4">
          {focus.map((t, i) => (
            <motion.span
              key={t.label}
              className={`nb-tag ${t.cls}`}
              initial={{ opacity: 0, scale: 0.4, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              whileHover={{ y: -3, rotate: i % 2 ? 3 : -3 }}
              transition={{ type: "spring", stiffness: 320, damping: 14, delay: 0.9 + i * 0.07 }}
            >
              {t.label}
            </motion.span>
          ))}
        </div>
      </div>
    </Tilt>

    <motion.span
      className="nb-sticker fill-lav absolute -left-3 -top-5 z-10 sm:-left-8"
      style={{ boxShadow: "3px 3px 0 var(--shadow)", rotate: -6 }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      ✦ END TO END
    </motion.span>
    <motion.span
      className="nb-sticker fill-apricot absolute -bottom-5 -right-2 z-10 sm:-right-6"
      style={{ boxShadow: "3px 3px 0 var(--shadow)", rotate: 6 }}
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
    >
      ⚡ SHIPS TO PROD
    </motion.span>
  </motion.div>
);

const Home = () => (
  <section id="home" className="wrap relative flex min-h-[100svh] items-center pb-14 pt-28 lg:pb-12">
    <div className="grid w-full items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-10 xl:gap-16">
      <div className="min-w-0">
        <motion.div className="flex flex-wrap items-center gap-3 font-mono text-sm font-bold tracking-[0.14em] sm:text-base" {...fade(0.05)}>
          <span className="h-3 w-3 rounded-full border-2 border-line bg-ember" aria-hidden />
          HELLO, WORLD — I&apos;M
        </motion.div>

        <div className="mt-[min(1.25rem,2.2vh)]">
          <BigName text={profile.firstName.toUpperCase()} />
        </div>

        <div className="mt-[min(1.5rem,2.6vh)] text-[clamp(1.4rem,min(3vw,4.6vh),2.2rem)] font-extrabold tracking-[-0.03em]">
          <RoleRotator />
        </div>

        <motion.p className="mt-[min(1.75rem,3vh)] max-w-xl text-lg leading-relaxed text-muted sm:text-xl 2xl:max-w-2xl" {...fade(0.85)}>
          {profile.summary.split("SaaS products")[0]}
          <b className="text-ink">SaaS products</b>
          {profile.summary.split("SaaS products")[1]}
        </motion.p>

        <motion.div className="mt-[min(2.25rem,4vh)] flex flex-wrap items-center gap-4" {...fade(1)}>
          <a href="#projects" className="nb-btn nb-btn-primary group">
            View my work <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href={resume} download="Sankeerth-Gandla-Resume.pdf" className="nb-btn">
            <FaDownload size={15} /> Résumé
          </a>
          <div className="flex gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" className="nb-btn h-[52px] w-[52px] p-0" aria-label="GitHub"><FaGithub size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="nb-btn h-[52px] w-[52px] p-0" aria-label="LinkedIn"><FaLinkedinIn size={20} /></a>
          </div>
        </motion.div>
      </div>

      <IdCard />
    </div>
  </section>
);

export default Home;
