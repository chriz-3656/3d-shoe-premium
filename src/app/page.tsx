import Scene from "@/components/Scene";
import Overlay from "@/components/Overlay";

export default function Home() {
  return (
    <main className="relative w-full bg-black min-h-screen">
      <div className="fixed inset-0 z-0">
        <Scene />
      </div>
      <div className="relative z-10 pointer-events-none">
        <Overlay />
      </div>
    </main>
  );
}
