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
    images?: readonly { src: string; alt: string; caption?: string }[];
  }[];
  demo?: { kind: "live"; href: string; label: string } | {
    kind: "simulation";
    steps: readonly { title: string; description: string }[];
  };
};

// Only exact owner-approved, public-safe case studies belong here.
const demoCaseStudies: readonly CaseStudy[] = [
  {
    "slug": "demo-workflow-dashboard",
    "title": "Demo · Workflow dashboard",
    "category": "Professional",
    "status": "Delivered",
    "focus": "Workflow design",
    "deliveredDate": "2026-09-01",
    "lastReviewed": "2026-12-14",
    "summary": "Fictional example exploring workflow design through a simple, accessible interface.",
    "tags": [
      "React",
      "TypeScript",
      "Java"
    ],
    "sections": [
      {
        "heading": "The challenge",
        "paragraphs": [
          "This is fictional content for reviewing the portfolio layout, not a claim about completed client work.",
          "Imagine a small team relying on scattered information and manual updates. The goal is to bring the most useful information together without adding unnecessary complexity."
        ]
      },
      {
        "heading": "The approach",
        "paragraphs": [
          "Start with the primary user journey, then identify the decisions people need to make at each step. Keep the interface focused on those decisions and make the underlying state explicit.",
          "Separate presentation from business rules so that the workflow can be tested independently and changed without rewriting the interface."
        ]
      },
      {
        "heading": "Design and implementation",
        "paragraphs": [
          "The example uses a responsive layout, clear status indicators and predictable navigation. Empty states and error recovery are treated as part of the normal experience rather than exceptions."
        ]
      },
      {
        "heading": "Outcome and next steps",
        "paragraphs": [
          "In this hypothetical scenario, the result would be a clearer workflow with fewer manual steps. No measured outcomes are claimed. Further work would validate the design with representative users."
        ]
      }
    ],
    "demo": {
      "kind": "simulation",
      "steps": [
        {
          "title": "Open the workspace",
          "description": "Review the fictional starting state."
        },
        {
          "title": "Make a change",
          "description": "Explore how a typical action updates the workflow."
        },
        {
          "title": "Review the result",
          "description": "Confirm the simulated outcome and reset to try again."
        }
      ]
    }
  },
  {
    "slug": "demo-garden-planner",
    "title": "Demo · Garden planner",
    "category": "Personal",
    "status": "Delivered",
    "focus": "Planning tools",
    "deliveredDate": "2026-08-01",
    "lastReviewed": "2026-12-14",
    "summary": "Fictional example exploring planning tools through a simple, accessible interface.",
    "tags": [
      "React",
      "CSS"
    ],
    "sections": [
      {
        "heading": "The challenge",
        "paragraphs": [
          "This is fictional content for reviewing the portfolio layout, not a claim about completed client work.",
          "Imagine a small team relying on scattered information and manual updates. The goal is to bring the most useful information together without adding unnecessary complexity."
        ]
      },
      {
        "heading": "The approach",
        "paragraphs": [
          "Start with the primary user journey, then identify the decisions people need to make at each step. Keep the interface focused on those decisions and make the underlying state explicit.",
          "Separate presentation from business rules so that the workflow can be tested independently and changed without rewriting the interface."
        ]
      },
      {
        "heading": "Design and implementation",
        "paragraphs": [
          "The example uses a responsive layout, clear status indicators and predictable navigation. Empty states and error recovery are treated as part of the normal experience rather than exceptions."
        ]
      },
      {
        "heading": "Outcome and next steps",
        "paragraphs": [
          "In this hypothetical scenario, the result would be a clearer workflow with fewer manual steps. No measured outcomes are claimed. Further work would validate the design with representative users."
        ]
      }
    ],
    "demo": {
      "kind": "simulation",
      "steps": [
        {
          "title": "Open the workspace",
          "description": "Review the fictional starting state."
        },
        {
          "title": "Make a change",
          "description": "Explore how a typical action updates the workflow."
        },
        {
          "title": "Review the result",
          "description": "Confirm the simulated outcome and reset to try again."
        }
      ]
    }
  },
  {
    "slug": "demo-service-portal",
    "title": "Demo · Service portal",
    "category": "Professional",
    "status": "Delivered",
    "focus": "Customer experience",
    "deliveredDate": "2026-07-01",
    "lastReviewed": "2026-12-14",
    "summary": "Fictional example exploring customer experience through a simple, accessible interface.",
    "tags": [
      "React",
      "REST"
    ],
    "sections": [
      {
        "heading": "The challenge",
        "paragraphs": [
          "This is fictional content for reviewing the portfolio layout, not a claim about completed client work.",
          "Imagine a small team relying on scattered information and manual updates. The goal is to bring the most useful information together without adding unnecessary complexity."
        ]
      },
      {
        "heading": "The approach",
        "paragraphs": [
          "Start with the primary user journey, then identify the decisions people need to make at each step. Keep the interface focused on those decisions and make the underlying state explicit.",
          "Separate presentation from business rules so that the workflow can be tested independently and changed without rewriting the interface."
        ]
      },
      {
        "heading": "Design and implementation",
        "paragraphs": [
          "The example uses a responsive layout, clear status indicators and predictable navigation. Empty states and error recovery are treated as part of the normal experience rather than exceptions."
        ]
      },
      {
        "heading": "Outcome and next steps",
        "paragraphs": [
          "In this hypothetical scenario, the result would be a clearer workflow with fewer manual steps. No measured outcomes are claimed. Further work would validate the design with representative users."
        ]
      }
    ],
    "demo": {
      "kind": "simulation",
      "steps": [
        {
          "title": "Open the workspace",
          "description": "Review the fictional starting state."
        },
        {
          "title": "Make a change",
          "description": "Explore how a typical action updates the workflow."
        },
        {
          "title": "Review the result",
          "description": "Confirm the simulated outcome and reset to try again."
        }
      ]
    }
  },
  {
    "slug": "demo-recipe-library",
    "title": "Demo · Recipe library",
    "category": "Personal",
    "status": "Delivered",
    "focus": "Search and discovery",
    "deliveredDate": "2026-06-01",
    "lastReviewed": "2026-12-14",
    "summary": "Fictional example exploring search and discovery through a simple, accessible interface.",
    "tags": [
      "TypeScript",
      "SQLite"
    ],
    "sections": [
      {
        "heading": "The challenge",
        "paragraphs": [
          "This is fictional content for reviewing the portfolio layout, not a claim about completed client work.",
          "Imagine a small team relying on scattered information and manual updates. The goal is to bring the most useful information together without adding unnecessary complexity."
        ]
      },
      {
        "heading": "The approach",
        "paragraphs": [
          "Start with the primary user journey, then identify the decisions people need to make at each step. Keep the interface focused on those decisions and make the underlying state explicit.",
          "Separate presentation from business rules so that the workflow can be tested independently and changed without rewriting the interface."
        ]
      },
      {
        "heading": "Design and implementation",
        "paragraphs": [
          "The example uses a responsive layout, clear status indicators and predictable navigation. Empty states and error recovery are treated as part of the normal experience rather than exceptions."
        ]
      },
      {
        "heading": "Outcome and next steps",
        "paragraphs": [
          "In this hypothetical scenario, the result would be a clearer workflow with fewer manual steps. No measured outcomes are claimed. Further work would validate the design with representative users."
        ]
      }
    ],
    "demo": {
      "kind": "simulation",
      "steps": [
        {
          "title": "Open the workspace",
          "description": "Review the fictional starting state."
        },
        {
          "title": "Make a change",
          "description": "Explore how a typical action updates the workflow."
        },
        {
          "title": "Review the result",
          "description": "Confirm the simulated outcome and reset to try again."
        }
      ]
    }
  },
  {
    "slug": "demo-delivery-tracker",
    "title": "Demo · Delivery tracker",
    "category": "Professional",
    "status": "Delivered",
    "focus": "Operational visibility",
    "deliveredDate": "2026-05-01",
    "lastReviewed": "2026-12-14",
    "summary": "Fictional example exploring operational visibility through a simple, accessible interface.",
    "tags": [
      "Java",
      "SQL"
    ],
    "sections": [
      {
        "heading": "The challenge",
        "paragraphs": [
          "This is fictional content for reviewing the portfolio layout, not a claim about completed client work.",
          "Imagine a small team relying on scattered information and manual updates. The goal is to bring the most useful information together without adding unnecessary complexity."
        ]
      },
      {
        "heading": "The approach",
        "paragraphs": [
          "Start with the primary user journey, then identify the decisions people need to make at each step. Keep the interface focused on those decisions and make the underlying state explicit.",
          "Separate presentation from business rules so that the workflow can be tested independently and changed without rewriting the interface."
        ]
      },
      {
        "heading": "Design and implementation",
        "paragraphs": [
          "The example uses a responsive layout, clear status indicators and predictable navigation. Empty states and error recovery are treated as part of the normal experience rather than exceptions."
        ]
      },
      {
        "heading": "Outcome and next steps",
        "paragraphs": [
          "In this hypothetical scenario, the result would be a clearer workflow with fewer manual steps. No measured outcomes are claimed. Further work would validate the design with representative users."
        ]
      }
    ],
    "demo": {
      "kind": "simulation",
      "steps": [
        {
          "title": "Open the workspace",
          "description": "Review the fictional starting state."
        },
        {
          "title": "Make a change",
          "description": "Explore how a typical action updates the workflow."
        },
        {
          "title": "Review the result",
          "description": "Confirm the simulated outcome and reset to try again."
        }
      ]
    }
  },
  {
    "slug": "demo-reading-list",
    "title": "Demo · Reading list",
    "category": "Personal",
    "status": "Delivered",
    "focus": "Personal organisation",
    "deliveredDate": "2026-04-01",
    "lastReviewed": "2026-12-14",
    "summary": "Fictional example exploring personal organisation through a simple, accessible interface.",
    "tags": [
      "React",
      "TypeScript"
    ],
    "sections": [
      {
        "heading": "The challenge",
        "paragraphs": [
          "This is fictional content for reviewing the portfolio layout, not a claim about completed client work.",
          "Imagine a small team relying on scattered information and manual updates. The goal is to bring the most useful information together without adding unnecessary complexity."
        ]
      },
      {
        "heading": "The approach",
        "paragraphs": [
          "Start with the primary user journey, then identify the decisions people need to make at each step. Keep the interface focused on those decisions and make the underlying state explicit.",
          "Separate presentation from business rules so that the workflow can be tested independently and changed without rewriting the interface."
        ]
      },
      {
        "heading": "Design and implementation",
        "paragraphs": [
          "The example uses a responsive layout, clear status indicators and predictable navigation. Empty states and error recovery are treated as part of the normal experience rather than exceptions."
        ]
      },
      {
        "heading": "Outcome and next steps",
        "paragraphs": [
          "In this hypothetical scenario, the result would be a clearer workflow with fewer manual steps. No measured outcomes are claimed. Further work would validate the design with representative users."
        ]
      }
    ],
    "demo": {
      "kind": "simulation",
      "steps": [
        {
          "title": "Open the workspace",
          "description": "Review the fictional starting state."
        },
        {
          "title": "Make a change",
          "description": "Explore how a typical action updates the workflow."
        },
        {
          "title": "Review the result",
          "description": "Confirm the simulated outcome and reset to try again."
        }
      ]
    }
  }
];

// Preview-host-only fixtures; never enabled on the production domain.
const showDemo = typeof window !== "undefined" && window.location.hostname.endsWith(".portfolio-client-6vk.pages.dev") && window.location.hostname !== "portfolio-client-6vk.pages.dev";
export const caseStudies: readonly CaseStudy[] = showDemo ? demoCaseStudies : [];

export const findCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);

export const filterCaseStudies = (studies: readonly CaseStudy[], category: "All" | CaseStudy["category"]) =>
  category === "All" ? studies : studies.filter((study) => study.category === category);

export const isSafeDemoUrl = (href: string) => {
  try { return new URL(href).protocol === "https:"; } catch { return false; }
};

export const isSafeImagePath = (src: string) =>
  /^\/case-studies\/[a-zA-Z0-9/_-]+\.(png|jpg|jpeg|webp|svg)$/.test(src);
