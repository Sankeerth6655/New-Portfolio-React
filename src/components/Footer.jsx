import { FaGithub, FaLinkedinIn, FaArrowUp, FaDownload } from "react-icons/fa";
import { profile } from "../data/portfolio";
import { Marquee } from "./ui/Motion";
import resume from "../assets/Sankeerth-Resume.pdf";

const Footer = () => (
  <footer className="mt-10 border-t-[2.5px] border-line bg-surface">
    <div className="border-b-[2.5px] border-line py-3">
      <Marquee duration={32} gap="2rem">
        {[0, 1, 2].map((k) => (
          <span key={k} className="flex items-center gap-8 text-[clamp(1.9rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.05em]">
            <span className="outline-text" style={{ WebkitTextStrokeWidth: "1.5px" }}>{profile.firstName.toUpperCase()}</span>
            <span className="text-ember">✦</span>
            <span>OPEN TO BUILD</span>
            <span className="text-ember">✦</span>
          </span>
        ))}
      </Marquee>
    </div>

    <div className="wrap flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
      <div className="flex items-center gap-3">
        <span className="fill-ember grid h-10 w-10 place-items-center rounded-lg border-[2.5px] border-line text-[1.2rem] font-extrabold leading-none tracking-[-0.06em]">{profile.initials}</span>
        <div>
          <p className="font-bold">© {new Date().getFullYear()} {profile.name}</p>
          <p className="font-mono text-xs text-muted">Designed &amp; built with React, Tailwind &amp; Framer Motion</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a href={profile.github} target="_blank" rel="noreferrer" className="nb-chip w-10 justify-center px-0" aria-label="GitHub"><FaGithub size={16} /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="nb-chip w-10 justify-center px-0" aria-label="LinkedIn"><FaLinkedinIn size={16} /></a>
        <a href={resume} download="Sankeerth-Gandla-Resume.pdf" className="nb-chip"><FaDownload size={12} /> RESUME</a>
        <a href="#home" className="nb-chip nb-btn-primary"><FaArrowUp size={12} /> BACK TO TOP</a>
      </div>
    </div>
  </footer>
);

export default Footer;
