# Portfolio atomic design system

One implementation, one theme, no parallel visual library. The route-level UI is inside this directory; application data and the route dispatcher are separate.

## Structure
- **foundations**: semantic colour, type, spacing (4px base), border, sizing, focus and motion tokens; global primitives and app-shell styling. Existing dark palette retained. Use tokens before adding local styling.
- **atoms**: heading, text, link, button and tag primitives. Link handles external/internal treatment; Button uses semantic native disabled and selected states. Focus is visible and controls use a 44px project target.
- **molecules**: portfolio card (shared by case studies and experience), tag list, actions, notices, panel, figure, section, filters, data table, related links.
- **organisms**: card list, primary/breadcrumb/related navigation, profile introduction, section navigation, portfolio footer, step simulation.
- **templates**: site shell, home, archive and detail page. The archives use the same title-led card collection at all screen sizes. The detail template works for positions and case studies.
- **pages**: home, selected work archive/detail, experience archive/detail and public design library. Data is passed into these compositions; do not duplicate component behaviour or styles in pages.

Dependency direction: foundations → atoms → molecules → organisms → templates → pages. Lower layers do not import higher layers. Native semantic elements are retained when an extra component would add no reusable behaviour (lists, table markup within the table molecule, landmarks, blockquote).

## Usage and accessibility
- Base spacing is 4px, role-based through the token scale. Use smaller gaps within related labels/controls and bigger gaps across groups; no claim that NN/g mandates this grid.
- Prefer a Link for navigation, Button for an action. Cards have one link, not nested interactive elements; do not dim other cards on hover. Use actual labels and headings, and ensure focus remains visible in the document flow.
- Shared states: normal/hover/focus-visible, disabled, busy, selected (aria-pressed), empty archive, informational/success/warning/error notice and end-of-simulation controls. The gallery demonstrates future-use status states; no artificial loading/error UI on a static route. Unknown slugs have a recoverable not-found page. A future async component must specify loading, error, success and empty states before introducing it.
- Keep 44px target for standalone controls (project design choice, stronger than minimum WCAG 2.5.8 where applicable). Inline text links are distinct exceptions.
- Verify light/dark contrast of any new theme, keyboard interaction, responsive overflow, reduced motion and actual rendered pages. A component gallery is an example and audit aid, not a substitute for page testing.
- Extend role write-ups with optional structured details and caseStudySlugs on experience data. The stable slug defines the route; links to organisations remain separate. Real related work must be approved, and fictional example articles are never used as evidence.

