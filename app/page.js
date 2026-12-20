import HomeContent from "./components/HomeContent";
import { getPortfolioProjects } from "../lib/projects";

export default async function Home() {
  const projects = await getPortfolioProjects();

  return <HomeContent projects={projects} />;
}
