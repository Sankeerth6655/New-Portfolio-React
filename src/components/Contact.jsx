import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaMapMarkerAlt, FaLinkedinIn, FaGithub, FaCopy, FaCheck, FaPaperPlane, FaArrowRight } from "react-icons/fa";
import { profile } from "../data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui/Motion";

const WEB3FORMS_KEY = "3a5064b1-7afa-43a9-9147-b80b41da0f46";

const links = [
  { icon: FaLinkedinIn, label: "LinkedIn", value: "sankeerthgandla", href: profile.linkedin },
  { icon: FaGithub, label: "GitHub", value: "Sankeerth6655", href: profile.github },
  { icon: FaMapMarkerAlt, label: "Location", value: profile.location },
];

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard unavailable */ }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_KEY);
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      }).then((r) => r.json());
      if (res.success) { setStatus("sent"); form.reset(); } else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact">
      <SectionHeading title="Let’s build" highlight="something." />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
        <div className="grid content-start gap-6">
          <Reveal>
            <div className="nb-box fill-ember relative overflow-hidden p-6 sm:p-8">
              <motion.span
                className="absolute -right-6 -top-6 text-[9rem] leading-none opacity-20"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                aria-hidden
              >
                ✦
              </motion.span>
              <p className="font-mono text-xs font-bold tracking-[0.16em]">GOT A ROLE, PROJECT OR IDEA?</p>
              <p className="mt-3 text-[clamp(1.6rem,2.5vw,2.2rem)] font-extrabold leading-[1] tracking-[-0.04em]">
                My inbox is always open. Let&apos;s talk.
              </p>
              <button onClick={copyEmail} className="nb-btn mt-6 max-w-full border-[#121212] bg-[#FFFBF7] text-[#121212]" style={{ boxShadow: "4px 4px 0 #121212" }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={copied ? "y" : "n"} className="flex items-center gap-2" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.15 }}>
                    {copied ? <><FaCheck /> Copied!</> : <><FaCopy className="shrink-0" /> <span className="min-w-0 [overflow-wrap:anywhere] whitespace-normal">{profile.email}</span></>}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {links.map(({ icon: Icon, label, value, href }, i) => {
              const inner = (
                <>
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg border-[2.5px] border-line text-[#121212] ${["bg-lav", "bg-apricot", "bg-ember"][i]}`}><Icon /></span>
                  <span className="min-w-0">
                    <span className="nb-label block">{label}</span>
                    <span className="block font-bold leading-tight [overflow-wrap:anywhere]">{value}</span>
                  </span>
                </>
              );
              return (
                <Reveal key={label} delay={i * 0.06} className={i === links.length - 1 ? "sm:col-span-2" : ""}>
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="nb-box nb-lift flex h-full items-center gap-3 p-4">{inner}</a>
                  ) : (
                    <div className="nb-box flex h-full items-center gap-3 p-4">{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="nb-box relative overflow-hidden">
            <div className="flex items-center justify-between border-b-[2.5px] border-line bg-surface2 px-5 py-3">
              <span className="font-mono text-xs font-bold tracking-[0.12em]">NEW MESSAGE</span>
              <span className="font-mono text-xs text-muted">→ {profile.firstName.toLowerCase()}</span>
            </div>

            <form onSubmit={onSubmit} className="grid gap-4 p-5 sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="nb-label">Your name</span>
                  <input type="text" name="name" placeholder="What should I call you?" className="nb-input" required />
                </label>
                <label className="grid gap-2">
                  <span className="nb-label">Email</span>
                  <input type="email" name="email" placeholder="Where can I reply?" className="nb-input" required />
                </label>
              </div>
              <label className="grid gap-2">
                <span className="nb-label">Subject</span>
                <input type="text" name="subject" placeholder="A role, a project, or a quick hello" className="nb-input" />
              </label>
              <label className="grid gap-2">
                <span className="nb-label">Message</span>
                <textarea name="message" rows={4} placeholder="Tell me about the idea, the team and the timeline…" className="nb-input resize-none" required />
              </label>
              <button type="submit" disabled={status === "sending"} className="nb-btn nb-btn-primary group w-full disabled:cursor-wait disabled:opacity-80">
                {status === "sending" ? (
                  <>
                    <motion.span className="h-4 w-4 rounded-full border-[3px] border-[#121212] border-t-transparent" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
                    Sending…
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1" /> Send message
                  </>
                )}
              </button>
              {status === "error" && <p className="font-mono text-sm font-bold text-ember">Something went wrong. Please email me directly.</p>}
            </form>

            <AnimatePresence>
              {status === "sent" && (
                <motion.div
                  className="absolute inset-0 grid place-items-center bg-surface p-8 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div>
                    <motion.div
                      className="fill-ember mx-auto grid h-20 w-20 place-items-center rounded-2xl border-[2.5px] border-line shadow-nb"
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: -6 }}
                      transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.1 }}
                    >
                      <FaCheck size={32} />
                    </motion.div>
                    <h3 className="mt-6 text-4xl font-extrabold tracking-[-0.04em]">Message sent!</h3>
                    <p className="mt-2 text-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                    <button onClick={() => setStatus("idle")} className="nb-btn mt-6">Send another <FaArrowRight /></button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};

export default Contact;
