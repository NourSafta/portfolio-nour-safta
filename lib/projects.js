import { workData } from "../assets/assets";

export function getPortfolioProjects() {
  return workData;
}

export function getPortfolioProject(slug) {
  return workData.find((project) => project.id === slug) ?? null;
}
