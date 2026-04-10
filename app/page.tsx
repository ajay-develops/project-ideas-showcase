import { HomeClient } from "@/components/home-client";
import { getAllProjectIdeas } from "@/lib/project-ideas";

export default function HomePage() {
  const ideas = getAllProjectIdeas();
  return <HomeClient ideas={ideas} />;
}
