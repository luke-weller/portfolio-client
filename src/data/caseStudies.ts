import { previewCaseStudies } from "./previewCaseStudies";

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

export type PreviewCaseStudy = Omit<CaseStudy, "status" | "deliveredDate" | "lastReviewed"> & {
  status: "Illustrative";
  deliveredDate?: never;
  lastReviewed?: never;
};
export type VisibleCaseStudy = CaseStudy | PreviewCaseStudy;

// Even if this branch is accidentally deployed to the production domain,
// the fictional entries remain outside the approved public content list.
export const isEditorialPreview = (hostname: string) =>
  hostname === "localhost" || hostname === "127.0.0.1" ||
  hostname === "develop.lukeweller.uk" || hostname === "develop.portfolio-client-6vk.pages.dev" ||
  /^(?:[0-9a-f]{8}|feature-4-product-engineer-preview|feature-4-product-engineer-p)\.portfolio-client-6vk\.pages\.dev$/.test(hostname);

export const showPreviewExamples = isEditorialPreview(window.location.hostname);
export const visibleCaseStudies: readonly VisibleCaseStudy[] =
  showPreviewExamples ? [...caseStudies, ...previewCaseStudies] : caseStudies;

export const findCaseStudy = (slug: string) =>
  visibleCaseStudies.find((study) => study.slug === slug);

export const filterCaseStudies = (studies: readonly VisibleCaseStudy[], category: "All" | CaseStudy["category"]) =>
  category === "All" ? studies : studies.filter((study) => study.category === category);

export const isSafeDemoUrl = (href: string) => {
  try { return new URL(href).protocol === "https:"; } catch { return false; }
};

export const isSafeImagePath = (src: string) =>
  /^\/case-studies\/[a-zA-Z0-9/_-]+\.(png|jpg|jpeg|webp|svg)$/.test(src);

export const studyCard=(study:VisibleCaseStudy)=>({period:study.status==="Illustrative"?"Fictional example":study.deliveredDate??study.category,title:study.title,location:study.status==="Illustrative"?study.focus:study.category,description:study.summary,href:`/work/${study.slug}`,tags:[...study.tags]});
