# Lean portfolio and atomic adoption audit

The owner asked the code and design library to represent what the portfolio actually uses, with new variants added only when needed. This is a source and rendered-route audit, not a claim that every future design problem has been solved.

## Findings and resolution

| Area | Finding | Current approach |
| --- | --- | --- |
| Foundations | Two spacing tokens existed only in the catalogue; the registry advertised three breakpoint thresholds no longer used and omitted 600px. | Remove the unused tokens. Declare the three actual layout transitions (600, 700 and 899 CSS px) and enforce alignment against the styles. Ten functional colour roles, five type roles and 41 total foundation tokens. |
| Atoms | Unused form controls, busy-only button mode, duplicated link-kind override. | Remove demo-only controls/states. Native Button and Link own meaningful interactions; links infer their type from the URL. |
| Molecules | Multiple record presentations, unnecessary standalone table wrapper, repeated manual link-run formatting. | One record molecule and collection; paired evidence in one responsive comparison implementation; shared linked text for About, articles and credits. |
| Organisms | Unused save workflow and unnecessary optional presentation properties. | Remove speculative workflow; retain real navigation, record collections, article sections, footer, profile and step walkthrough. |
| Templates/pages | Duplicate article data shapes and transformation, stale form gallery, duplicated profile-credit JSX. | One typed article content contract, real component inventory in the gallery, structured credits rendered by the shared molecule. |
| Repository | Default test command pointed at unused CRA test setup; HTML had template boilerplate. | Default test command runs real design tests; remove eject command and stale comments. Keep existing build and hosting. |

## Actual usage and deliberate conditional behavior

- All TypeScript modules and authored CSS files are reachable from the app. All foundation token names are used by authored code/styles or another declared token.
- CSS/media-query thresholds agree with the visible layout guide; all checked-in case-study illustrations are referenced in content.
- Lower atomic layers never import higher layers or business content; page renderers use explicit design-system exports. Links and buttons come from the shared atoms.
- The public design library is itself a real route: its directory, swatches, disclosure and reference-list compositions are legitimate used components. Record, article and step examples use the exact rendering implementations that appear on the portfolio.
- Keep the explicitly requested conditional archive filter (appears when there are six studies), publication/preview separation, safe external demo links, image validation and optional related-study links for approved content. These are already wired into real routes and are not independent speculative component families. Empty approved case-study data and synthetic fixtures remain deliberately separate.
- Keep the existing React/TypeScript/CRA tooling and pinned browser test setup. No additional dependency, framework, hosting service or production changes.

## Verification

Source tests establish atomic layer direction, import reachability, token and breakpoint consistency, asset references, no unused form family, actual palette/type roles and contrast. Browser checks cover real journeys, keyboard focus, current/selected states, step walkthrough announcements, mobile and desktop reflow, text enlargement, automated WCAG checks and reviewed visual references. Automated checks do not imply manual VoiceOver/NVDA certification.

The developer-facing gallery mirrors the actual reusable components; the molecule and organism inventories are progressively disclosed rather than adding unrelated demo pages. Reassess genuinely needed additions when real case studies or persistent services arrive.


Follow-up visual feedback replaced skill/method pills with one noninteractive, wrapping metadata list, retired the unused tag atom and pill-radius token, and moved skills out of compact card records. The destination-highlight duration is now an actual shared motion token, contextual link padding has an accurate role name, and the layout chapter presents the real breakpoints before the progressively disclosed technical token reference.


The homepage introduction and first content section use the same single divider and spacing rhythm as later major sections. Pointer hover styles apply only where an actual hover-capable pointer exists; focus indicators stay available for keyboard interaction and no sticky touch-hover style implies a record is selected.


The sticky primary navigation remains in document flow and measures its rendered height to set the scroll offset, including when enlarged text wraps links. Very short viewports return to normal in-flow navigation. Detail pages provide a single existing breadcrumb link to the relevant archive. Keep persistent keyboard focus visible below the header and check scroll/anchor behavior, screen-reader semantics, actual accessible names, states, reflow and reduced motion on every UI change.

The dedicated About page reuses the detail template and article sections. The homepage teaser derives from the same approved narrative; the primary navigation links to the dedicated page while the original home fragment remains reachable.

## Responsive composition follow-up

The existing palette is unchanged: a semantic section-boundary alias (42 foundation tokens, eleven colour roles) distinguishes major page groups from subtle row separators. Tighter records and stronger headings improve scanning while preserving the 44px target. The layout catalogue now declares two viewport rules (600px and 700px) and three named, rem-based container rules (records at 50rem, references at 40rem and comparisons at 36rem). Content determines the grid; related navigation wraps intrinsically and one card fills its row. No layout animation, hidden overflow or viewport-only table assumption.

The colour and typography examples now share the semantic reference-list composition: each label, sample, token and explanation belongs to one visibly separated row. Spacing samples are likewise grouped, with no nested decorative card family.

## Layout standards

The layout chapter now distinguishes page composition, viewport and container behaviour, interaction/motion, and acceptance criteria. The registry declares the existing 360px height query and CI checks that declaration against the actual styles. Rules are grounded in W3C WCAG 2.2 reflow, resize text, text spacing, focus not obscured, target size and reduced-motion guidance; the portfolio retains its stricter 44px standalone target. No new layout variants, palette colours or motion tokens.

## Visual-first layout foundations

The standards chapter now opens each group with a reusable proportion diagram, actual responsive comparison, sizing/focus and motion controls, or text reflow example. The bars derive from the token registry; static diagrams are captioned and do not impersonate interactive controls. Shared atoms and molecules power the interactive samples, which respect system motion and are covered by browser assertions. Precise standards remain under labelled disclosures.

## Colour and typography refinement

Owner-approved primary text change to #e2e8f0 and subtle -0.015em tracking for title and section heading variants. The palette still has eleven semantic colour roles, the same background and accent, and five type sizes. Three illustrative SVGs use the updated text value; no fonts or colour roles were added. The heading tracking is an actual shared token (43 total foundation tokens). Existing contrast, reflow and user-spacing checks remain required.

## Atomic ownership cleanup

After the editorial layout update (44 foundation tokens), the mixed foundations/primitives stylesheet was split among the existing component owners and removed. Collection separators belong to CardList; footer and navigation styles belong to their organisms. Only tokens and site-level defaults remain in foundations. Reuse the shared reading measure, remove redundant classes and unused table rules, and keep link direction with the LinkArrow atom. Library samples own local interaction state; the nested simulation uses the same heading-level contract as other organisms. This is a scoped maintenance pass, not another visual redesign.
