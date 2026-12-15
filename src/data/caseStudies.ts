export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  category: "Personal" | "Professional";
  status: "Delivered" | "In use";
  focus: string;
  deliveredDate?: string;
  lastReviewed: string;
  tags: readonly string[];
  sections: readonly {
    heading: string;
    paragraphs: readonly string[];
    quote?: string;
    bullets?: readonly string[];
    comparison?: { headers: readonly [string, string]; rows: readonly (readonly [string, string])[] };
    images?: readonly { src: string; alt: string; caption?: string }[];
  }[];
  demo?: { kind: "live"; href: string; label: string } | {
    kind: "simulation";
    steps: readonly { title: string; description: string }[];
  };
};

// Only exact owner-approved, public-safe case studies belong here.
export const caseStudies: readonly CaseStudy[] = [];

export const findCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);

export const filterCaseStudies = (studies: readonly CaseStudy[], category: "All" | CaseStudy["category"]) =>
  category === "All" ? studies : studies.filter((study) => study.category === category);

export const isSafeDemoUrl = (href: string) => {
  try { return new URL(href).protocol === "https:"; } catch { return false; }
};

export const isSafeImagePath = (src: string) =>
  /^\/case-studies\/[a-zA-Z0-9/_-]+\.(png|jpg|jpeg|webp|svg)$/.test(src);
