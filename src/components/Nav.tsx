import { motion, useScroll, useSpring } from "framer-motion";

const links = [
  { href: "#object", label: "The object" },
  { href: "#features", label: "Features" },
  { href: "#camera", label: "Camera" },
  { href: "#silicon", label: "Silicon" },
  { href: "#colors", label: "Colors" },
  { href: "#power", label: "Power" },
];

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav className="glass relative flex w-full max-w-5xl items-center justify-between overflow-hidden rounded-full py-2 pl-6 pr-2">
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-[0.35em]">
          <span className="h-3 w-3 rounded-full bg-gradient-to-br from-cyan-300 via-violet-400 to-fuchsia-400 shadow-[0_0_14px_rgba(139,124,255,.9)]" />
          LUMORA
        </a>
        <ul className="hidden items-center gap-7 text-[13px] text-white/70 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#preorder"
          className="rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-black transition hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,.5)]"
        >
          Pre-order
        </a>
        <motion.div className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400" style={{ scaleX: w }} />
      </nav>
    </header>
  );
}
