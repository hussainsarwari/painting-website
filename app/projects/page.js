import PageHero from "@/components/sections/PageHero";
import FinalCta from "@/components/sections/FinalCta";
import ProjectsAnimated from "@/components/sections/ProjectsAnimated";
import CinematicScene from "@/components/animations/CinematicScene";
import { getPublishedProjects } from "@/lib/data/projects";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Projects",
  description:
    "Selected residential and commercial painting projects across Toronto — interiors, exteriors, and refinished cabinetry.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Work that shows in the details."
        description="Large photography, minimal commentary. Each project is defined by preparation, colour, and how the space feels when we leave."
      />
      <CinematicScene
        ariaLabel="Projects cinematic"
        variant="clipOpen"
        height="300vh"
        heightMobile="210vh"
        veil={0.5}
        imageSrc="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Featured residential finish"
        lines={[
          { text: "Details over decoration.", motion: "verticalToHorizontal" },
          { text: "Prep you can see.", motion: "growShrink" },
          { text: "Colour that settles in.", motion: "opacityPulse" },
        ]}
      />
      <ProjectsAnimated projects={projects} />
      <FinalCta />
    </>
  );
}
