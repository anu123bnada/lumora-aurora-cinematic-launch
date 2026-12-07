import { motion, useTransform, type MotionValue } from "framer-motion";

export default function Ambient({ px, py }: { px: MotionValue<number>; py: MotionValue<number> }) {
  const gx = useTransform(px, (v) => `${(v + 1) * 50}%`);
  const gy = useTransform(py, (v) => `${(v + 1) * 50}%`);
  const bg = useTransform([gx, gy], ([x, y]: string[]) => `radial-gradient(520px circle at ${x} ${y}, rgba(139,124,255,0.13), transparent 60%)`);
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04050a]">
      <div className="blob left-[-10%] top-[-10%] h-[55vw] w-[55vw] bg-violet-600/30" style={{ animation: "drift-a 22s ease-in-out infinite" }} />
      <div className="blob right-[-15%] top-[20%] h-[50vw] w-[50vw] bg-cyan-500/20" style={{ animation: "drift-b 26s ease-in-out infinite" }} />
      <div className="blob bottom-[-20%] left-[15%] h-[45vw] w-[45vw] bg-fuchsia-600/20" style={{ animation: "drift-c 30s ease-in-out infinite" }} />
      <motion.div className="absolute inset-0" style={{ background: bg }} />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at 50% 30%,#000 0%,transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 30%,#000 0%,transparent 70%)",
        }}
      />
    </div>
  );
}
