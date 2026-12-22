import { lazy, Suspense, useEffect, useState } from "react";
import type {
  AppRevealStage,
  SpotlightVarName,
  SpotlightVars,
} from "./types/app";
import "./App.css";
import IntroLoader from "./components/introLoader/IntroLoader";
import PortfolioLayout from "./components/portfolioLayout/PortfolioLayout";
import WorkPage from "./components/workPage/WorkPage";
import ExperiencePage from "./components/experiencePage/ExperiencePage";

const Universe = lazy(() => import("./components/universe/Universe"));

const REVEAL_SEQUENCE_DURATION_MS = 3600;
const INTRO_SEEN_STORAGE_KEY = "portfolio-intro-seen";

const getHasSeenIntro = () => {
  try {
    return globalThis.sessionStorage.getItem(INTRO_SEEN_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};

const isReloadNavigation = () => {
  const navigationEntries =
    globalThis.performance.getEntriesByType("navigation");
  const navigationEntry = navigationEntries[0] as
    | PerformanceNavigationTiming
    | undefined;
  return navigationEntry?.type === "reload";
};

const markIntroSeen = () => {
  try {
    globalThis.sessionStorage.setItem(INTRO_SEEN_STORAGE_KEY, "1");
  } catch {
    // Ignore storage access failures and keep default behavior.
  }
};

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const isExperienceArchiveRoute = currentPath === "/experience";
  const isWorkRoute = currentPath === "/work" || currentPath.startsWith("/work/");
  const isUniverseRoute = currentPath === "/universe";
  const isStandaloneRoute = isUniverseRoute || isExperienceArchiveRoute || isWorkRoute;
  const [shouldRunIntro] = useState(
    () =>
      !globalThis.matchMedia?.(
        "(max-width: 1024px), (prefers-reduced-motion: reduce)",
      )?.matches &&
      (isReloadNavigation() || !getHasSeenIntro()),
  );

  const [revealStage, setRevealStage] = useState<AppRevealStage>(
    shouldRunIntro ? "idle" : "done",
  );

  useEffect(() => {
    const root = document.documentElement;
    let rafId: number | null = null;
    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;

    const setSpotlightVar = (name: SpotlightVarName, value: string) => {
      root.style.setProperty(name, value);
    };

    const initialSpotlight: Partial<SpotlightVars> = {
      "--cursor-x": `${cursorX}px`,
      "--cursor-y": `${cursorY}px`,
      "--spotlight-opacity": "0",
    };
    setSpotlightVar("--cursor-x", initialSpotlight["--cursor-x"] ?? "0px");
    setSpotlightVar("--cursor-y", initialSpotlight["--cursor-y"] ?? "0px");
    setSpotlightVar(
      "--spotlight-opacity",
      initialSpotlight["--spotlight-opacity"] ?? "0",
    );

    const updateSpotlightPosition = () => {
      setSpotlightVar("--cursor-x", `${cursorX}px`);
      setSpotlightVar("--cursor-y", `${cursorY}px`);
      rafId = null;
    };

    const handleMouseMove = (event: MouseEvent) => {
      cursorX = event.clientX;
      cursorY = event.clientY;
      setSpotlightVar("--spotlight-opacity", "1");

      rafId ??= globalThis.requestAnimationFrame(updateSpotlightPosition);
    };

    const hideSpotlight = () => {
      setSpotlightVar("--spotlight-opacity", "0");
    };

    globalThis.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });
    globalThis.addEventListener("mouseleave", hideSpotlight);
    globalThis.addEventListener("blur", hideSpotlight);

    return () => {
      globalThis.removeEventListener("mousemove", handleMouseMove);
      globalThis.removeEventListener("mouseleave", hideSpotlight);
      globalThis.removeEventListener("blur", hideSpotlight);

      if (rafId !== null) {
        globalThis.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (isStandaloneRoute) {
      markIntroSeen();
    }
  }, [isStandaloneRoute]);

  useEffect(() => {
    if (isStandaloneRoute) {
      return undefined;
    }

    if (revealStage !== "revealing") {
      return undefined;
    }

    const doneTimeoutId = globalThis.setTimeout(() => {
      setRevealStage("done");
    }, REVEAL_SEQUENCE_DURATION_MS);

    return () => {
      globalThis.clearTimeout(doneTimeoutId);
    };
  }, [isStandaloneRoute, revealStage]);

  const handleIntroComplete = () => {
    markIntroSeen();

    globalThis.requestAnimationFrame(() => {
      setRevealStage("revealing");
    });
  };

  if (isUniverseRoute) {
    return (
      <Suspense fallback={<main><a href="/">Back to classic portfolio</a></main>}>
        <Universe />
      </Suspense>
    );
  }

  if (isStandaloneRoute) {
    return (
      <div className="App-body">
        {isWorkRoute ? (currentPath === "/work" ? <WorkPage /> : <WorkPage slug={currentPath.slice(6)} />) : <ExperiencePage />}
      </div>
    );
  }

  const isRevealAnimationEnabled = shouldRunIntro;
  const isRevealActive = isRevealAnimationEnabled && revealStage !== "idle";

  return (
    <div
      className={`App-body${isRevealAnimationEnabled ? " App-body--staged" : ""}${isRevealActive ? " App-body--reveal" : ""}`}
    >
      {shouldRunIntro && <IntroLoader onComplete={handleIntroComplete} />}
      <PortfolioLayout />
    </div>
  );
}

export default App;
