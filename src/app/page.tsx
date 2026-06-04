import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative bg-[#121212] w-full min-h-screen">
      <Navbar />
      <div className="relative">
        <ScrollyCanvas />
        <Overlay />
      </div>
      <Projects />
    </main>
  );
}
