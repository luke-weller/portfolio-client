import type { PortfolioCard, ArticleContent } from "../types/portfolio";

type ExperienceEntry = PortfolioCard & {
  period: string;
  slug: string;
  featured?: boolean;
  skills?: readonly string[];
  teaser?: string;
  details?: readonly ArticleContent[];
  caseStudySlugs?: readonly string[];
};

const experienceData: readonly ExperienceEntry[] = [
  {
    slug: "levrx-full-stack-engineer",
    featured: true,
    teaser: "Building healthcare software that helps people navigate prescription costs and coverage.",
    period: "2024 - Present",
    title: "Full Stack Engineer · Levrx Technology Inc.",
    location: "Troy, New York, USA",
    href: "https://levrx.com",
    skills: [
      "Java",
      "Spring Boot",
      "MySQL",
      "AWS",
      "React",
      "React Native",
      "Typescript",
    ],
    details: [
      {
        "heading": "Making healthcare more understandable",
        "paragraphs": [
          ["After ", {label:"moving from England to America",href:"/experience/relocation"}, ", I continued my software engineering career at Levrx."],
          "Levrx builds technology that helps people navigate prescription costs, insurance coverage and medication options. From an engineering perspective, that connection between complicated business processes and a simple experience is what makes the work interesting to me."
        ]
      },
      {
        "heading": "Connecting the pieces",
        "paragraphs": [
          "One of the most interesting pieces of work I've been involved in is configurable status tracking. Rather than treating progress as a label on a screen, I work on the systems that represent the process itself: the backend workflows, integrations and events that keep it up to date, as well as the web and mobile interfaces that help people understand what's happening.",
          "I work across Java, Spring Boot, MySQL and AWS, alongside React and React Native. Being able to talk through the requirements with Product and then work across the stack means I can look at how the whole thing fits together, rather than seeing the interface and backend as two separate problems."
        ]
      },
      {
        "heading": "What the work involves",
        "paragraphs": [
          "The engineering role spans the life of a feature, from understanding what the product needs through implementation, testing and support. In healthcare, the job is not just about displaying information. The service needs reliable data and workflows behind the scenes, and the interface needs to explain what that means for the person using it.",
          "My work spans backend services, database-backed workflows, third-party integrations and webhooks, alongside the web and mobile applications. Configurable status tracking is an example: I have to think about the events driving a process, how they are represented in software and how to communicate progress clearly.",
          "I particularly enjoy working with Product to turn a business requirement into something practical. I want to understand the intended experience before deciding how to build it, then work through the implementation myself."
        ]
      },
      {
        "heading": "The kind of engineer I want to be",
        "paragraphs": [
          [
            "My ",
            {
              "label": "background in UX",
              "href": "/experience/flight-centre-ux-designer"
            },
            " means I still pay attention to how a workflow feels to the person using it. My development experience means I can also work through the technical constraints behind that experience. The work I find most rewarding brings those two sides together."
          ]
        ]
      }
    ],
  },
  {
    slug: "relocation",
    period: "2023 - 2024",
    title: "Moving from England to America",
    location: "Canterbury, England to Saratoga Springs, NY, USA",
    teaser: "A career break, a move across the Atlantic and a new chapter in New York.",
    details: [
      {
        heading: "Starting again in a new country",
        paragraphs: [[
          "After working in ",
          {label:"software development consulting",href:"/experience/netcompany-software-developer-consultant"},
          " in England, I moved from Canterbury to upstate New York in 2024. It marked a new chapter in both my career and my life."
        ], "Moving to America was more than a change of address. It meant starting again in a new country, establishing myself professionally and building a home while our family was growing."]
      },
      {
        heading: "Building a life together",
        paragraphs: [
          "At one point, my wife and I had three children under the age of two. It was an intense chapter, but I wouldn't trade it for anything.",
          "That experience taught me to adapt quickly, keep my priorities straight and stay dependable when plans change. I bring the same mindset to work: take ownership, make the most of the time available, and look for ways to help the people around me succeed."
        ]
      },
      {
        heading: "Continuing my career in America",
        paragraphs: [[
          "I continued my career in software engineering at ",
          {label:"Levrx",href:"/experience/levrx-full-stack-engineer"},
          " in New York. I still enjoy the connection between understanding a business problem, designing a good experience and building the software that makes it possible."
        ]]
      }
    ],
  },
  {
    slug: "netcompany-software-developer-consultant",
    featured: true,
    teaser: "Delivered frontend and backend software for European clients in international agile teams.",
    period: "2021 - 2023",
    title: "Software Developer Consultant · Netcompany",
    location: "London, England",
    href: "https://netcompany.com",
    skills: [".NET", "C#", "React", "Node.js", "AWS", "Azure"],
    details: [
      {
        "heading": "Moving from design into engineering",
        "paragraphs": [
          [
            "After ",
            {
              "label": "working in UX",
              "href": "/experience/flight-centre-ux-designer"
            },
            ", I moved into software development at Netcompany, a digital technology consultancy working with organisations across Europe. I wanted to understand the other side of the products I had been designing: how they were built, maintained and delivered as working software."
          ]
        ]
      },
      {
        "heading": "What development consulting looked like",
        "paragraphs": [
          "The consulting model means delivering software within a client's existing requirements and technology, with a shared responsibility for the system rather than an isolated design. Working in international agile teams gave me experience in collaborative delivery and the need for software to make sense to the engineers maintaining it as well as to the people using it.",
          "My remit spanned frontend and backend development. On the frontend I worked with React; on the backend I had experience with C# and .NET as well as Node.js. The wider engineering environment included AWS and Azure. It was an opportunity to see how the different layers of a production system fit together."
        ]
      },
      {
        "heading": "Learning through delivery",
        "paragraphs": [
          "In London, I worked with international agile teams to deliver frontend and backend software for European clients. I had the opportunity to work with technologies including .NET, C#, React, Node.js, AWS and Azure, learning to work through requirements within the constraints of a real production system.",
          "Consulting taught me to think beyond a design or a requirement in isolation. A solution has to fit the existing system, be maintainable by the next developer and genuinely serve the needs of the organisation paying for it.",
          "That move from design to engineering was an important step for me. It meant I could bring an idea further than the design stage, without losing sight of the reason for building it.",
          ["My next chapter was ", {label:"moving from England to America",href:"/experience/relocation"}, "."]
        ]
      }
    ],
  },
  {
    slug: "flight-centre-ux-designer",
    featured: true,
    teaser: "Led mobile UX redesign work through research, experimentation and atomic design.",
    period: "2018 - 2020",
    title: "UX Designer · Flight Centre Travel Group",
    location: "London, England",
    href: "https://www.flightcentre.co.uk",
    skills: ["UX/UI", "Sketch", "A/B Testing", "Design Systems", "WCAG"],
    details: [
      {
        "heading": "From travel consultant to designer",
        "paragraphs": [
          [
            "I didn't move into UX from outside the travel industry. I had already worked with leisure travellers and ",
            {
              "label": "managed corporate travel accounts",
              "href": "/experience/flight-centre-corporate-account-manager"
            },
            " at Flight Centre. I'd spent time listening to what customers needed and seeing how much went into a seemingly straightforward travel decision: dates, budget, destination, preferences and the inevitable changes along the way."
          ],
          "That was a useful starting point for UX. I wasn't looking at the experience solely as a series of screens; I had a better idea of the real decisions people needed to make."
        ]
      },
      {
        "heading": "Research, design and experimentation",
        "paragraphs": [
          "The work combined user research with practical interface design in Sketch. On mobile, the challenge was to communicate a lot of information in limited space without making an already complicated travel decision harder. The redesign needed to accommodate recurring interactions and patterns across the experience.",
          "Atomic design gave me a way to break the interface into reusable pieces and think about how they assemble into larger journeys. Accessibility and A/B testing were also part of the work: comparing design approaches and considering how an interaction works, rather than relying on how it looks in isolation."
        ]
      },
      {
        "heading": "Looking beyond individual screens",
        "paragraphs": [
          "I led mobile redesign initiatives using user research, experimentation and atomic design. The work was as much about making interactions and patterns consistent as it was about redesigning individual journeys. By treating components as reusable pieces and considering accessibility, we could build a more coherent design system.",
          "Research and A/B testing were particularly valuable because they gave me a way to challenge my own assumptions. A design that I personally liked still needed to work for the people using it.",
          "I brought that way of thinking with me into software engineering. Good design should be repeatable, testable and grounded in an understanding of what users actually need."
        ]
      }
    ],
  },
  {
    slug: "flight-centre-corporate-account-manager",
    featured: true,
    teaser: "Managed SME travel accounts, commercial relationships and bids.",
    period: "2017 - 2018",
    title: "Corporate Account Manager · Flight Centre Travel Group",
    location: "London, England",
    href: "https://www.flightcentre.co.uk/business/about-us",
    skills: [
      "B2B Sales",
      "Account Management",
      "Lead Generation",
      "Stakeholder Management",
    ],
    details: [
      {
        "heading": "Understanding the business behind a booking",
        "paragraphs": [
          "Corporate travel was a different challenge from selling holidays. I managed relationships with small and medium-sized businesses whose annual travel spend ranged from £2,000 to £500,000. I worked with businesses to understand their needs, build suitable itineraries, generate leads and compete for new accounts.",
          "The business question was never just which flight to book. It was how to make repeated travel decisions work within an organisation's budget, requirements and the realities of its day-to-day operation. That meant listening, asking questions and balancing what the traveller needed with what the business needed."
        ]
      },
      {
        "heading": "The commercial work",
        "paragraphs": [
          "My role combined looking after existing business relationships with developing new ones. That involved discussing requirements with companies, shaping travel options around their needs, finding prospective customers and preparing bids for new accounts.",
          "There is a distinction between the person using a service and the organisation buying it. A traveller might value convenience or flexibility, while the business also needs predictable costs and a service that supports its people. Account management required understanding both sides of that relationship."
        ]
      },
      {
        "heading": "Why that experience matters now",
        "paragraphs": [
          "One of the reasons I'm interested in product engineering is that I enjoy these conversations. Before deciding what to build, I want to understand what the business is trying to achieve and what the people involved actually need. My time in corporate account management helped develop that commercial perspective, well before I was writing software."
        ]
      }
    ],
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

const isCareerChapter = (entry:ExperienceEntry) => entry.featured || entry.slug === "relocation";
export const earlierExperienceData = experienceData.filter(entry => !isCareerChapter(entry));
export const earlierCareer: ExperienceEntry = {
  slug: "earlier-career",
  period: "2010 - 2017",
  title: "Earlier Career",
  location: "England",
  description: "Customer service, team leadership, marketing and operations.",
  details: [
    {
      "heading": "Before I became a software engineer",
      "paragraphs": [
        "I started my working life teaching English and running outdoor activities, not writing code. Over the following years I worked in customer service, healthcare, retail, sales, marketing and operations. I also moved into managing teams and centres. The jobs were very different, but they gave me a perspective that I still value: the people using a product, the people running the service and the business behind it all matter."
      ]
    },
    {
      "heading": "Learning to communicate",
      "paragraphs": [
        "At Kingswood, I taught English to international students aged seven to seventeen and led activities and excursions. Later, at Dovetail, I supported customers and helped train temporary call-centre staff during busy periods. In my out-of-hours healthcare role, listening carefully and following the right procedures mattered under pressure.",
        "Those jobs made the importance of clear communication very tangible. People need to understand what they're being asked to do, know what will happen next and be able to get help when something goes wrong. That is just as relevant to an interface as it is to a conversation."
      ]
    },
    {
      "heading": "Seeing how a service works behind the scenes",
      "paragraphs": [
        "I went on to lead instructors at Xplore and then manage residential activity centres in Reading and Suffolk. Managing a centre involved the day-to-day experience of the children alongside the needs of the staff, schedules, resources and safety procedures. At Stafford House, I supported activity programmes and supplies for more than ten summer camps from its head office.",
        "I also worked in despatch and progress tracking at Mansfields and supported retail administration at DFS. These roles exposed me to the work that is often invisible to a customer, but essential to delivering a good service. When I work on software today, I try to account for that wider operation rather than just the visible screen."
      ]
    },
    {
      "heading": "Finding my way into product",
      "paragraphs": [
        [
          "Through retail, direct sales, digital marketing and travel, I had experience of how organisations attract customers, sell their services and support people after a purchase. At Flight Centre, I moved from leisure travel to ",
          {
            "label": "managing business accounts",
            "href": "/experience/flight-centre-corporate-account-manager"
          },
          ". The next step was ",
          {
            "label": "UX design",
            "href": "/experience/flight-centre-ux-designer"
          },
          ", where I could start turning what I understood about customers and businesses into better digital experiences."
        ],
        "In leisure travel, I worked with customers in-store, by telephone and through digital channels, selling tailored flights and package holidays against sales targets. That was a practical introduction to the journey from initial enquiry to purchase. Earlier, at MidKent College, I supported social content, search visibility and campaigns, which gave me a different view of how customers discover an organisation.",
        "Looking back, I wouldn't swap that background for a career spent entirely in software. It's a big part of why I want to work in that space between the business, design and engineering, where I can help understand the problem and build the answer."
      ]
    }
  ],
};
export const experienceDirectory = [...experienceData.filter(isCareerChapter), earlierCareer];

export function experienceCard(entry: ExperienceEntry): PortfolioCard {
  return {period: entry.period, title: entry.title, description: entry.teaser ?? entry.description ?? "", href: `/experience/${entry.slug}`};
}
export function findExperience(slug: string) {
  return experienceDirectory.find(entry=>entry.slug===slug);
}
export function canonicalExperienceSlug(slug:string) {
  if(earlierExperienceData.some(entry=>entry.slug===slug))return earlierCareer.slug;
  return slug;
}
export function experienceTitle(title:string) {
  const separator=" · ";
  const index=title.indexOf(separator);
  return index<0?{role:title,company:""}:{role:title.slice(0,index),company:title.slice(index+separator.length)};
}
