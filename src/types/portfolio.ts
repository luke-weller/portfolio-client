import type { ReactNode } from "react";

export type ExternalLink = {
  href: string;
  label?: string;
};

export type SocialPlatform = "linkedin" | "github";

export type NavSection = {
  id: string;
  label: string;
};

export type SocialLink = ExternalLink & {
  platform: SocialPlatform;
  name: string;
  icon: ReactNode;
};

export type TimelineEntry = {
  period: string;
  title: string;
  location?: string;
};

export type PortfolioCard = TimelineEntry & {
  description?: string;
  href?: string;
  tags?: string[];
};
