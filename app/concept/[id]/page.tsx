import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { person } from "../../home/content";
import { concepts } from "../../home/shared";
import { Concept1 } from "../../home/Concept1";
import { Concept2 } from "../../home/Concept2";
import { Concept3 } from "../../home/Concept3";
import { Concept4 } from "../../home/Concept4";
import { Concept5 } from "../../home/Concept5";

const pages: Record<string, React.FC> = { "1": Concept1, "2": Concept2, "3": Concept3, "4": Concept4, "5": Concept5 };

export const dynamicParams = false;
export const generateStaticParams = () => concepts.map(({ id }) => ({ id }));

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const concept = concepts.find((c) => c.id === id);
  return {
    title: `Concept ${id}: ${concept?.name}, ${person.name}`,
    robots: { index: false },
  };
}

/** Wireframe concepts 2 to 5 (1 is the homepage), for side-by-side review. */
export default async function ConceptPage({ params }: Props) {
  const { id } = await params;
  const Page = pages[id];
  if (!Page) notFound();
  return <Page />;
}
