import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { person } from "../../home/content";
import { concepts } from "../../home/shared";
import { Concept1 } from "../../home/Concept1";
import { Concept2 } from "../../home/Concept2";
import { Concept3 } from "../../home/Concept3";
import { Concept4 } from "../../home/Concept4";
import { Concept5 } from "../../home/Concept5";
import { ConceptA } from "../../home/grid/ConceptA";
import { ConceptB } from "../../home/grid/ConceptB";
import { ConceptC } from "../../home/grid/ConceptC";

const pages: Record<string, React.FC> = {
  "1": Concept1,
  "2": Concept2,
  "3": Concept3,
  "4": Concept4,
  "5": Concept5,
  a: ConceptA,
  b: ConceptB,
  c1: () => <ConceptC rail="index" current="c1" />,
  c2: () => <ConceptC rail="labels" current="c2" />,
  c3: () => <ConceptC rail="vertical" current="c3" />,
};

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

/** Wireframe concepts (1 is also the homepage), for side-by-side review. */
export default async function ConceptPage({ params }: Props) {
  const { id } = await params;
  const Page = pages[id];
  if (!Page) notFound();
  return <Page />;
}
