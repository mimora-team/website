export type PrincipleGlyph =
  | "understanding"
  | "design"
  | "precision"
  | "evolution";

export type Principle = {
  number: string;
  title: string;
  description: string;
  glyph: PrincipleGlyph;
};

export const principles: Principle[] = [
  {
    number: "01",
    title: "Understand deeply.",
    description:
      "Start by understanding the actual problem, its constraints, and the environment it has to operate in.",
    glyph: "understanding",
  },
  {
    number: "02",
    title: "Design thoughtfully.",
    description:
      "Build solutions around sound architecture, maintainability, and clear engineering principles.",
    glyph: "design",
  },
  {
    number: "03",
    title: "Engineer precisely.",
    description:
      "Pay attention to performance, reliability, correctness, and the efficient use of resources.",
    glyph: "precision",
  },
  {
    number: "04",
    title: "Evolve continuously.",
    description:
      "Learn, measure, improve, and adapt as requirements and operating conditions change.",
    glyph: "evolution",
  },
];
