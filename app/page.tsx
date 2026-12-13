import type { Metadata } from "next";
import { person } from "./home/content";
import { Concept1 } from "./home/Concept1";

export const metadata: Metadata = {
  title: `${person.name}, ${person.title}`,
  description: `${person.name} is a ${person.title} at ${person.org}. ${person.oneLiner.join("")}`,
};

export default function Home() {
  return <Concept1 />;
}