## Research
- Brad Frost, [Atomic Design Methodology](https://atomicdesign.bradfrost.com/chapter-2/) — components and real pages developed together, not a waterfall.
- React, [Thinking in React](https://react.dev/learn/thinking-in-react) — composition boundaries, data-driven components and state ownership.
- Nielsen Norman Group, [Design Systems 101](https://www.nngroup.com/articles/design-systems-101/) — shared standards, component guidance and patterns.
- W3C, [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — accessible names, focus, keyboard use, target sizes, reflow and contrast. This implementation is not a claim of complete WCAG conformance.

## Acceptance and adoption
Home cards, archive links, case-study detail, experience detail, diagrams, filters and step controls use the same atoms/molecules/organisms/templates. The public /design-system route demonstrates those actual imports. Automated checks prohibit orphaned TypeScript source modules, reversed layer imports and bypassing shared controls. TypeScript rejects unused locals and parameters. No new package, paid provider or separate framework. This refactor provides a package-ready boundary; cross-repository package adoption is a separate integration decision.

## Hardening pass and continuous verification
The token registry is the authoritative data source for generated CSS and the public style guide. Update the registry and run yarn tokens:generate; CI rejects stale generated CSS. Colour roles explicitly separate decorative borders from control-identifying boundaries, and component usage guidance appears beside the live examples. The page-level profile data is passed into a generic navigation/profile organism.

The existing required Checks job runs the token-drift and architecture checks, strict TypeScript, immutable build, then desktop/small-phone Chromium and mobile WebKit browser tests. Browser assertions cover reflow, text enlargement, focus, navigation, role and synthetic case-study routes, style-guide interactions and automated accessibility. Automated WCAG checks complement rather than replace human/assistive-technology testing.

Visual references are stored only after a reviewed capture from the pinned runner/browser. Missing or changed references fail CI; no CI job auto-accepts screenshots. Failure evidence is retained for three days. Browser tests run against a local built site and a synthetic production-shaped hostname; no real production requests, powered services, secrets, schedules, paid runners or permission changes.

## State contracts and forms
The public States and forms section is the state catalogue. Each component exposes only meaningful states: native hover, focus, active, disabled and checked/selected semantics; Button adds busy and a contextual busy label. Field composes shared Input, Select and Textarea atoms with a visible label, required indicator, associated hint and validation message; only an error sets aria-invalid. Choice groups use native checkboxes/radios and fieldset/legend. Keep validation close to the control and preserve entered values. Use one Notice with semantic tones for all feedback. Announce dynamic status through a live region, not static examples. Do not create a disabled link, a separate error-button component, or a custom widget where native semantics work. Static pages do not invent loading states; future async data patterns must supply appropriate loading, empty, error/retry and success behaviour. The demo simulates a local save without persistence or network requests.

References: [W3C form validation](https://www.w3.org/WAI/tutorials/forms/validation/), [W3C user notifications](https://www.w3.org/WAI/tutorials/forms/notifications/), [NN/g form error guidelines](https://www.nngroup.com/articles/errors-forms-design-guidelines/).

## Composition rules
Promote a repeated UI arrangement only when it has a cohesive purpose and common behaviour. The shared CardSection organism combines a section heading, CardList, optional contextual notice and visible archive action; home and archive detail pages use it. ArticleSection composes text, lists, optional quotes, comparisons and figures for both case studies and position write-ups; LinkedParagraph reuses Text and Link for structured contextual prose in About and articles; pages retain only data and publication decisions. The archive uses the same CardList organism as other collections; ResponsiveComparison renders actual paired evidence as a table on larger screens and a stacked reference list on narrow screens. The colour chapter uses one ColourSwatches molecule for core and supporting tokens. The archive template receives its navigation rather than knowing the portfolio owner. Document each new reusable pattern in the public gallery and adopt it at its real call sites; avoid wrappers for markup without a recurring purpose.

## Library navigation
The public library uses a concise group directory and focused, directly linkable chapters instead of one long mobile page. Semantic Definition List reference rows replace the token and state tables on all viewports; the shared archive list is consistent across viewport sizes and real comparison content retains its accessible responsive pattern. Supporting technical references are progressively disclosed, with native details and summary controls. The original hash links remain valid. Use the catalogue for discovery and individual chapters for deeper reference.

## Editorial redesign
The site template owns one visible primary navigation and shared footer. Home has a compact profile introduction followed by work, four role summaries and About. Work, experience and archive lists use the identical title-led card molecule; the collection controls the grid/list composition. PageHeader places the article introduction once, while paired comparisons stack through ResponsiveComparison. Colour roles are unchanged. The research decisions, acceptance targets and limitations are documented in [portfolio UX redesign](../../docs/portfolio-ux-redesign.md).


The public library follows the code hierarchy: Foundations, Atoms, Molecules, Organisms, Templates, Pages. Foundation topics are nested under Foundations; state examples live with the nearest owning component. The layout guide documents the actual tokens, responsive breakpoints, widths, gutters, control sizing and focus rules. The site layout includes a keyboard skip link and one main landmark per page. Browser tests check native semantics, focus, labels, state and live feedback; a manual assistive-technology pass is still a separate verification step.


Use the 13 role-based colour tokens and five type sizes in the source registry. Preserve the navy/blue identity, with two text levels and one accent for interaction. Semantic feedback colours retain text labels; no extra decorative colour families or cursor effects. Title sizes are fluid and the remaining type sizes are rem-based. New variants require a concrete accessibility or product need.


Portfolio records are one title-led molecule and one collection organism. Optional metadata and tags are data, not separate styles. The responsive record stacks on narrow widths and uses a two-column content arrangement on wide screens. Separators belong between collection records, not at both the collection and page boundary. The keyboard focus indicator belongs to the actual interactive target and persists while focused; destination heading highlights are transient decoration and do not remove semantic focus.
