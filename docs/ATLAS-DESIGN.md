# Atlas design system

Atlas is the editorial portfolio explorer at `/universe`. It shares the classic portfolio’s palette, font family, and link component. Its own tokens cover composition, not an independent theme. It is an ordinary, accessible site first: the contour map illustrates the currently selected landmark but never hides content or acts as a required navigation surface.

- **Foundations:** `src/components/universe/design/tokens.css` aliases the classic portfolio palette and defines a spacing scale, readable measures, heading sizes, focus, and the minimum control target. Change shared colours in the portfolio theme, not here.
- **Atoms:** `AtlasButton` provides landmark and action variants on native buttons. `AppLink` is reused from the classic portfolio. `AtlasEyebrow` is the shared section label.
- **Compositions:** `AtlasGuide` pairs the illustrated contour map with real controls. `WorkflowExample` keeps its local example state and keyboard focus together. The route composes them with the original public career evidence.
- **Spacing:** keep related controls near their illustration; use a wider gap before a new reading section. Text may wrap and the page may grow at large sizes. Do not use a fixed-height screen to keep everything above the fold.
- **Checks:** verify 320px with 200% text, 390px, and desktop; check visible focus, keyboard operation, 44px targets, a direct exit to Classic, and reduced motion. Check actual iPhone Safari and Chrome before production. Do not add hover-only interactions, new claims or case studies without approval, or a parallel shared package. Link to the existing shared design-system work (#11) only if there is a second consumer worth sharing with.
