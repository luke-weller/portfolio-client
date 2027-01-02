# Portfolio atomic design system

One implementation, one theme. The library demonstrates components used by the portfolio, not speculative future functionality. Its directory and reference jumps reuse CardList and PortfolioCard. Every actual component has a named reference, its real variants and supported states, and a live example or link to the actual component in context.

## Structure
- **Foundations:** eleven semantic colour roles, five type sizes, system font, 4px spacing base, responsive content and archive widths, focus and motion. Use a warm light canvas, two dark text levels, and reserve accent for navigation and interaction. Add status colours only when an actual feature needs them.
- **Atoms:** heading, text, link (with a shared decorative direction indicator), button and brand icon. Use native semantic controls, sufficient contrast and visible keyboard focus.
- **Molecules:** portfolio record, plain metadata list, actions, panels, figures, sections, filter group, related links, reference lists, responsive comparison, swatches, proportion bars and disclosure.
- **Organisms:** record collection and section, article, profile, navigation, footer and interactive step walkthrough.
- **Templates:** site shell, home, archive and detail. Work, experience and education share a single responsive record layout.
- **Pages:** portfolio and the six-layer public library.

Dependency direction: foundations → atoms → molecules → organisms → templates → pages. Pass portfolio data into higher-level compositions. Native semantic markup is preferable to adding an abstraction without reusable behavior.

## Layout, type and colour
Use tighter spacing within an item and larger space between sections. Separators belong between sibling records; the surrounding page or section owns its boundary. Records, reference rows and comparisons use named container queries, stacking as available width shrinks or text enlarges. Related navigation uses an intrinsic auto-fitting grid. Major section boundaries use the 2px section-divider-width token, and between-record separators remain 1px. The current primary navigation indicator is twice the section divider width (4px), with both sharing the same lower edge. The footer owns the same section-gap rhythm as other major sections; templates do not add another bottom inset. At 700px and below, the page template extends page-level boundaries and collection separators to the viewport edges while preserving the content gutters; nested components and editorial reading tracks remain contained. The foundations registry is authoritative; generate CSS with `yarn tokens:generate`. Maintain the readable content column, fluid gutters, type scale and reduced-motion preferences.

## Interaction states
- Links navigate; buttons perform an action. Inline links use strong primary text without a default underline, and show an underline on hover, focus and active interaction. Use the shared text link for stand-alone navigation, including the homepage contact link; use the outlined variant for the keyboard skip link. Primary action is prominent, secondary actions restrained. Native disabled applies to buttons only. Actual filter choices use aria-pressed and navigation uses aria-current. A record that navigates has one title link, full-record pointer target, subtle pointer hover/pressed surface and exactly one persistent keyboard focus outline. Noninteractive records have no arrow or focus target.
- The heading destination highlight fades; semantic focus is retained. Keyboard focus on interactive elements must remain visible. The shared skip link moves focus to the main landmark. Step walkthrough announces changes via a live region.
- The portfolio is currently static, with no user-editable forms, radio/checkbox fields, asynchronous saves or feedback notices. Do not retain unused implementations or introduce such states until a real feature calls for them. When that happens, use native labels, accessible validation and meaningful status announcements.

## Accessibility and verification
Use semantic headings, landmarks, accessible names, 44px standalone control targets, contrast of at least 4.5:1 for ordinary text and 3:1 for meaningful control boundaries, and reflow at narrow widths and enlarged text. Automated browser checks cover Chromium desktop/small phone and mobile WebKit, navigation, keyboard focus, accessible roles/states, live walkthroughs, reflow and contrast. They complement, not substitute for, manual assistive-technology testing.

Run token drift, architecture, immutable build, type and browser/accessibility checks. For deliberate visual changes, capture in preflight, review the exact screenshots, update only intentional references and require strict PR checks before merging. Never auto-accept differences. No new packages or paid services without a concrete need.

## Guidance
[Brad Frost: Atomic Design](https://atomicdesign.bradfrost.com/chapter-2/), [NN/g: Visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), [W3C: WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [portfolio UX redesign](../../docs/portfolio-ux-redesign.md).

The [source adoption audit](../../docs/portfolio-code-audit.md) records the actual remaining conditional paths and the removal of unused rules. Automated checks now reject unused or undefined foundation tokens, stale breakpoint catalogues, unimported stylesheets and unreferenced case-study assets.

The layout chapter defines measurable page width and spacing rules from the actual tokens, two viewport width rules plus a short-height rule, content-sized container queries, 44px interaction targets and the two actual motion durations. Reflow, 200% text, user text spacing and normal/reduced motion are acceptance checks; follow WCAG 2.2 AA and disclose separate manual assistive-technology verification.

Foundations use the same visible components for practical demonstrations: proportion bars show actual token values, compact/wide diagrams explain record composition, a real comparison reacts to its container, and shared controls demonstrate focus, motion and readable enlarged text. Detailed rules remain available in disclosures.

The editorial candidate uses #19232f primary text on #faf9f6, #4b5563 supporting text and #1d4ed8 accent. Large title and section headings share the -0.015em tracking token; body text, metadata and item headings keep natural tracking. Five size roles and the system font remain; the larger page-title range helps distinguish introductions from section headings.

The shared detail template deliberately differs from list browsing: the article opens with more whitespace, a title, metadata and lead, then uses the section rhythm rather than repeated dividers. The 65ch reading track centres prose; figures, comparisons, reference collections and related navigation can occupy the existing 760px content width using the same grid. At narrow widths both tracks become one, preserving semantic order and reflow.

Component styles live beside their atoms, molecules, organisms, templates and library page. Foundations contain tokens and global document defaults only. The same LinkArrow handles the visual direction for links, records, directory entries and related navigation; context-specific sizing and positioning remain with the owning component. The unboxed library demonstrations own their interaction state, and the shared walkthrough adapts its heading levels to the surrounding document.
