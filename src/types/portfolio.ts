import type { ReactNode } from "react";

export type ParagraphContent = string | readonly (string | {label:string; href:string})[];

export type ArticleContent = {
  heading: string;
  paragraphs: readonly ParagraphContent[];
  bullets?: readonly string[];
  comparison?: {
    headers: readonly [string, string];
    rows: readonly (readonly [string, string])[];
  };
  images?: readonly {src:string; alt:string; caption?:string}[];
};

export type SocialPlatform = "linkedin" | "github";

export type SocialLink = {
  name: string;
  href: string;
  icon: ReactNode;
};

export type PortfolioCard = {
  period: string;
  title: string;
  location?: string;
  description?: string;
  href?: string;
  tags?: readonly string[];
};
