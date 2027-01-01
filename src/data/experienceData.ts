import type { PortfolioCard } from "../types/portfolio";

export type ExperienceEntry = PortfolioCard & {
  slug: string;
  featured?: boolean;
  teaser?: string;
  details?: readonly {heading:string;paragraphs:readonly string[];bullets?:readonly string[]}[];
  caseStudySlugs?: readonly string[];
};

export const experienceData: readonly ExperienceEntry[] = [
  {
    slug: "levrx-full-stack-engineer",
    featured: true,
    teaser: "Building healthcare software that helps people navigate prescription costs and coverage.",
    period: "2024 - Present",
    title: "Full Stack Engineer · Levrx Technology Inc.",
    location: "Troy, New York, USA",
    description: "Levrx brings pharmacy pricing, insurance information and medication options into a digital experience. My role sits across backend engineering and the web and mobile products that people use to navigate that information.",
    href: "https://levrx.com",
    tags: [
      "Java",
      "Spring Boot",
      "MySQL",
      "AWS",
      "React",
      "React Native",
      "Typescript",
    ],
    details: [{
      heading: "Making complex healthcare workflows usable",
      paragraphs: [
        "One area I have worked on is configurable status tracking, alongside third-party integrations and webhooks. The challenge is to represent a process reliably behind the scenes and make its progress understandable on the interface. I work with Java, Spring Boot, MySQL and AWS on the backend, and React and React Native on the front end.",
        "This is where my background in UX and business comes together with software engineering. I want to understand what the business and the people using the product need, then make the underlying system and the experience work together. That is the kind of product engineering I want to keep doing.",
      ],
    }],
  },
  {
    slug: "relocation",
    period: "2023 - 2024",
    title: "Career Break · Relocation",
    location: "From Canterbury, England to Saratoga Springs, NY, USA",
  },
  {
    slug: "netcompany-software-developer-consultant",
    featured: true,
    teaser: "Delivered frontend and backend software for European clients in international agile teams.",
    period: "2021 - 2023",
    title: "Software Developer Consultant · Netcompany",
    location: "London, England",
    description: "Netcompany delivers digital systems for organisations across Europe, including public and private sector services. In London, I worked as a software developer consultant, translating client requirements into software within international agile teams.",
    href: "https://netcompany.com",
    tags: [".NET", "C#", "React", "Node.js", "AWS", "Azure"],
    details: [{
      heading: "From design into full-stack engineering",
      paragraphs: [
        "My experience covered C# and .NET, React and Node.js, with work involving AWS and Azure. I gained experience in delivering production software as part of a team, where requirements, implementation decisions and maintainability all have to fit together.",
        "Coming from UX, it gave me a deeper appreciation of how a design becomes a working service. I still care about the interface, but I also care about the code, data and reliability that make it possible.",
      ],
    }],
  },
  {
    slug: "flight-centre-ux-designer",
    featured: true,
    teaser: "Led mobile UX redesign work through research, experimentation and atomic design.",
    period: "2018 - 2020",
    title: "UX Designer · Flight Centre Travel Group",
    location: "London, England",
    description: "Flight Centre sells both leisure and corporate travel, where customers make complicated decisions about destinations, itineraries, dates and budgets. I had already worked directly with travellers and business customers at Flight Centre before moving into UX, which gave me a useful perspective on how those decisions are made.",
    href: "https://www.flightcentre.co.uk",
    tags: ["UX/UI", "Sketch", "A/B Testing", "Design Systems", "WCAG"],
    details: [{
      heading: "Designing for real travel decisions",
      paragraphs: [
        "As a UX designer, I led mobile redesign initiatives using user research, atomic design and experimentation. I worked on a more consistent design system, paying attention to accessible interactions and the way components fit together across the experience. My focus was on making journeys clearer and using testing to inform the design, rather than relying on visual preference alone.",
        "That combination of research, commercial understanding and reusable design is still a big part of how I approach building software today.",
      ],
    }],
  },
  {
    slug: "flight-centre-corporate-account-manager",
    featured: true,
    teaser: "Managed SME travel accounts, commercial relationships and bids.",
    period: "2017 - 2018",
    title: "Corporate Account Manager · Flight Centre Travel Group",
    location: "London, England",
    description: "I moved into corporate travel, managing relationships with small and medium-sized businesses with annual travel spend ranging from £2,000 to £500,000. My role involved understanding travel requirements, developing itinerary strategies, generating leads and competing for new accounts.",
    href: "https://www.flightcentre.co.uk/business/about-us",
    tags: [
      "B2B Sales",
      "Account Management",
      "Lead Generation",
      "Stakeholder Management",
    ],
    details: [{
      heading: "Understanding what businesses actually need",
      paragraphs: [
        "Travel was only part of the conversation. Businesses also needed a service that worked within their budget and the realities of how their teams operated. This role gave me direct experience of discussing requirements with decision-makers, weighing commercial trade-offs and building relationships. Those are skills I still draw on when talking to stakeholders about a software product.",
      ],
    }],
  },
  {
    slug: "flight-centre-international-travel-consultant",
    period: "2017",
    title: "International Travel Consultant · Flight Centre Travel Group",
    location: "London, England",
    description:
      "Sold tailored flights and package holidays across in-store, phone, and digital channels while consistently exceeding sales KPIs.",
  },
  {
    slug: "stafford-house-programme-coordinator",
    period: "2016",
    title:
      "Activity Programme Coordinator · Stafford House Study Holidays (UK)",
    location: "Canterbury, England",
    description:
      "Supported head-office operations by coordinating activity programmes and stock management for 10+ nationwide summer camps.",
  },
  {
    slug: "fw-mansfield-despatch-administrator",
    period: "2016",
    title: "Despatch Administrator & Progress Tracker · F.W. Mansfield & Son",
    location: "Canterbury, England",
    description:
      "Supported despatch administration and progress tracking.",
  },
  {
    slug: "xplore-centre-manager-suffolk",
    period: "2015",
    title: "Centre Manager · Xplore (Klub Group Ltd)",
    location: "Suffolk, England",
    description:
      "Oversaw daily centre operations, staff performance, and logistical planning for a residential activity camp.",
  },
  {
    slug: "nhs-health-advisor",
    period: "2014 - 2015",
    title: "Health Advisor (Evening and Weekend) · NHS England",
    location: "Ashford, England",
    description:
      "Delivered telephone triage support to the public, following strict healthcare procedures under time pressure.",
  },
  {
    slug: "xplore-centre-manager-reading",
    period: "2014",
    title: "Centre Manager · Xplore (Klub Group Ltd)",
    location: "Reading, England",
    description:
      "Managed day-to-day camp delivery, team coordination, and activity operations during a seasonal assignment.",
  },
  {
    slug: "midkent-digital-marketing-intern",
    period: "2014",
    title: "Voluntary Digital Marketing Intern · MidKent College",
    location: "Maidstone, England",
    description:
      "Contributed to social content, SEO basics, and campaign support within the college's digital marketing function.",
  },
  {
    slug: "the-mall-customer-service-advisor",
    period: "2014",
    title: "Customer Service Advisor (Weekend) · The Mall",
    location: "Maidstone, England",
    description:
      "Ran information desk support, ticket and gift card services, and day-to-day banking tasks for the shopping centre.",
  },
  {
    slug: "xplore-chief-instructor",
    period: "2013",
    title: "Chief Instructor (Team Leader) · Xplore (Klub Group Ltd)",
    location: "Suffolk, England",
    description:
      "Led activity instructors, supported safety and first-aid readiness, and acted as first point of contact across operations.",
  },
  {
    slug: "dfs-administrator",
    period: "2012 - 2013",
    title: "Administrator (Weekend) · DFS",
    location: "Maidstone, England",
    description:
      "Handled sales administration, customer communications, finance application processing, and end-of-day banking.",
  },
  {
    slug: "dovetail-customer-service-trainer",
    period: "2012",
    title: "Customer Service Advisor & Trainer · Dovetail Services",
    location: "Sittingbourne, England",
    description:
      "Provided call-centre customer support, met quality and volume targets, and trained temporary staff during peak periods.",
  },
  {
    slug: "safestyle-sales-executive",
    period: "2010",
    title: "Sales Executive · Safestyle UK",
    location: "Maidstone, England",
    description:
      "Delivered door-to-door sales as part of a short-term assignment.",
  },
  {
    slug: "kingswood-apprentice-instructor",
    period: "2010",
    title:
      "Apprentice Activities Instructor & TEFL Teacher · Kingswood Education and Adventure",
    location: "Suffolk, England",
    description:
      "Delivered English lessons, activities, and excursions for international students aged 7-17.",
  },
];

