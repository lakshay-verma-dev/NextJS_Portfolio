import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { featuredProjects } from "@/assets/Projects";
import { ProjectCaseStudyView } from "@/components/ProjectCaseStudyView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return featuredProjects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | Lakshay Verma",
    };
  }

  return {
    title: `${project.title} | Case Study | Lakshay Verma`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Case Study by Lakshay Verma`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = featuredProjects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = featuredProjects[projectIndex];
  const totalProjects = featuredProjects.length;

  // Circular prev / next navigation
  const prevProject =
    featuredProjects[(projectIndex - 1 + totalProjects) % totalProjects];
  const nextProject =
    featuredProjects[(projectIndex + 1) % totalProjects];

  return (
    <ProjectCaseStudyView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
      projectIndex={projectIndex}
      totalProjects={totalProjects}
    />
  );
}
