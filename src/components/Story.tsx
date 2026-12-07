import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Aperture, Gem, MonitorSmartphone, ChevronDown } from "lucide-react";
import Phone from "./Phone";

const T = [0, 0.1, 0.22, 0.4, 0.5, 0.62, 0.72, 1];

function Chip({
  children,
  className,
  depth,
  px,
  py,
  fade,
}: {
  children: React.ReactNode;
  className: string;
  depth: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
  fade: MotionValue<number>;
}) {
  const x = useTransform(px, (v) => v * depth);
  const y = useTransform(py, (v) => v * depth);
  return (
    <motion.div style={{ x, y, opacity: fade }} className={`absolute ${className}`}>
      <div className="float-y glass rounded-2xl px-4 py-3 text-left">{children}</div>
    </motion.div>
  );
}

function Panel({
  progress,
  range,
  side,
  icon,
  eyebrow,
  title,
  body,
  stats,
}: {
  progress: MotionValue<number>;
  range: [number, number, number, number];
  side: "left" | "right";
  icon: React.ReactNode;
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  stats: { v: string; l: string }[];
}) {
  const opacity = useTransform(progress, range, [0, 1, 1, range[3] >= 1 ? 1 : 0]);
  const y = useTransform(progress, range, [50, 0, 0, range[3] >= 1 ? 0 : -50]);
  const blur = useTransform(progress, range, [12, 0, 0, range[3] >= 1 ? 0 : 12]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  const pos = side === "left" ? "lg:left-[6vw]" : "lg:right-[6vw]";
  return (
    <motion.div
      style={{ opacity, y, filter }}
      className={`pointer-events-none absolute inset-x-4 bottom-6 lg:inset-x-auto lg:bottom-auto lg:top-1/2 lg:-mt-52 lg:w-[460px] ${pos}`}
    >
      <div className="glass-strong rounded-[2rem] p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-violet-200">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white">{icon}</span>
          {eyebrow}
        </div>
        <h2 className="text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
        <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">{body}</p>
        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
          {stats.map((s) => (
            <div key={s.l}>
              <div className="text-xl font-semibold sm:text-2xl">{s.v}</div>
              <div className="text-[11px] uppercase tracking-wider text-white/50">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Story({ px, py }: { px: MotionValue<number>; py: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const baseY = useTransform(p, T, [-16, -16, 165, 170, 236, 240, 345, 360]);
  const baseX = useTransform(p, T, [6, 6, -8, -8, 12, 12, -4, 0]);
  const rotY = useTransform([baseY, px], ([a, m]: number[]) => a + m * 14);
  const rotX = useTransform([baseX, py], ([a, m]: number[]) => a - m * 9);
  const shift = useTransform(p, T, [0, 0, 22, 22, -22, -22, 22, 22]);
  const x = useTransform(shift, (v) => `calc(${v} * var(--sx))`);
  const scale = useTransform(p, T, [1, 1, 1.06, 1.06, 1.1, 1.1, 1, 1]);

  // hero
  const heroFade = useTransform(p, [0, 0.07, 0.12], [1, 1, 0]);
  const titleY = useTransform(p, [0, 0.12], [0, -120]);
  const titleScale = useTransform(p, [0, 0.12], [1, 1.25]);
  const hint = useTransform(p, [0, 0.04], [1, 0]);

  // glow behind phone
  const glow = useTransform(p, [0, 0.3, 0.55, 0.8, 1], [0.5, 0.9, 0.6, 1, 0.8]);
  const glowScale = useTransform(p, [0, 1], [0.9, 1.4]);

  // ring of light
  const ringRot = useTransform(p, [0, 1], [0, 220]);

  const tx = useTransform(px, (v) => v * -30);
  const ty = useTransform(py, (v) => v * -18);
  const titleYY = useTransform([titleY, ty], ([a, b]: number[]) => a + b);

  return (
    <section id="top" ref={ref} className="relative h-[520vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* giant outlined title behind the device */}
        <motion.div style={{ opacity: heroFade, y: titleYY, scale: titleScale, x: tx }} className="absolute inset-x-0 top-[18%] select-none text-center lg:top-[14%]">
          <div className="text-[27vw] font-black leading-none tracking-tighter text-outline lg:text-[19vw]">AURORA</div>
        </motion.div>

        <motion.div style={{ opacity: heroFade }} className="absolute inset-x-0 top-24 z-10 text-center sm:top-28">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-white/80">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-300" style={{ animation: "pulse-ring 1.8s ease-out infinite" }} />
              <span className="relative h-2 w-2 rounded-full bg-emerald-300" />
            </span>
            Pre-orders open now
          </span>
        </motion.div>

        {/* orbit ring */}
        <motion.div
          style={{ rotate: ringRot, opacity: glow, scale: glowScale }}
          className="absolute h-[560px] w-[560px] rounded-full border border-white/10 sm:h-[760px] sm:w-[760px]"
        >
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_30px_8px_rgba(126,232,250,.7)]" />
          <span className="absolute bottom-[14%] right-[6%] h-2 w-2 rounded-full bg-fuchsia-300 shadow-[0_0_24px_6px_rgba(255,122,217,.7)]" />
        </motion.div>
        <motion.div
          style={{ opacity: glow, scale: glowScale, x }}
          className="absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,124,255,.55),rgba(126,232,250,.12)_55%,transparent_70%)] blur-2xl"
        />

        {/* THE PHONE */}
        <motion.div style={{ x, scale }} className="relative z-10 origin-center scale-[.55] sm:scale-[.75] lg:scale-100">
          <div className="-translate-y-20 sm:-translate-y-8 lg:translate-y-4">
            <Phone rotX={rotX} rotY={rotY} />
            {/* floor reflection / shadow */}
            <div className="mx-auto -mt-2 h-8 w-[240px] rounded-[50%] bg-black/70 blur-xl" />
          </div>
        </motion.div>

        {/* floating glass chips (hero) */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-0 w-0 md:block">
          <Chip px={px} py={py} depth={34} fade={heroFade} className="-left-[430px] -top-[200px]">
            <div className="text-2xl font-semibold">200<span className="text-sm text-white/60"> MP</span></div>
            <div className="text-[11px] uppercase tracking-wider text-white/50">Periscope</div>
          </Chip>
          <Chip px={px} py={py} depth={-28} fade={heroFade} className="left-[240px] -top-[240px]">
            <div className="text-2xl font-semibold">3<span className="text-sm text-white/60"> nm</span></div>
            <div className="text-[11px] uppercase tracking-wider text-white/50">Helix X2</div>
          </Chip>
          <Chip px={px} py={py} depth={-44} fade={heroFade} className="-left-[400px] top-[110px]">
            <div className="text-2xl font-semibold">Grade 5</div>
            <div className="text-[11px] uppercase tracking-wider text-white/50">Titanium</div>
          </Chip>
          <Chip px={px} py={py} depth={40} fade={heroFade} className="left-[250px] top-[90px]">
            <div className="text-2xl font-semibold">4,500<span className="text-sm text-white/60"> nits</span></div>
            <div className="text-[11px] uppercase tracking-wider text-white/50">Peak brightness</div>
          </Chip>
        </div>

        {/* hero copy */}
        <motion.div style={{ opacity: heroFade }} className="absolute inset-x-0 bottom-20 z-20 px-6 text-center sm:bottom-24">
          <h1 className="mx-auto max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
            The future, <span className="text-aurora">unfolded in light.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/60 sm:text-base">Lumora Aurora One. Titanium. Intelligence. Obsession.</p>
        </motion.div>
        <motion.div style={{ opacity: hint }} className="absolute bottom-5 z-20 flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.3em] text-white/50">
          Scroll
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.div>

        {/* stage panels */}
        <Panel
          progress={p}
          range={[0.16, 0.22, 0.38, 0.44]}
          side="left"
          icon={<Aperture className="h-4 w-4" />}
          eyebrow="Imaging"
          title={<>A lens array <span className="text-aurora">carved from glass.</span></>}
          body="Three sapphire-coated optics and a 200 MP periscope telephoto, fused by the Helix imaging engine. Night turns to day without a tripod."
          stats={[
            { v: "200MP", l: "Main" },
            { v: "10×", l: "Optical" },
            { v: "8K", l: "Video" },
          ]}
        />
        <Panel
          progress={p}
          range={[0.46, 0.52, 0.6, 0.68]}
          side="right"
          icon={<Gem className="h-4 w-4" />}
          eyebrow="Materials"
          title={<>Forged titanium. <span className="text-aurora">Feather light.</span></>}
          body="A grade-5 titanium rim, machined from a single billet and finished with a nano-textured PVD coating. 7.4 mm thin, 187 g, unmistakably premium."
          stats={[
            { v: "7.4mm", l: "Thin" },
            { v: "187g", l: "Weight" },
            { v: "IP69", l: "Sealed" },
          ]}
        />
        <Panel
          progress={p}
          range={[0.74, 0.8, 0.99, 1]}
          side="left"
          icon={<MonitorSmartphone className="h-4 w-4" />}
          eyebrow="Display"
          title={<>Light, <span className="text-aurora">perfected.</span></>}
          body="A 6.9-inch Quantum LTPO panel that hits 4,500 nits, adapts from 1 to 144 Hz, and wraps in Ceramic Shield glass four times tougher than before."
          stats={[
            { v: "4,500", l: "Nits" },
            { v: "144Hz", l: "Adaptive" },
            { v: "6.9″", l: "Quantum" },
          ]}
        />
      </div>
    </section>
  );
}
