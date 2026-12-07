import Ambient from "./components/Ambient";
import OpeningSequence from "./components/OpeningSequence";
import CinematicShowcase from "./components/CinematicShowcase";
import Nav from "./components/Nav";
import Story from "./components/Story";
import { Manifesto, Marquee, Features } from "./components/Sections1";
import { CameraLab, Silicon } from "./components/Sections2";
import { Colors, Power, Preorder, Footer } from "./components/Sections3";
import { usePointer } from "./lib/shared";

export default function App() {
  const { x, y } = usePointer();
  return (
    <div className="relative">
      <Ambient px={x} py={y} />
      <OpeningSequence />
      <Nav />
      <main>
        <Story px={x} py={y} />
        <Marquee />
        <Manifesto />
        <Features />
        <CameraLab px={x} py={y} />
        <Silicon />
        <CinematicShowcase />
        <Colors px={x} py={y} />
        <Power />
        <Preorder />
      </main>
      <Footer />
    </div>
  );
}
