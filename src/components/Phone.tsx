import { motion, useTransform, type MotionValue } from "framer-motion";
import { useState } from "react";
import { PALETTES, WALLPAPER, type Palette } from "../lib/shared";

const W = 280;
const H = 590;
const D = 30;
const R = 48;
const SLICES = 15;

function hexToRgb(h: string) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(a: string, b: string, t: number) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
}

type Props = {
  rotX: MotionValue<number>;
  rotY: MotionValue<number>;
  palette?: Palette;
  className?: string;
};

export default function Phone({ rotX, rotY, palette = PALETTES[0], className }: Props) {
  const [imgOk, setImgOk] = useState(true);
  const rimDark = palette.rim[0];
  const rimLight = palette.rim[1];

  // moving specular sheen driven by rotation
  const sheen = useTransform(rotY, (v) => `${50 + Math.sin((v * Math.PI) / 180) * 70}% 0%`);
  const sheenBack = useTransform(rotY, (v) => `${50 - Math.sin((v * Math.PI) / 180) * 70}% 0%`);

  return (
    <div className={className} style={{ perspective: 1900, width: W, height: H }}>
      <motion.div
        style={{
          width: W,
          height: H,
          position: "relative",
          transformStyle: "preserve-3d",
          rotateX: rotX,
          rotateY: rotY,
        }}
      >
        {/* extruded rim: stacked rounded slices shaded like a cylinder */}
        {Array.from({ length: SLICES }).map((_, i) => {
          const t = i / (SLICES - 1);
          const z = (t - 0.5) * (D - 2);
          const shade = 1 - Math.abs(t * 2 - 1) ** 1.6;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: R,
                background: mix(rimDark, rimLight, 0.2 + shade * 0.8),
                transform: `translateZ(${z}px)`,
              }}
            />
          );
        })}

        {/* side buttons (thin plates facing outward) */}
        {[
          { side: "right", top: 150, h: 84 },
          { side: "left", top: 118, h: 34 },
          { side: "left", top: 172, h: 54 },
          { side: "left", top: 238, h: 54 },
        ].map((b, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: b.top,
              left: (b.side === "right" ? W + 2 : -2) - 4,
              width: 8,
              height: b.h,
              borderRadius: 3,
              background: mix(rimDark, rimLight, 0.75),
              transform: `rotateY(90deg)`,
            }}
          />
        ))}

        {/* FRONT */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: R,
            background: "#020203",
            padding: 8,
            transform: `translateZ(${D / 2}px)`,
            backfaceVisibility: "hidden",
            boxShadow: `inset 0 0 0 1.5px ${rimLight}55`,
          }}
        >
          <div
            style={{ borderRadius: R - 8, width: "100%", height: "100%", overflow: "hidden", position: "relative", background: "#0b0d1a" }}
          >
            {/* wallpaper */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 70% at 20% 10%,#2cf0c0 0%,transparent 55%),radial-gradient(90% 70% at 90% 40%,#8b5cff 0%,transparent 60%),linear-gradient(180deg,#0a1030,#050816)",
              }}
            />
            {imgOk && (
              <img
                src={WALLPAPER}
                alt=""
                onError={() => setImgOk(false)}
                className="wall-shift absolute inset-0 h-full w-full object-cover"
                draggable={false}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/55" />

            {/* dynamic island */}
            <div className="absolute left-1/2 top-3 flex h-[26px] w-[88px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[radial-gradient(circle,#3b4a8a,#0b0f24)]" />
            </div>
            {/* status */}
            <div className="absolute left-6 top-[15px] text-[11px] font-semibold text-white">9:41</div>
            <div className="absolute right-6 top-[17px] flex items-center gap-1">
              <span className="h-[7px] w-3 rounded-sm bg-white/90" />
              <span className="h-[8px] w-[18px] rounded-[3px] border border-white/80 p-[1px]">
                <span className="block h-full w-4/5 rounded-[1px] bg-white" />
              </span>
            </div>

            {/* lock screen */}
            <div className="absolute inset-x-0 top-16 text-center text-white">
              <div className="text-[13px] font-medium tracking-wide text-white/80">Thursday, 14 May</div>
              <div className="-mt-1 text-[76px] font-semibold leading-none tracking-tight">9:41</div>
            </div>

            <div className="glass absolute inset-x-4 top-[250px] rounded-3xl p-3 text-white">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-cyan-300 via-violet-400 to-fuchsia-400" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12px] font-semibold">Northern Drift</div>
                  <div className="truncate text-[10px] text-white/60">Lumora Sessions</div>
                </div>
                <div className="flex gap-[3px]">
                  {[10, 18, 12, 20, 8].map((h, i) => (
                    <span key={i} className="w-[3px] rounded-full bg-white/80" style={{ height: h }} />
                  ))}
                </div>
              </div>
              <div className="mt-3 h-1 rounded-full bg-white/20">
                <div className="h-full w-2/5 rounded-full bg-white" />
              </div>
            </div>
            <div className="absolute inset-x-4 top-[345px] grid grid-cols-2 gap-3">
              <div className="glass rounded-3xl p-3 text-white">
                <div className="text-[10px] uppercase tracking-wider text-white/60">Battery</div>
                <div className="text-2xl font-semibold">98%</div>
                <div className="mt-1 h-1 rounded-full bg-white/20">
                  <div className="h-full w-[98%] rounded-full bg-emerald-300" />
                </div>
              </div>
              <div className="glass rounded-3xl p-3 text-white">
                <div className="text-[10px] uppercase tracking-wider text-white/60">Aurora AI</div>
                <div className="text-[13px] font-semibold leading-tight">Your day, summarised</div>
                <div className="mt-1 text-[10px] text-cyan-200">3 insights</div>
              </div>
            </div>

            {/* bottom */}
            <div className="absolute inset-x-0 bottom-[22px] flex justify-between px-9">
              {["M10 3v5l3 3", "M4 7h16M4 12h16M4 17h10"].map((d, i) => (
                <span key={i} className="glass flex h-10 w-10 items-center justify-center rounded-full">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
                    <path d={d} />
                  </svg>
                </span>
              ))}
            </div>
            <div className="absolute bottom-2 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-white/80" />

            {/* glare */}
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{
                background: "linear-gradient(115deg,transparent 35%,rgba(255,255,255,0.22) 48%,transparent 60%)",
                backgroundSize: "300% 100%",
                backgroundPosition: sheen,
                mixBlendMode: "screen",
              }}
            />
          </div>
        </div>

        {/* BACK */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: R,
            background: palette.back,
            transform: `translateZ(${-D / 2}px) rotateY(180deg)`,
            backfaceVisibility: "hidden",
            transformStyle: "preserve-3d",
            boxShadow: `inset 0 0 0 1.5px ${rimLight}66, inset 0 0 40px rgba(0,0,0,.25)`,
          }}
        >
          {/* frosted texture */}
          <div
            className="absolute inset-0"
            style={{
              borderRadius: R,
              background:
                "radial-gradient(120% 60% at 30% 0%,rgba(255,255,255,.28),transparent 60%),repeating-linear-gradient(115deg,rgba(255,255,255,.03) 0 2px,transparent 2px 5px)",
            }}
          />
          <motion.div
            className="pointer-events-none absolute inset-0"
            style={{
              borderRadius: R,
              background: "linear-gradient(115deg,transparent 35%,rgba(255,255,255,0.35) 48%,transparent 60%)",
              backgroundSize: "300% 100%",
              backgroundPosition: sheenBack,
            }}
          />

          {/* camera island */}
          <div
            style={{
              position: "absolute",
              left: 18,
              top: 18,
              width: 150,
              height: 150,
              borderRadius: 38,
              transformStyle: "preserve-3d",
              transform: "translateZ(3px)",
              background: "linear-gradient(145deg,rgba(255,255,255,.35),rgba(255,255,255,.08))",
              border: "1px solid rgba(255,255,255,.4)",
              boxShadow: "0 12px 30px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.6)",
            }}
          >
            {[
              { x: 12, y: 12 },
              { x: 78, y: 12 },
              { x: 45, y: 78 },
            ].map((l, i) => (
              <div key={i} style={{ position: "absolute", left: l.x, top: l.y, width: 62, height: 62, transformStyle: "preserve-3d", transform: "translateZ(4px)" }}>
                <Lens />
              </div>
            ))}
            <div style={{ position: "absolute", right: 16, bottom: 20, width: 22, height: 22, borderRadius: 99, background: "radial-gradient(circle at 35% 30%,#fff7d6,#ffd36b 60%,#a8741c)", transform: "translateZ(2px)" }} />
            <div style={{ position: "absolute", right: 20, bottom: 58, width: 12, height: 12, borderRadius: 99, background: "#0a0a10", boxShadow: "inset 0 0 0 2px rgba(255,255,255,.35)", transform: "translateZ(2px)" }} />
          </div>

          <div className="absolute inset-x-0 bottom-14 text-center text-[15px] font-semibold uppercase tracking-[0.5em] text-white/70" style={{ transform: "translateZ(1px)" }}>
            Lumora
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Lens() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", transformStyle: "preserve-3d" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 99, background: "linear-gradient(145deg,#d8dbe2,#3a3d44)", boxShadow: "0 4px 10px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", inset: 4, borderRadius: 99, background: "#08090c", transform: "translateZ(2px)" }} />
      <div style={{ position: "absolute", inset: 9, borderRadius: 99, background: "conic-gradient(from 200deg,#14172b,#2a3b78,#14172b,#4b2a78,#14172b)", transform: "translateZ(3px)" }} />
      <div style={{ position: "absolute", inset: 16, borderRadius: 99, background: "radial-gradient(circle at 35% 30%,#7fa0ff 0%,#1a2150 40%,#05060d 75%)", transform: "translateZ(4px)" }} />
      <div style={{ position: "absolute", left: 20, top: 17, width: 12, height: 7, borderRadius: 99, background: "rgba(255,255,255,.7)", filter: "blur(1.5px)", transform: "translateZ(6px) rotate(-25deg)" }} />
    </div>
  );
}
