import { Hero } from "@/components/home/Hero";
import { StatsSection } from "@/components/home/StatsSection";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { PartnersSection } from "@/components/home/PartnersSection";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <Hero />
      <StatsSection />
      <ProjectsPreview />
      <BlogPreview />
      <PartnersSection />
    </div>
  );
}

