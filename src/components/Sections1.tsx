import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { BrainCircuit, Cpu, Lock, MonitorSmartphone, Satellite, Waves } from "lucide-react";
import { useSpotlight } from "../lib/shared";

/* ------------------------------ Manifesto ------------------------------ */
const WORDS = "Every great device begins with a question. What if a phone could disappear into your life, and leave only light behind?".split(" ");

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const s = (i / n) * 0.8;
  const opacity = useTransform(p, [s, s + 0.09], [0.12, 1]);
  const y = useTransform(p, [s, s + 0.09], [10, 0]);
  const hl = i >= n - 7;
  return (
    <motion.span style={{ opacity, y }} className={`mr-[0.28em] inline-block ${hl ? "text-aurora" : ""}`}>
      {w}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 100, damping: 26 });
  const lineW = useTransform(p, [0, 1], ["0%", "100%"]);
  return (
    <section ref={ref} className="relative h-[240vh]">
      <div className="sticky top-0 flex h-screen items-center px-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-xs uppercase tracking-[0.4em] text-violet-200/80">The Idea</div>
          <p className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            {WORDS.map((w, i) => (
              <Word key={i} w={w} i={i} n={WORDS.length} p={p} />
            ))}
          </p>
          <div className="mt-12 h-px w-full bg-white/10">
            <motion.div className="h-px bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400" style={{ width: lineW }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Marquee ------------------------------ */
const TICKER = ["Quantum LTPO Display", "Helix X2 · 3nm", "200MP Periscope", "Grade-5 Titanium", "Satellite 5G", "18-min Charge", "Aurora AI", "IP69 Sealed"];
export function Marquee() {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-5 backdrop-blur-sm">
      <div className="marquee flex w-max gap-12 whitespace-nowrap text-sm uppercase tracking-[0.3em] text-white/50">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ Features ------------------------------ */
function TiltCard({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const { ref, onPointerMove } = useSpotlight<HTMLDivElement>();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  return (
    <motion.div
      ref={ref}
      onPointerMove={(e) => {
        onPointerMove(e);
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`glass spot rounded-[2rem] p-7 ${className}`}
    >
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

function Tag({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
      {icon}
      {children}
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <div className="mb-14 max-w-2xl">
        <div className="mb-4 text-xs uppercase tracking-[0.4em] text-violet-200/80">Everything, reimagined</div>
        <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          Six breakthroughs. <span className="text-aurora">One object.</span>
        </h2>
      </div>

      <div className="grid auto-rows-[minmax(250px,auto)] grid-cols-1 gap-5 md:grid-cols-3">
        {/* display */}
        <TiltCard className="md:col-span-2">
          <Tag icon={<MonitorSmartphone className="h-3.5 w-3.5" />}>Quantum Display</Tag>
          <h3 className="max-w-md text-3xl font-semibold tracking-tight">Brighter than the sun on a mountaintop.</h3>
          <p className="mt-2 max-w-md text-sm text-white/60">4,500 nits peak. 1–144 Hz LTPO. Anti-reflective nano-glass that makes reflections vanish.</p>
          <div className="relative mt-6 flex-1 overflow-hidden rounded-2xl border border-white/10">
            <div className="absolute inset-0 bg-[conic-gradient(from_180deg_at_30%_110%,#7ee8fa,#8b7cff,#ff7ad9,#ffd36b,#7ee8fa)] opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute inset-x-5 bottom-4 flex items-end justify-between">
              {[40, 62, 48, 80, 55, 92, 70, 100, 76, 64, 88, 52, 70, 96].map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ height: 6 }}
                  whileInView={{ height: h * 0.8 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.8 }}
                  className="w-[5%] rounded-t bg-white/80"
                />
              ))}
            </div>
            <div className="absolute right-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs backdrop-blur">HDR · 4,500 nits</div>
          </div>
        </TiltCard>

        {/* chip */}
        <TiltCard>
          <Tag icon={<Cpu className="h-3.5 w-3.5" />}>Helix X2</Tag>
          <h3 className="text-2xl font-semibold tracking-tight">3 nm. 45% faster.</h3>
          <p className="mt-2 text-sm text-white/60">Desktop-class performance with a thermal envelope that stays cool under 3D load.</p>
          <div className="mt-auto grid grid-cols-6 gap-1.5 pt-6">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: (i % 6) * 0.15 + Math.floor(i / 6) * 0.2 }}
                className="aspect-square rounded-md bg-gradient-to-br from-cyan-300 to-violet-500"
              />
            ))}
          </div>
        </TiltCard>

        {/* AI */}
        <TiltCard>
          <Tag icon={<BrainCircuit className="h-3.5 w-3.5" />}>Aurora AI</Tag>
          <h3 className="text-2xl font-semibold tracking-tight">Intelligence that lives on-device.</h3>
          <div className="mt-auto space-y-2 pt-6 text-[13px]">
            <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-white/15 px-3 py-2">Summarise my morning</div>
            <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-gradient-to-br from-violet-500/50 to-cyan-400/30 px-3 py-2">
              3 meetings, 1 flight at 14:10. Gate B22. Leave by 11:40.
            </div>
          </div>
        </TiltCard>

        {/* satellite */}
        <TiltCard>
          <Tag icon={<Satellite className="h-3.5 w-3.5" />}>Satellite 5G</Tag>
          <h3 className="text-2xl font-semibold tracking-tight">Connected beyond coverage.</h3>
          <div className="relative mx-auto mt-auto flex h-36 w-36 items-center justify-center pt-6">
            {[1, 0.72, 0.44].map((s) => (
              <span key={s} className="absolute rounded-full border border-white/20" style={{ width: `${s * 100}%`, height: `${s * 100}%` }} />
            ))}
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute h-full w-full">
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_20px_6px_rgba(126,232,250,.7)]" />
            </motion.span>
            <span className="h-3 w-3 rounded-full bg-white" />
          </div>
        </TiltCard>

        {/* privacy */}
        <TiltCard>
          <Tag icon={<Lock className="h-3.5 w-3.5" />}>Vault</Tag>
          <h3 className="text-2xl font-semibold tracking-tight">Private by architecture.</h3>
          <p className="mt-2 text-sm text-white/60">A dedicated secure enclave and ultrasonic 3D fingerprint keep what's yours, yours.</p>
          <div className="mt-auto flex items-center gap-3 pt-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-300/30 to-cyan-300/20 ring-1 ring-white/20">
              <Lock className="h-6 w-6 text-emerald-200" />
            </div>
            <div className="text-xs text-white/60">
              <div className="text-sm font-semibold text-white">End-to-end encrypted</div>
              Zero data leaves the device
            </div>
          </div>
        </TiltCard>

        {/* sound */}
        <TiltCard className="md:col-span-2">
          <Tag icon={<Waves className="h-3.5 w-3.5" />}>Spatial Audio</Tag>
          <h3 className="max-w-md text-3xl font-semibold tracking-tight">Sound that has a shape.</h3>
          <p className="mt-2 max-w-md text-sm text-white/60">Dual stereo speakers tuned with head-tracked spatial audio and a haptic engine you can actually feel.</p>
          <div className="mt-auto flex h-24 items-center justify-between gap-[3px] pt-4">
            {Array.from({ length: 56 }).map((_, i) => (
              <motion.span
                key={i}
                animate={{ height: [10, 20 + Math.abs(Math.sin(i * 0.7)) * 60, 10] }}
                transition={{ duration: 1.6 + (i % 5) * 0.15, repeat: Infinity, delay: i * 0.03, ease: "easeInOut" }}
                className="w-[2px] flex-1 rounded-full bg-gradient-to-t from-violet-400 to-cyan-300"
              />
            ))}
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
