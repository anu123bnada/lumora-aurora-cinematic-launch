import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { LANDSCAPE } from "../lib/shared";

/* ------------------------------ Camera Lab ------------------------------ */
const PRESETS = [0.5, 1, 3, 10, 100];
const toS = (z: number) => Math.log(z / 0.5) / Math.log(200);
const fromS = (s: number) => 0.5 * Math.pow(200, s);

function Lens3D({ px, py, progress }: { px: MotionValue<number>; py: MotionValue<number>; progress: MotionValue<number> }) {
  const rotY = useTransform([px, progress], ([m, s]: number[]) => m * 26 + (s - 0.5) * 70);
  const rotX = useTransform(py, (v) => v * -22);
  const spin = useTransform(progress, [0, 1], [0, 300]);
  const spinR = useTransform(spin, (v) => -v * 1.6);
  const layers = [
    { s: 1, z: 0, bg: "conic-gradient(from 20deg,#e9ebf0,#5a5e68,#c9ccd4,#40434b,#e9ebf0)" },
    { s: 0.88, z: 14, bg: "linear-gradient(145deg,#15171c,#050607)" },
    { s: 0.78, z: 28, bg: "conic-gradient(from 90deg,#222a52,#4a2d7a,#1c3a6a,#2a1a50,#222a52)" },
    { s: 0.6, z: 44, bg: "radial-gradient(circle at 35% 30%,#8fb0ff 0%,#2a3a8a 30%,#0a0d24 70%)" },
    { s: 0.4, z: 60, bg: "radial-gradient(circle at 40% 35%,#6a3cff 0%,#14103a 55%,#02030a 100%)" },
    { s: 0.16, z: 74, bg: "radial-gradient(circle at 35% 30%,#bfe9ff,#1b2a6a 60%,#000)" },
  ];
  return (
    <div className="relative flex h-[340px] items-center justify-center sm:h-[460px]" style={{ perspective: 1200 }}>
      <div className="absolute h-72 w-72 rounded-full bg-violet-500/30 blur-3xl sm:h-96 sm:w-96" />
      <motion.div className="relative h-[250px] w-[250px] sm:h-[340px] sm:w-[340px]" style={{ transformStyle: "preserve-3d", rotateX: rotX, rotateY: rotY }}>
        {/* glass plate */}
        <div
          className="absolute -inset-10 rounded-[3rem]"
          style={{
            transform: "translateZ(-30px)",
            background: "linear-gradient(145deg,rgba(255,255,255,.22),rgba(255,255,255,.04))",
            border: "1px solid rgba(255,255,255,.3)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,.5), 0 40px 80px rgba(0,0,0,.5)",
          }}
        />
        {layers.map((l, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              inset: `${((1 - l.s) / 2) * 100}%`,
              background: l.bg,
              transform: `translateZ(${l.z}px)`,
              boxShadow: i === 0 ? "0 20px 40px rgba(0,0,0,.6)" : "inset 0 0 20px rgba(0,0,0,.6)",
            }}
          />
        ))}
        {/* rotating aperture ring */}
        <motion.div
          className="absolute rounded-full border-2 border-dashed border-cyan-200/50"
          style={{ inset: "10%", transform: "translateZ(36px)", rotate: spinR }}
        />
        <motion.div className="absolute inset-[3%] rounded-full border border-white/40" style={{ transform: "translateZ(10px)", rotate: spin }}>
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
        </motion.div>
        {/* highlight */}
        <div className="absolute left-[28%] top-[24%] h-8 w-16 -rotate-[28deg] rounded-full bg-white/70 blur-md" style={{ transform: "translateZ(90px) rotate(-28deg)" }} />
      </motion.div>
    </div>
  );
}

