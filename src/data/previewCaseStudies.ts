import type { PreviewCaseStudy } from "./caseStudies";

// Fictional editorial fixtures only. These do not describe Luke's employment,
// a real client, a shipped product, or measured results.
export const previewCaseStudies: readonly PreviewCaseStudy[] = [
  {
    slug: "example-order-status",
    title: "Making complex order progress understandable",
    summary: "A fictional example of turning fragmented events into a configurable, user-friendly progress tracker.",
    category: "Professional",
    status: "Illustrative",
    focus: "Product discovery · workflows · full stack",
    methods: ["Product discovery", "UX", "Event-driven design"],
    sections: [
      { heading: "The problem", paragraphs: [
        "Imagine a retailer where order updates arrive from different services, but support teams and customers cannot easily tell what has happened or what comes next.",
        "The example starts with a business question: how can a single experience explain progress without exposing implementation details?"
      ] },
      { heading: "Approach and contribution", paragraphs: [
        "An example product-engineering approach is to map the customer journey with business stakeholders, define the meaning of each state, and build a small end-to-end workflow before expanding its scope."
      ], images: [{src: "/case-studies/example-order-status.svg", alt: "Fictional order received, preparing and dispatched workflow, with two event sources feeding a shared timeline.", caption: "Illustrative diagram, not a real employer system."}] },
      { heading: "Decisions and trade-offs", paragraphs: [
        "Keep source events separate from the user-facing timeline. Prefer clear state names, explicit unknown states and configurable transitions to coupling the interface to a single integration."
      ], comparison: {headers: ["Challenge", "Example decision"], rows: [["Different event formats", "Normalise into a shared workflow"], ["Delayed updates", "Show last confirmed state"], ["Changing business rules", "Keep transitions configurable"]]} },
      { heading: "Outcome and evidence", paragraphs: [
        "Replace this section with verified deliverables and real, company-approved outcomes. Useful measures could include task completion, time to understand status and support enquiries. No results are claimed in this example."
      ] }
    ],
    demo: {kind: "simulation", steps: [
      {title: "Order received", description: "Example order #1042 is confirmed. The customer sees the next expected step."},
      {title: "Preparing", description: "A fictional fulfilment event advances the visible timeline."},
      {title: "Awaiting carrier update", description: "The last confirmed state stays visible instead of guessing."},
      {title: "Dispatched", description: "A fictional carrier event updates the customer-facing status."}
    ]}
  },
  {
    slug: "example-booking-journey",
    title: "Simplifying a mobile booking journey",
    summary: "A fictional example of using discovery, design and experimentation to reduce friction in a purchase flow.",
    category: "Professional",
    status: "Illustrative",
    focus: "UX research · interaction design",
    methods: ["User research", "Atomic design", "Accessibility"],
    sections: [
      { heading: "The problem", paragraphs: [
        "Imagine an event-booking product with a dense mobile form. Visitors need to choose a time, understand the total cost and complete a reservation without losing their place."
      ] },
      { heading: "Approach and contribution", paragraphs: [
        "An illustrative discovery pass maps the journey, identifies unanswered questions and tests a shorter path with representative users. Shared interface components make the design easier to apply consistently."
      ], images: [{src: "/case-studies/example-booking-journey.svg", alt: "Fictional before and after mobile booking forms, contrasting a long form with a focused choice and clear total.", caption: "Recreated example screens using fictional data."}] },
      { heading: "Decisions and trade-offs", paragraphs: [
        "Make the total visible before confirmation, preserve valid input across steps, and keep errors near the affected field. Avoid concluding that fewer fields automatically means better outcomes."
      ], bullets: ["Accessible field labels and errors", "Responsive component states", "A defined success measure before testing"] },
      { heading: "Outcome and evidence", paragraphs: [
        "Insert real, approved research findings, the changes actually delivered and measured results when available. Possible measures include booking completion and error-recovery rates. This example contains no measured outcomes."
      ] }
    ],
    demo: {kind: "simulation", steps: [
      {title: "Choose a time", description: "A fictional visitor selects a 10:30 session."},
      {title: "Review details", description: "The interface shows the full example total and selected time before asking for confirmation."},
      {title: "Confirm", description: "The simulated request is complete. No real reservation or payment is made."}
    ]}
  },
  {
    slug: "example-ai-assisted-modernisation",
    title: "From a large prototype to incremental delivery",
    summary: "A fictional modernisation example showing how AI-assisted exploration can become independently testable product improvements.",
    category: "Personal",
    status: "Illustrative",
    focus: "Product strategy · AI-assisted delivery",
    methods: ["Design systems", "AI-assisted development", "Delivery"],
    sections: [
      { heading: "The problem", paragraphs: [
        "Imagine a support dashboard with inconsistent patterns and a long backlog. The business wants to see a coherent future experience without releasing unrelated changes in a single risky update."
      ] },
      { heading: "Approach and contribution", paragraphs: [
        "Use AI-assisted prototyping to explore the intended experience quickly. Keep the prototype separate from the release path, then agree the smallest independently valuable improvement with the team."
      ], images: [{src: "/case-studies/example-ai-modernisation.svg", alt: "A fictional delivery process from discovery and prototype through scoped story, review, release and measurement.", caption: "Illustrative delivery workflow; not a claim of an actual release."}] },
      { heading: "Decisions and trade-offs", paragraphs: [
        "Extract reusable foundations first where necessary, but slice work around user-visible outcomes. Use precise acceptance criteria, review, testing and rollback plans appropriate to each slice."
      ], bullets: ["Preserve established business behaviour", "Review a small, testable change", "Keep prototype and production evidence separate"] },
      { heading: "Outcome and evidence", paragraphs: [
        "Replace this with the actual approved project scope, adopted changes, delivery evidence and measured effects. AI-assisted speed alone is not proof of product value."
      ] }
    ],
    demo: {kind: "simulation", steps: [
      {title: "Frame the problem", description: "Fictional stakeholders agree on one recurring dashboard problem."},
      {title: "Explore a prototype", description: "An illustrative design shows an alternative workflow."},
      {title: "Choose the first slice", description: "A small independently testable story is selected."},
      {title: "Review and measure", description: "The example shows what evidence would be needed before claiming an improvement."}
    ]}
  }
];
