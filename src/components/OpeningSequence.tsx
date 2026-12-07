import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function OpeningSequence() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#030409] px-6 text-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] } }}
          aria-label="Lumora cinematic introduction"
        >
          <div className="opening-grid pointer-events-none absolute inset-0" />
          <motion.div
            className="opening-orb pointer-events-none absolute left-1/2 top-1/2 h-[min(76vw,680px)] w-[min(76vw,680px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
            initial={{ scale: 0.55, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
            initial={{ y: 28, opacity: 0, filter: "blur(12px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-9 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.34em] text-white/65 backdrop-blur-xl">
              <Sparkles className="h-3.5 w-3.5 text-violet-200" /> A new perspective on mobile
            </div>
            <div className="opening-wordmark text-[clamp(3.6rem,13vw,10rem)] font-semibold leading-[0.82] tracking-[-0.095em] text-white">LUMORA<span className="text-violet-200">.</span></div>
            <motion.p
              className="mt-8 max-w-xl text-balance text-sm leading-7 text-white/55 sm:text-base"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.8 }}
            >
              Technology, shaped by light. Discover a new expression of the flagship experience.
            </motion.p>
            <motion.button
              type="button"
              onClick={() => setOpen(false)}
              className="group mt-12 inline-flex items-center gap-4 rounded-full border border-white/20 bg-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition duration-500 hover:scale-[1.04] hover:bg-violet-100"
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.7 }}
            >
              Enter experience
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>
            <div className="mt-7 text-[9px] uppercase tracking-[0.3em] text-white/30">AURORA ONE · PRODUCT FILM 001</div>
          </motion.div>
          <button onClick={() => setOpen(false)} className="absolute bottom-7 right-7 z-20 rounded-full px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-white/40 transition hover:text-white" aria-label="Skip introduction">Skip intro ↗</button>
          <div className="absolute bottom-0 left-0 h-px w-full bg-white/10"><motion.div className="h-full origin-left bg-gradient-to-r from-cyan-200 via-violet-300 to-fuchsia-200" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.7, ease: "easeInOut" }} /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
