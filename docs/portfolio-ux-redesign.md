# Portfolio UX redesign — evidence and decisions

**Scope:** design-only revision. Retain the exact supplied biography, titles, descriptions, dates, tags, links, fictional example identification, and all 30 colour tokens. No invented achievements, new imagery, data integration, runtime dependency or production release. The comparison baseline is the approved preview at commit c7317922a125f22e1bf0f9ebbe2065dd6dc2e147. This is expert/secondary research plus implementation and automated testing; it is not a new study of actual recruiters.

## Who the design serves
- Recruiter: determine fit (identity, product engineering role, current/recent experience), see credible evidence, find the contact action and know which links lead to more detail.
- Hiring manager: compare career history and selected projects, inspect decisions, technical scope and outcomes, return to the list without getting lost.
- Owner/general viewer: inspect the existing content, view the design library, and navigate successfully on phone and desktop.

## Audit and research synthesis

| Observed issue in baseline | Evidence-informed principle | Design decision |
|---|---|---|
| Fixed 46% desktop rail repeats identity while the work occupies a narrow right-hand column; phone first screen is consumed by contact, utility, and pinned navigation. | [NN/g homepage principles](https://www.nngroup.com/articles/homepage-design-principles/) and [visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/): emphasize the primary job with scale, contrast, and grouping. [Mobile navigation](https://www.nngroup.com/articles/mobile-navigation-patterns/): content before navigation chrome. | Compact, responsive introductory masthead, strong typographic identity, contextual action group; three visible section links in normal document flow. No fixed left rail, spacer, overlay, or scroll tracking. Utility/social links grouped with credits, still reachable. |
| Selected Work is followed by biography before the professional timeline; archive link is below repeated rows. | [NN/g portfolio research](https://www.nngroup.com/articles/ux-design-portfolios/) surveyed hiring professionals; they value evidence about problem, process, role and contribution. [Information scent](https://www.nngroup.com/articles/information-scent/) supports descriptive links. | Identity, then work and career evidence, then personal background. Preserve honest sample labels; keep selected work hidden in production when none is approved. Surface existing archive links next to headings rather than behind a long list. |
| Date badge consumes a separate desktop column before a card title; title, arrow, date, metadata and tags compete. | [Cards vs. lists](https://www.nngroup.com/articles/cards-component/) distinguishes self-contained heterogeneous records from comparable, consistently structured rows. [Proximity](https://www.nngroup.com/articles/gestalt-proximity/) groups related elements and reduces perceptual noise. | One title-first record molecule: title and affordance, grouped period/context, summary, tags. Selected cases use the grid collection; career history uses aligned list rows; desktop archive comparison still uses its table, small screens stack meaningful cards. Use generous but restrained section rhythm, not a box around every element. |
| Detail pages start with metadata and have indistinct header/body transitions; long comparison rows can require horizontal scrolling. | [Layer-cake scanning](https://www.nngroup.com/articles/layer-cake-pattern-scanning/) and [GOV.UK layout](https://design-system.service.gov.uk/styles/layout/) support descriptive headings and bounded line lengths. [Location cues](https://www.nngroup.com/articles/navigation-you-are-here/) help visitors who land on deep links. | Shared PageHeader title first, compact metadata/action grouping, explicit breadcrumb context, bounded article measure, consistent article sections and low-emphasis related navigation. Short paired comparisons become labelled stacked entries on small screens. |
| Small screen and enlarged text must not lose interaction affordances. | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html): visible unobscured focus; content reflows without page-level horizontal scrolling. | Single source DOM order, real anchors/buttons, labelled links and 44px project targets, wrapping navigation and card content, no clipped hidden layout. Preserve reduced-motion preference and an optional existing-colour signature sweep without blocking reading. |

## Acceptance targets
- Same palette digest and unchanged source data; same routes, existing internal/external links, live simulation and preview-only warnings. No publication of placeholder content.
- Clear hierarchy at 320, 390, 768, 899/900, 1024, 1365 and wide desktop; work grid stacks/reflows; experience archives switch between table and cards; actual paired comparison uses stacked entries on phones.
- Keyboard path from section navigation focuses the target, exposes the relevant archive action and then the first record; browser history and links remain meaningful. No fixed nav obscuring content. Test 200% text enlargement and visible focus.
- All accessible route, interaction, content safety, type, build, secret scan, hosted preview and visual comparison checks pass. The intentional visual references require human inspection before replacement.
- Further validation after approved Kiro content: time-to-find current role, time-to-find project evidence and successful contact task with actual recruiters. Treat the design choices as hypotheses until observed; no claim of conversion or recruiter improvement yet.

## Review refinement
Mobile review identified insufficient separation between major groups. The revised composition uses larger section typography, a restrained accent cue on major headings, actual section dividers and more predictable vertical spacing. Work metadata is stacked consistently rather than wrapping unpredictably; career records have room between their dividers, with related data still grouped closely. Owner also requested removal of the editorial warning banners, inactive résumé placeholder and long placeholder notes. The compact “Fictional example” status remains on sample work and the production content filter remains intact: this removes chrome, not factual distinction. No genuine biography, case-study narrative or colour token is changed.

## Simplification review

The owner subsequently requested removal of the decorative name shimmer and original loading animation. No loading animation remains in the current application. Remove the name sweep, its dedicated wrapper and three effect-only colour tokens, and obsolete loading-animation credit; retain the remaining colour values, desktop pointer spotlight and reduced-motion support.


## End-to-end visitor journey (January 1, 2027)

The hiring audience needs to identify the candidate's product-engineering focus, find a few relevant work samples, understand the person's contribution and evidence, see career context, and contact them. [NN/g's portfolio study](https://www.nngroup.com/articles/ux-design-portfolios/) surveyed hiring professionals and recommends concentrating on a small number of relevant case studies, making them easy to scan and including the problem, contribution, process and verified results. [NN/g's minimalist heuristic](https://www.nngroup.com/articles/aesthetic-minimalist-design/) supports reducing low-value interface detail rather than hiding essential actions. [W3C's page structure tutorial](https://www.w3.org/WAI/tutorials/page-structure/) informs native landmarks and meaningful headings. These findings are design inputs, not evidence from actual hiring-manager testing of Luke's site.

Decisions:
- One ordinary visible portfolio navigation (Home, Work when there is published or review work, Experience and About) and one consistent footer. Direct routes and older homepage fragments remain usable; technical design-library chapters have local context navigation.
- The home introduction has the candidate's name, role, concise existing statement and contact action. Make work the first substantial task; four recent role summaries link to the full career list, including the earlier-career page and education. The About section stays below work and experience, with existing contextual links.
- Use the same card collection for work and experience archives, eliminating parallel desktop table and mobile card data/markup. Keep true comparison tables only when related values need comparison, with an alternative stacked presentation on narrow screens. Cards show title, concise teaser, and essential status/date; methods and technology context move into article pages.
- Article headers provide context and the opening paragraph once. Put detailed contributions, diagrams, evidence and related work in the reading flow, with supporting tags and resources at the end. Preserve simulations, the factual distinction of fictional examples, all approved content and the palette.
- Verify the end-to-end route from home to work, case study, experience, earlier career and contact in the existing Playwright projects, including keyboard navigation, direct routes, old fragments, reflow and accessibility. The first case-study tile remains visible on a 320px phone; no marketing surveys or invented human usability results are claimed.

Owner approved the exact revised first-person career narrative for this design pass. The home About section links directly to the five career destinations; the detail pages retain brief introductions and meaningful story headings. Earlier Career places the story before the complete historic list. Contextual inline links use structured text and the shared Link/Text composition, not another narrative-specific interface. The public copy contains no additional outcome metrics, client identities or confidential project details.

### Experience-page role detail

Expanded the work narrative while keeping the previously approved career story and compact archive cards. Public employer role descriptions informed the scope and vocabulary; they do not establish the person's historical duties or specific achievements. The additions rely on already documented responsibilities, tools and employment history, with general role context distinguished from individual contribution. No customer names, internal systems, new metrics, or unsupported project claims were added.

Research references (comparable roles, not proof of individual work):
- [Levrx software developer job description](https://levrx.com/wp-content/uploads/2024/09/Job-Description-Software-Developer-java-mid-level.pdf): full lifecycle, desktop/mobile development, integration and testing.
- [Netcompany services](https://netcompany.com/services/) and [IT consulting perspective](https://netcompany.com/starting-out-in-it-consulting/): client requirements, integration, collaborative delivery.
- [Flight Centre Group web design role](https://careers.fctgcareers.com/en/job/533392/web-designer-rsa): design systems, behavioural research and optimisation; contemporary comparable scope, not Luke's historical tools.
- [Flight Centre Business Travel business development](https://careers.fctgcareers.com/en/job/533915/fcbt-business-development-manager-london-uk) and [travel consultant](https://careers.fctgcareers.com/cw/en/job/533224/travel-sales-consultant-bromley-uk): relationship-based sales, travel planning and service.

### Design-change preflight

Intentional design changes should not generate expected-failure PR notifications. Before opening a PR for a visual change, dispatch the existing CI workflow manually on its feature branch (or use the equivalent local, pinned-browser preflight). The manual feature-branch check runs the full build, functional, accessibility and secret checks and publishes candidate screenshots as review evidence, without comparing changed visuals against the old references. Review each changed or new candidate and commit only the intentional approved references. Then open the PR: normal required CI remains strict, including the visual comparison, with no automatic acceptance or skipped checks. Manual checks on develop or main are strict as well. An unexpected functional/accessibility failure or an unreviewed visual change in a PR remains a real failure.


### Atomic library information architecture

The library is a six-entry directory: Foundations, Atoms, Molecules, Organisms, Templates and Pages. Colour, type, spacing and responsive layout/motion are nested in Foundations; native control states live in Atoms; fields, validation and notices in Molecules; the full form workflow in Organisms. Templates document shared structural and responsive rules; Pages link to the real implementations. Old forms/state deep links resolve to the Molecules fields section.

Accessibility: a shared keyboard skip link targets the unique main landmark; native label associations, role/state announcements, form live-region feedback, heading hierarchy, text reflow and colour contrast are checked by automated browser tests. These checks do not constitute a manual screen-reader audit. Use VoiceOver/NVDA to confirm announcements, navigation and form recovery before claiming manual assistive-technology verification.

When no manual-dispatch connection is available, a deliberate push to a feature/*-preflight branch runs the same candidate-only check and uploads reviewed-source candidates, without opening a PR. PRs never use that mode, even if their source branch has the preflight suffix.


### Simplified visual foundations

Owner requested a calmer, cleaner and accessible colour/type system. Preserve the exact navy canvas and cyan-blue accent, with two text levels, one standard surface and hover treatment, one decorative divider and distinct accessible control boundary. Keep the three semantic feedback colours and written status labels; use a shared neutral feedback background. Retire unused colours, ornamental pointer glow and its event listeners, redundant separator/background variants, and tiny or unused type sizes. The system font remains; five shared size roles are title, section, emphasis (lead/card titles), body and metadata. Use semibold headings and existing whitespace instead of decorative accent marks.

The smaller palette and role-based typography are demonstrated in the Foundations library, and component usages adopt the actual tokens. Reference: [NN/g visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) and [W3C WCAG contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) / [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast). Check normal text combinations at 4.5:1, meaningful control boundaries at 3:1, reflow, focus, labelled states and manual visual review. No new fonts, dependencies, colour themes or production changes.


### Record flow and focus refinement

Phone feedback revealed duplicated lines at archive headers and between homepage sections, and a full-section focus rectangle after navigating to About. Use one record molecule everywhere: work, experience, education and other records share heading, optional metadata/description, one genuine link and optional tags. Stack on phones and align title/metadata beside description on wide displays. The collection owns separators only between siblings; page and major-section boundaries supply their own single separator. Increase section headings to 26px nominal, place collection navigation after the records, and use larger separation between major groups than within each record.

Navigation now moves focus to the destination heading, not the entire noninteractive section. The destination underline fades in 800ms and respects reduced motion; actual interactive keyboard focus remains persistent and is never animated away. Links have one focus indicator, pointer-only hover and temporary pressed states; there is no selected record state. Current-page navigation uses aria-current; buttons that toggle use aria-pressed. All content, factual labels and brand colours are retained.

### Remove speculative library-only components

Owner confirmed that forms and choice controls are not used in his portfolio. Remove the native form atoms, field and choice molecules, save-demo organism, unused notice component and busy-only button state, their styles and their obsolete tests and screenshots. The actual site still uses buttons in the walkthrough and filters, link controls, records, panels, figures, reference lists and the design library's required navigation. Use the primary button for the real Next action in the walkthrough. The three feedback colours are retired until a real feature needs them; current palette has ten functional role tokens. Legacy state/forms URLs point to the relevant existing library chapters. Earlier historical descriptions of form examples and the 13-token palette above are superseded by this scope decision. Maintain meaningful keyboard, focus, selected, disabled, pressed and hover states for the controls that really exist, plus automated accessibility and live-region checks.
