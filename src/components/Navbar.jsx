import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBars, FaTimes, FaMoon, FaSun, FaDownload, FaArrowRight } from "react-icons/fa";
import useTheme from "../hooks/useTheme";
import { navLinks, profile } from "../data/portfolio";
import resume from "../assets/Sankeerth-Resume.pdf";

const Navbar = () => {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("home");
  // While a nav click is smooth-scrolling, keep the bar visible and the pill on the clicked item.
  const lock = useRef(false);
  const unlockTimer = useRef(null);

  const go = (id) => {
    setActive(id);
    setHidden(false);
    lock.current = true;
    clearTimeout(unlockTimer.current);
    unlockTimer.current = setTimeout(() => { lock.current = false; }, 1400);
  };

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (!lock.current) setHidden(y > last && y > 160);
      last = y;
    };
    const onScrollEnd = () => { lock.current = false; };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      clearTimeout(unlockTimer.current);
    };
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && !lock.current && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const ThemeIcon = theme === "dark" ? FaSun : FaMoon;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-3 z-50 sm:top-4"
        animate={{ y: hidden && !open ? -120 : 0 }}
        transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="wrap">
        <nav className="nb-box flex h-14 items-center gap-3 px-2.5 sm:h-16 sm:px-4">
          <a href="#home" onClick={() => go("home")} className="group flex items-center gap-2.5 pr-1 sm:gap-3 sm:pr-2" aria-label="Back to top">
            <span className="fill-ember grid h-10 w-10 place-items-center rounded-lg border-[2.5px] border-line text-[1.2rem] font-extrabold leading-none tracking-[-0.06em] shadow-nb-sm transition-transform duration-300 group-hover:-rotate-12">
              {profile.initials}
            </span>
            <span className="text-base font-extrabold tracking-tight sm:text-lg">
              {profile.firstName.toUpperCase()}
              <span className="text-ember">.</span>
            </span>
          </a>

          <ul className="mx-auto hidden items-center gap-1 lg:flex">
            {navLinks.map(({ id, label }) => (
              <li key={id} className="relative">
                <a
                  href={`#${id}`}
                  onClick={() => go(id)}
                  className={`relative z-10 block rounded-lg px-3.5 py-2 text-[15px] font-semibold transition-colors ${active === id ? "text-[var(--bg)]" : "hover:text-ember"}`}
                >
                  {label}
                </a>
                {active === id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-ink" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
            <span className="nb-chip fill-lav hidden cursor-default md:inline-flex" title="Open to opportunities">
              <span className="pulse-dot" /> OPEN TO WORK
            </span>
            <button onClick={toggle} className="nb-chip w-10 justify-center px-0" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={theme} initial={{ rotate: -90, scale: 0.4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 90, scale: 0.4, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <ThemeIcon size={16} />
                </motion.span>
              </AnimatePresence>
            </button>
            <a href={resume} download="Sankeerth-Gandla-Resume.pdf" className="nb-chip nb-btn-primary hidden sm:inline-flex">
              <FaDownload size={12} /> RESUME
            </a>
            <button onClick={() => setOpen((o) => !o)} className="nb-chip w-10 justify-center px-0 lg:hidden" aria-label="Menu" aria-expanded={open}>
              {open ? <FaTimes size={16} /> : <FaBars size={16} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              className="nb-box mt-2 origin-top overflow-hidden p-2.5 lg:hidden"
              initial={{ opacity: 0, y: -10, scaleY: 0.85 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -10, scaleY: 0.85 }}
              transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <ul className="grid grid-cols-2 gap-1.5">
                {navLinks.map(({ id, label }, i) => (
                  <motion.li key={id} className="relative" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i }}>
                    <motion.a
                      href={`#${id}`}
                      onClick={() => { go(id); setOpen(false); }}
                      whileHover={{ x: 3 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 500, damping: 22 }}
                      className={`group relative z-10 flex items-center justify-between rounded-lg border-2 px-3 py-2 text-[15px] font-bold tracking-tight transition-[color,background-color,border-color,box-shadow] duration-150 ${
                        active === id
                          ? "border-line text-[var(--bg)]"
                          : "border-transparent bg-surface2 hover:border-line hover:bg-surface hover:text-ember hover:shadow-nb-sm"
                      }`}
                    >
                      {label}
                      <FaArrowRight size={11} className="-translate-x-1.5 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100" />
                    </motion.a>
                    {active === id && <motion.span layoutId="mobile-pill" className="absolute inset-0 rounded-lg bg-ink" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                  </motion.li>
                ))}
              </ul>
              <a href={resume} download="Sankeerth-Gandla-Resume.pdf" className="nb-btn nb-btn-primary mt-2.5 w-full py-2.5 text-[15px]">
                <FaDownload size={13} /> Download résumé
              </a>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
};

export default Navbar;
