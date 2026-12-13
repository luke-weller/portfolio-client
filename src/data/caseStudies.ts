export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  category: "Personal" | "Professional";
  status: "Delivered" | "In use";
  tags: readonly string[];
  sections: readonly { heading: string; paragraphs: readonly string[] }[];
};

// Only exact owner-approved, public-safe case studies belong here.
export const caseStudies: readonly CaseStudy[] = [];

export const findCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);
