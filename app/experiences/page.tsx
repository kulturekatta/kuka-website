import { connection } from "next/server";
import { getUpcomingExperiences } from "../data/scheduledExperiences";
import ExperienceDiscovery from "./discover/ExperienceDiscovery";

export default async function ExperiencesPage() {
  await connection();
  return <ExperienceDiscovery upcoming={getUpcomingExperiences()} />;
}
