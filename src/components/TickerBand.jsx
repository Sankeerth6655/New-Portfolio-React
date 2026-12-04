import { Marquee } from "./ui/Motion";

const WORDS = ["FULL STACK", "NEXT.JS", "NESTJS", "MULTI-TENANT SAAS", "TYPESCRIPT", "POSTGRESQL", "AWS", "AI INTEGRATIONS", "REST APIS", "PRISMA"];

const TickerBand = ({ reverse = false, tilt = "-rotate-1" }) => (
  <div className={`relative z-10 -mx-4 my-6 ${tilt}`}>
    <div className="border-y-[2.5px] border-line bg-ink py-3.5 text-[var(--bg)]">
      <Marquee duration={34} reverse={reverse} gap="2rem">
        {WORDS.map((w) => (
          <span key={w} className="flex items-center gap-8 font-mono text-sm font-bold tracking-[0.16em] sm:text-base">
            <span className="text-ember">✦</span> {w}
          </span>
        ))}
      </Marquee>
    </div>
  </div>
);

export default TickerBand;
