import { notFound } from "next/navigation";
import ProjectCaseStudy from "../../components/ProjectCaseStudy";
import {
  getPortfolioProject,
  getPortfolioProjects,
} from "../../../lib/projects";

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getPortfolioProjects();
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getPortfolioProject(slug);

  if (!project) return { title: "Project not found" };

  const summary = project.fullDescription || project.description;
  const description =
    summary.length > 160 ? `${summary.slice(0, 157).trimEnd()}…` : summary;

  return {
    title: `${project.title} | Nour Safta`,
    description,
    openGraph: {
      title: `${project.title} | Nour Safta`,
      description,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = await getPortfolioProject(slug);

  if (!project) notFound();

  return <ProjectCaseStudy project={project} />;
}