export function CameraLab({ px, py }: { px: MotionValue<number>; py: MotionValue<number> }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const [s, setS] = useState(0.2);
  const zoom = fromS(s);
  const scale = 1 + s * 4.2;
  return (
    <section id="camera" ref={ref} className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <div className="mb-12 max-w-3xl">
        <div className="mb-4 text-xs uppercase tracking-[0.4em] text-violet-200/80">Camera Lab</div>
        <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          See further. <span className="text-aurora">Feel closer.</span>
        </h2>
        <p className="mt-5 max-w-xl text-white/60">Drag the lens to sense depth, then slide through the zoom range to feel 100× periscope reach.</p>
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Lens3D px={px} py={py} progress={scrollYProgress} />

        <div className="glass-strong rounded-[2rem] p-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-indigo-900 to-slate-900">
            <motion.img
              src={LANDSCAPE}
              alt="Snowy mountain peaks at sunrise"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ transformOrigin: "62% 40%" }}
              animate={{ scale }}
              transition={{ type: "spring", stiffness: 120, damping: 22 }}
              draggable={false}
            />
            {/* HUD */}
            <div className="pointer-events-none absolute inset-4 rounded-xl border border-white/30">
              {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "left-0 bottom-0 border-b-2 border-l-2", "right-0 bottom-0 border-b-2 border-r-2"].map((c) => (
                <span key={c} className={`absolute h-5 w-5 border-white ${c}`} />
              ))}
            </div>
            <div className="pointer-events-none absolute left-6 top-6 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 text-[11px] backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> RAW · 200MP
            </div>
            <div className="pointer-events-none absolute right-6 top-6 rounded-full bg-black/40 px-3 py-1 text-[11px] backdrop-blur">ISO 50 · 1/2000 · f/1.7</div>
            <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-4 py-1.5 text-lg font-semibold tabular-nums backdrop-blur">
              {zoom < 10 ? zoom.toFixed(1) : Math.round(zoom)}×
            </div>
          </div>

          <div className="px-3 pb-3 pt-5">
            <input
              aria-label="Zoom"
              className="zoom w-full"
              type="range"
              min={0}
              max={1}
              step={0.001}
              value={s}
              onChange={(e) => setS(parseFloat(e.target.value))}
            />
            <div className="mt-5 flex justify-between gap-2">
              {PRESETS.map((z) => {
                const active = Math.abs(toS(z) - s) < 0.06;
                return (
                  <button
                    key={z}
                    onClick={() => setS(toS(z))}
                    className={`flex-1 rounded-full px-3 py-2 text-sm font-medium transition ${active ? "bg-white text-black" : "bg-white/10 text-white/80 hover:bg-white/20"}`}
                  >
                    {z}×
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Silicon (exploded chip) ------------------------------ */
const LAYER_LABELS = ["Substrate", "Memory · 16 GB LPDDR6", "Neural Engine", "GPU · 12 cores", "CPU · 8 cores"];

function Layer({ p, i, children }: { p: MotionValue<number>; i: number; label?: string; children: React.ReactNode }) {
  const z = useTransform(p, [0.08, 0.6], [i * 4, i * 78 - 160]);
  return (
    <motion.div className="absolute inset-0" style={{ z, transformStyle: "preserve-3d" }}>
      {children}
    </motion.div>
  );
}

function LegendItem({ p, i }: { p: MotionValue<number>; i: number }) {
  const d = (4 - i) * 0.07;
  const opacity = useTransform(p, [0.2 + d, 0.34 + d], [0.2, 1]);
  const x = useTransform(p, [0.2 + d, 0.34 + d], [-12, 0]);
  return (
    <motion.li style={{ opacity, x }} className="flex items-center gap-3 text-[12px] uppercase tracking-[0.2em] text-white/80">
      <span className="h-px w-8 bg-gradient-to-r from-cyan-300 to-violet-400" />
      {LAYER_LABELS[i]}
    </motion.li>
  );
}

function Stat({ value, suffix, label, p, to, prefix = "" }: { value: MotionValue<number>; suffix: string; label: string; p: MotionValue<number>; to: number; prefix?: string }) {
  void p;
  void to;
  const r = useTransform(value, (v) => Math.round(v));
  return (
    <div className="glass rounded-2xl p-5">
      <div className="text-4xl font-semibold tracking-tight">
        {prefix}
        <motion.span>{r}</motion.span>
        <span className="text-aurora">{suffix}</span>
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-white/50">{label}</div>
    </div>
  );
}

export function Silicon() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const rotZ = useTransform(p, [0, 1], [-48, -28]);
  const rotX = useTransform(p, [0, 0.5, 1], [66, 58, 64]);
  const cpu = useTransform(p, [0.1, 0.6], [0, 45]);
  const gpu = useTransform(p, [0.1, 0.6], [0, 60]);
  const npu = useTransform(p, [0.1, 0.6], [0, 2]);
  const nm = useTransform(p, [0.1, 0.6], [0, 3]);
  const heat = useTransform(p, [0, 1], [0.3, 1]);

  const plate = "absolute inset-0 rounded-3xl";
  return (
    <section id="silicon" ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 sm:px-8 lg:grid-cols-2">
          <div className="relative z-10">
            <div className="mb-4 text-xs uppercase tracking-[0.4em] text-violet-200/80">Silicon</div>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Meet <span className="text-aurora">Helix X2.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm text-white/60 sm:text-base">Scroll to pull the processor apart, layer by layer. Fifteen billion transistors, engineered to disappear into the experience.</p>
            <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
              <Stat value={nm} suffix=" nm" label="Process" p={p} to={3} />
              <Stat value={cpu} suffix="%" label="Faster CPU" p={p} to={45} prefix="+" />
              <Stat value={gpu} suffix="%" label="Faster GPU" p={p} to={60} prefix="+" />
              <Stat value={npu} suffix="×" label="Neural engine" p={p} to={2} />
            </div>
            <ul className="mt-8 hidden space-y-2.5 sm:block">
              {[4, 3, 2, 1, 0].map((i) => (
                <LegendItem key={i} p={p} i={i} />
              ))}
            </ul>
          </div>

          <div className="relative flex h-[380px] items-center justify-center sm:h-[560px]" style={{ perspective: 1400 }}>
            <motion.div style={{ opacity: heat }} className="absolute h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(139,124,255,.5),transparent_65%)] blur-2xl" />
            <motion.div
              className="relative h-[200px] w-[200px] scale-[.8] sm:h-[260px] sm:w-[260px] sm:scale-100"
              style={{ transformStyle: "preserve-3d", rotateX: rotX, rotateZ: rotZ }}
            >
              <Layer p={p} i={0} label="Substrate">
                <div className={plate} style={{ background: "linear-gradient(135deg,#1b1e2b,#0a0b12)", border: "1px solid rgba(255,255,255,.15)", boxShadow: "0 40px 60px rgba(0,0,0,.6)" }}>
                  <div className="absolute inset-3 rounded-2xl opacity-60" style={{ backgroundImage: "repeating-linear-gradient(0deg,rgba(126,232,250,.35) 0 1px,transparent 1px 12px),repeating-linear-gradient(90deg,rgba(126,232,250,.35) 0 1px,transparent 1px 12px)" }} />
                </div>
              </Layer>
              <Layer p={p} i={1} label="Memory · 16 GB LPDDR6">
                <div className={plate} style={{ background: "rgba(40,50,110,.55)", border: "1px solid rgba(160,170,255,.4)", backdropFilter: "none" }}>
                  <div className="absolute inset-4 grid grid-cols-4 gap-2">
                    {Array.from({ length: 16 }).map((_, k) => (
                      <span key={k} className="rounded-md bg-indigo-300/30 ring-1 ring-indigo-200/30" />
                    ))}
                  </div>
                </div>
              </Layer>
              <Layer p={p} i={2} label="Neural Engine">
                <div className={plate} style={{ background: "rgba(90,40,140,.5)", border: "1px solid rgba(220,150,255,.45)" }}>
                  <div className="absolute inset-6 rounded-full border border-fuchsia-200/50" />
                  <div className="absolute inset-12 rounded-full border border-fuchsia-200/50" />
                  <div className="absolute inset-[4.5rem] rounded-full bg-fuchsia-300/60 blur-[2px]" />
                </div>
              </Layer>
              <Layer p={p} i={3} label="GPU · 12 cores">
                <div className={plate} style={{ background: "rgba(20,110,130,.5)", border: "1px solid rgba(130,240,255,.5)" }}>
                  <div className="absolute inset-5 grid grid-cols-4 gap-2">
                    {Array.from({ length: 12 }).map((_, k) => (
                      <span key={k} className="rounded bg-cyan-200/50" />
                    ))}
                  </div>
                </div>
              </Layer>
              <Layer p={p} i={4} label="CPU · 8 cores">
                <div
                  className={`${plate} flex items-center justify-center`}
                  style={{ background: "linear-gradient(135deg,rgba(255,255,255,.35),rgba(255,255,255,.08))", border: "1px solid rgba(255,255,255,.6)", boxShadow: "0 0 60px rgba(139,124,255,.6)" }}
                >
                  <div className="text-center">
                    <div className="text-3xl font-black tracking-widest text-white/90 sm:text-4xl">X2</div>
                    <div className="text-[9px] uppercase tracking-[0.4em] text-white/70">Lumora</div>
                  </div>
                </div>
              </Layer>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
