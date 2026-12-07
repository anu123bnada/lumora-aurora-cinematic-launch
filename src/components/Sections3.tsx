import { useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Check, Zap, BatteryCharging, Sun, ArrowRight } from "lucide-react";
import Phone from "./Phone";
import { PALETTES } from "../lib/shared";

/* ------------------------------ Colors ------------------------------ */
export function Colors({ px, py }: { px: MotionValue<number>; py: MotionValue<number> }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const [idx, setIdx] = useState(2);
  const palette = PALETTES[idx];
  const spin = useMotionValue(0);
  const spinS = useSpring(spin, { stiffness: 55, damping: 14 });
  const rotY = useTransform([px, scrollYProgress, spinS], ([m, s, sp]: number[]) => 168 + m * 26 + (s - 0.5) * 80 + sp);
  const rotX = useTransform(py, (v) => 4 - v * 10);
  const choose = (i: number) => {
    if (i === idx) return;
    setIdx(i);
    spin.set(spin.get() + 360);
  };
  return (
    <section id="colors" ref={ref} className="relative overflow-hidden py-28">
      <motion.div
        key={palette.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, ${palette.glow}55, transparent 65%)` }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <div className="mb-4 text-xs uppercase tracking-[0.4em] text-violet-200/80">Finishes</div>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            Choose your <span className="text-aurora">light.</span>
          </h2>
          <p className="mt-5 max-w-md text-white/60">Four finishes, each hand-polished and sealed with a nano-ceramic coat. Pick one and watch the device turn.</p>
          <div className="mt-8 text-2xl font-semibold">{palette.name}</div>
          <div className="mt-4 flex gap-4">
            {PALETTES.map((p, i) => (
              <button
                key={p.id}
                onClick={() => choose(i)}
                aria-label={p.name}
                className={`glass relative flex h-16 w-16 items-center justify-center rounded-full transition hover:scale-110 ${i === idx ? "ring-2 ring-white" : ""}`}
              >
                <span className="h-10 w-10 rounded-full shadow-[inset_0_2px_4px_rgba(255,255,255,.5)]" style={{ background: p.swatch }} />
                {i === idx && <Check className="absolute h-4 w-4 text-white mix-blend-difference" />}
              </button>
            ))}
          </div>
        </div>

        <div className="order-1 flex h-[470px] items-center justify-center sm:h-[640px] lg:order-2">
          <div className="scale-[.7] sm:scale-100">
            <Phone rotX={rotX} rotY={rotY} palette={palette} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Power ------------------------------ */
export function Power() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const len = useTransform(p, [0.05, 0.75], [0, 1]);
  const pct = useTransform(p, [0.05, 0.75], [0, 100]);
  const pctR = useTransform(pct, (v) => Math.round(v));
  const mins = useTransform(p, [0.05, 0.75], [0, 18]);
  const minsR = useTransform(mins, (v) => Math.round(v));
  const glow = useTransform(p, [0.05, 0.75], [0.15, 0.9]);
  const rot = useTransform(p, [0, 1], [-90, 270]);

  const items = [
    { icon: <Zap className="h-5 w-5" />, t: "120W wired", d: "0 to 100% in 18 minutes." },
    { icon: <BatteryCharging className="h-5 w-5" />, t: "50W wireless", d: "Magnetic alignment, zero fuss." },
    { icon: <Sun className="h-5 w-5" />, t: "2 days", d: "Of real-world, all-screen use." },
  ];

  return (
    <section id="power" ref={ref} className="relative h-[280vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2">
          <div className="relative mx-auto flex h-[300px] w-[300px] items-center justify-center sm:h-[460px] sm:w-[460px]">
            <motion.div style={{ opacity: glow }} className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(126,232,250,.45),transparent_65%)] blur-3xl" />
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90">
              <defs>
                <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#7ee8fa" />
                  <stop offset="0.5" stopColor="#8b7cff" />
                  <stop offset="1" stopColor="#ff7ad9" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="10" />
              {Array.from({ length: 60 }).map((_, i) => (
                <line key={i} x1="100" y1="3" x2="100" y2={i % 5 === 0 ? 10 : 7} stroke="rgba(255,255,255,.25)" strokeWidth="0.6" transform={`rotate(${i * 6} 100 100)`} />
              ))}
              <motion.circle cx="100" cy="100" r="88" fill="none" stroke="url(#pg)" strokeWidth="10" strokeLinecap="round" style={{ pathLength: len }} />
            </svg>
            <motion.div style={{ rotate: rot }} className="absolute inset-[6%] rounded-full border border-dashed border-white/15" />
            <div className="relative text-center">
              <div className="text-7xl font-semibold tabular-nums tracking-tight sm:text-8xl">
                <motion.span>{pctR}</motion.span>
                <span className="text-3xl text-white/50 sm:text-4xl">%</span>
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.3em] text-white/50">
                <motion.span>{minsR}</motion.span> min charge
              </div>
            </div>
          </div>

          <div>
            <div className="mb-4 text-xs uppercase tracking-[0.4em] text-violet-200/80">Power</div>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Full in <span className="text-aurora">eighteen minutes.</span>
            </h2>
            <p className="mt-4 max-w-md text-white/60">A 5,500 mAh silicon-carbon cell charges faster than your coffee brews, and keeps going for two days.</p>
            <div className="mt-8 space-y-3">
              {items.map((it, i) => (
                <PowerItem key={it.t} p={p} i={i} {...it} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PowerItem({ p, i, icon, t, d }: { p: MotionValue<number>; i: number; icon: React.ReactNode; t: string; d: string }) {
  const opacity = useTransform(p, [0.1 + i * 0.12, 0.25 + i * 0.12], [0.15, 1]);
  const x = useTransform(p, [0.1 + i * 0.12, 0.25 + i * 0.12], [40, 0]);
  return (
    <motion.div style={{ opacity, x }} className="glass flex max-w-md items-center gap-4 rounded-2xl p-4">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300/30 to-violet-400/30 ring-1 ring-white/20">{icon}</span>
      <div>
        <div className="font-semibold">{t}</div>
        <div className="text-sm text-white/60">{d}</div>
      </div>
    </motion.div>
  );
}

/* ------------------------------ Pre-order ------------------------------ */
const TIERS = [
  { gb: "256 GB", price: 999, note: "For everyday brilliance" },
  { gb: "512 GB", price: 1199, note: "Most popular", hot: true },
  { gb: "1 TB", price: 1599, note: "For creators & pros" },
];

export function Preorder() {
  const [tier, setTier] = useState(1);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section id="preorder" className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong relative overflow-hidden rounded-[2.5rem] p-6 sm:p-12"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-violet-500/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-cyan-400/25 blur-3xl" />
        <div className="relative">
          <div className="mb-4 text-xs uppercase tracking-[0.4em] text-violet-200/80">Available 28 · 05</div>
          <h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Own the <span className="text-aurora">first light.</span>
          </h2>
          <p className="mt-4 max-w-lg text-white/60">Reserve yours today. Pre-orders include 12 months of Lumora Care+ and free engraving.</p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {TIERS.map((t, i) => (
              <button
                key={t.gb}
                onClick={() => setTier(i)}
                className={`group relative rounded-3xl p-6 text-left transition duration-300 hover:-translate-y-1 ${
                  tier === i ? "bg-white text-black shadow-[0_20px_60px_-10px_rgba(139,124,255,.6)]" : "glass hover:bg-white/10"
                }`}
              >
                {t.hot && (
                  <span className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black">Popular</span>
                )}
                <div className={`text-sm ${tier === i ? "text-black/60" : "text-white/60"}`}>{t.note}</div>
                <div className="mt-6 text-3xl font-semibold">{t.gb}</div>
                <div className="mt-1 text-lg">${t.price.toLocaleString()}</div>
                <div className={`mt-4 text-xs ${tier === i ? "text-black/50" : "text-white/40"}`}>or ${Math.round(t.price / 24)}/mo for 24 months</div>
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes("@")) setDone(true);
            }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            {done ? (
              <div className="flex w-full items-center gap-3 rounded-full bg-emerald-400/15 px-6 py-4 text-emerald-200 ring-1 ring-emerald-300/30">
                <Check className="h-5 w-5" /> You're on the list. Your {TIERS[tier].gb} Aurora One is reserved.
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="glass flex-1 rounded-full px-6 py-4 text-white outline-none placeholder:text-white/40 focus:ring-2 focus:ring-violet-400/70"
                />
                <button className="group flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,255,255,.45)]">
                  Reserve {TIERS[tier].gb}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
              </>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------ Footer ------------------------------ */
export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-sm text-white/50 md:flex-row">
        <div className="flex items-center gap-2 font-semibold tracking-[0.35em] text-white">
          <span className="h-3 w-3 rounded-full bg-gradient-to-br from-cyan-300 via-violet-400 to-fuchsia-400" />
          LUMORA
        </div>
        <div className="flex gap-6">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#camera" className="hover:text-white">Camera</a>
          <a href="#colors" className="hover:text-white">Colors</a>
          <a href="#preorder" className="hover:text-white">Pre-order</a>
        </div>
        <div>© 2026 Lumora Technologies. A concept launch experience.</div>
      </div>
    </footer>
  );
}
