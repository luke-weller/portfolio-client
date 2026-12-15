export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  category: "Personal" | "Professional";
  status: "Delivered" | "In use";
  focus: string;
  fictional?: boolean;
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

// Removable fictional design fixture, not a public work-history claim.
const demoCaseStudies: readonly CaseStudy[] = [
  {
    "slug": "demo-returns-desk",
    "title": "Making warehouse returns easier to triage",
    "category": "Professional",
    "status": "Delivered",
    "focus": "Operations tooling",
    "lastReviewed": "2026-12-14",
    "fictional": true,
    "summary": "A fictional work example: one queue for warehouse returns, with the next action visible on every item.",
    "tags": [
      "React",
      "TypeScript",
      "Spring Boot",
      "MySQL"
    ],
    "sections": [
      {
        "heading": "The problem",
        "paragraphs": [
          "On a Monday shift, the returns desk might have 25 parcels but no reliable way to tell which ones were ready for inspection. Carrier updates lived in one tab, order notes in another, and the shift lead kept the exceptions in a spreadsheet. A parcel scanned twice could look like two separate jobs."
        ],
        "quote": "What do I need to do with this parcel right now?"
      },
      {
        "heading": "What I built",
        "paragraphs": [
          "In this scenario, I owned the queue UI and the API that fed it. I worked with the returns team to sort items by the next action rather than the carrier’s wording. A new operator could scan a label, open the matched order and see whether to inspect, hold or ask for help."
        ],
        "bullets": [
          "Put the blocked reason next to each return, not behind a details screen.",
          "Keep all carrier scans in the audit history, even when they don’t change the queue.",
          "Route unmatched labels to a manual review list instead of silently dropping them."
        ],
        "images": [
          {
            "src": "/case-studies/returns-desk/queue.svg",
            "alt": "Mock returns queue showing three items: inspect, hold and needs review.",
            "caption": "Interface mock-up. Each row shows the next action and why it’s needed."
          }
        ]
      },
      {
        "heading": "Deciding what counted as a new scan",
        "paragraphs": [
          "I kept raw scans separate from the queue state. Replaying the same carrier event records no second job. A late scan stays in the history but cannot move an inspected item back into the queue. The trade-off is one extra projection to maintain, in exchange for a screen operators can trust."
        ],
        "images": [
          {
            "src": "/case-studies/returns-desk/event-flow.svg",
            "alt": "A scan goes into the event log, then an idempotent update refreshes the operator queue.",
            "caption": "A simple flow diagram: raw scans are retained separately from the operator view."
          }
        ]
      },
      {
        "heading": "How I would check it",
        "paragraphs": [
          "These are illustrative acceptance scenarios, not production results. In this example the release starts with one returns desk, with the existing process kept as a fallback."
        ],
        "comparison": {
          "headers": [
            "Scenario",
            "Expected result"
          ],
          "rows": [
            [
              "Same label scanned twice",
              "One return remains in the queue"
            ],
            [
              "Scan arrives after inspection",
              "History updates; inspection stays complete"
            ],
            [
              "No order matches the label",
              "Item appears under Needs review"
            ]
          ]
        }
      }
    ],
    "demo": {
      "kind": "simulation",
      "steps": [
        {
          "title": "Scan return RT-1042",
          "description": "The matching order appears with Inspect as its next action."
        },
        {
          "title": "Scan the label again",
          "description": "The queue still has one return for RT-1042. No duplicate task is created."
        },
        {
          "title": "Mark the parcel inspected",
          "description": "The item leaves the inspection queue. Its scan history remains available."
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
