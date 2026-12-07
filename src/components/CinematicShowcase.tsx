import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Scan, Shield, Sparkles } from "lucide-react";
import Phone from "./Phone";

export default function CinematicShowcase() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 75, damping: 22, mass: 0.45 });
  const rotateY = useTransform(progress, [0, 0.22, 0.52, 0.78, 1], [-28, 18, 188, 350, 390]);
  const rotateX = useTransform(progress, [0, 0.5, 1], [9, -8, 5]);
  const scale = useTransform(progress, [0, 0.2, 0.55, 0.82, 1], [0.82, 1, 1.08, 0.96, 0.82]);
  const phoneY = useTransform(progress, [0, 0.5, 1], [75, -10, -75]);
  const glowOpacity = useTransform(progress, [0, 0.3, 0.7, 1], [0.35, 0.85, 0.75, 0.25]);
  const lineScale = useTransform(progress, [0.05, 0.9], [0, 1]);
  const titleOpacity = useTransform(progress, [0, 0.12, 0.34, 0.42], [0, 1, 1, 0]);
  const secondOpacity = useTransform(progress, [0.38, 0.5, 0.7, 0.82], [0, 1, 1, 0]);
  const thirdOpacity = useTransform(progress, [0.72, 0.84, 1], [0, 1, 1]);
  const titleY = useTransform(progress, [0, 0.35], [35, -25]);

  return (
    <section id="object" ref={ref} className="relative h-[260vh] border-y border-white/[0.07]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-[#05060b]/70">
        <div className="showcase-grid pointer-events-none absolute inset-0 opacity-40" />
        <motion.div style={{ opacity: glowOpacity }} className="pointer-events-none absolute left-1/2 top-1/2 h-[min(80vw,760px)] w-[min(80vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(132,112,255,.26),rgba(70,105,180,.08)_44%,transparent_70%)] blur-2xl" />
        <motion.div style={{ scaleX: lineScale }} className="absolute left-1/2 top-1/2 h-px w-[min(88vw,1100px)] -translate-x-1/2 origin-center bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        <motion.div style={{ y: phoneY, scale }} className="relative z-10 origin-center scale-[.53] sm:scale-[.72] lg:scale-[.9]">
          <Phone rotX={rotateX} rotY={rotateY} />
          <div className="mx-auto -mt-1 h-8 w-[240px] rounded-[50%] bg-violet-300/20 blur-2xl" />
        </motion.div>

        <motion.div style={{ opacity: titleOpacity, y: titleY }} className="pointer-events-none absolute left-5 top-[13%] z-20 max-w-[340px] sm:left-[9vw] sm:top-[18%] sm:max-w-[430px]">
          <div className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.34em] text-violet-200/80"><Sparkles className="h-3.5 w-3.5" /> The object</div>
          <h2 className="text-4xl font-medium leading-[.98] tracking-[-.06em] sm:text-6xl">Sculpted to<br/><span className="text-white/45">move you.</span></h2>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/50">Every curve. Every reflection. Every millimetre, considered.</p>
        </motion.div>

        <motion.div style={{ opacity: secondOpacity }} className="pointer-events-none absolute bottom-[12%] left-5 z-20 max-w-[290px] sm:bottom-auto sm:left-auto sm:right-[8vw] sm:top-1/2 sm:max-w-[340px] sm:-translate-y-1/2">
          <div className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.34em] text-cyan-100/75"><Scan className="h-3.5 w-3.5"/> Precision, revealed</div>
          <h3 className="text-3xl font-medium leading-[1.02] tracking-[-.055em] sm:text-5xl">A silhouette<br/>of <span className="text-aurora">intention.</span></h3>
          <p className="mt-4 text-sm leading-6 text-white/50">A seamless balance of sculpted titanium, polished edges and a display that feels like it has no boundaries.</p>
          <div className="mt-6 flex items-center gap-3 text-xs text-white/65"><span className="h-px w-9 bg-white/40"/> 7.4 mm · Grade 5 titanium</div>
        </motion.div>

        <motion.div style={{ opacity: thirdOpacity }} className="absolute bottom-[9%] left-1/2 z-20 w-[min(90vw,720px)] -translate-x-1/2 text-center">
          <div className="mb-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.34em] text-violet-200/80"><Shield className="h-3.5 w-3.5"/> Made to be experienced</div>
          <h3 className="text-4xl font-medium tracking-[-.06em] sm:text-6xl">Not just held.<br/><span className="text-white/40">Experienced.</span></h3>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/50">A flagship designed around the moments that matter — and the details you notice every day.</p>
          <div className="mt-6 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-white/35">Continue exploring <ArrowDownRight className="h-3.5 w-3.5"/></div>
        </motion.div>
        <div className="absolute bottom-6 right-6 hidden items-center gap-3 text-[9px] uppercase tracking-[0.25em] text-white/30 sm:flex"><span>Scroll to rotate</span><span className="h-px w-8 bg-white/25"/></div>
      </div>
    </section>
  );
}
