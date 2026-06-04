import Navbar from "@/components/Navbar";
import ProjectsContent from "@/components/ProjectsContent";

export default function ProjectsPage() {
  return (
    <main className="relative bg-[#121212] w-full min-h-screen">
      <Navbar />
      <ProjectsContent />
    </main>
  );
}