const featuredExperienceData = experienceData.filter(entry => entry.featured);
export const relocation = experienceData.find(entry => entry.slug === "relocation")!;
export const earlierExperienceData = experienceData.filter(entry => !entry.featured && entry.slug !== relocation.slug);
export const earlierCareer: ExperienceEntry = {
  slug: "earlier-career",
  period: "2010 - 2017",
  title: "Earlier Career",
  location: "England",
  description: "Customer service, team leadership, marketing and operations.",
};
export const experienceDirectory = [...featuredExperienceData, earlierCareer];

export function experienceCard(entry: ExperienceEntry): PortfolioCard {
  return {period: entry.period, title: entry.title, description: entry.teaser ?? entry.description ?? "", href: `/experience/${entry.slug}`};
}
export function findExperience(slug: string) {
  return experienceDirectory.find(entry=>entry.slug===slug);
}
export function canonicalExperienceSlug(slug:string) {
  if(slug===relocation.slug)return "";
  if(earlierExperienceData.some(entry=>entry.slug===slug))return earlierCareer.slug;
  return slug;
}
export function experienceTitle(title:string) {
  const separator=" · ";
  const index=title.indexOf(separator);
  return index<0?{role:title,company:""}:{role:title.slice(0,index),company:title.slice(index+separator.length)};
}
