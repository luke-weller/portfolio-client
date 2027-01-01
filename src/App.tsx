import { useEffect } from "react";
import type {
  SpotlightVarName,
  SpotlightVars,
} from "./types/app";
import "./App.css";
import PortfolioLayout from "./components/portfolioLayout/PortfolioLayout";
import WorkPage from "./components/workPage/WorkPage";
import ExperiencePage from "./components/experiencePage/ExperiencePage";

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const isExperienceArchiveRoute = currentPath === "/experience";
  const isWorkRoute = currentPath === "/work" || currentPath.startsWith("/work/");
  const isStandaloneRoute = isExperienceArchiveRoute || isWorkRoute;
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

  if (isStandaloneRoute) {
    return (
      <div className="App-body">
        {isWorkRoute ? (currentPath === "/work" ? <WorkPage /> : <WorkPage slug={currentPath.slice(6)} />) : <ExperiencePage />}
      </div>
    );
  }

  return (
    <div className="App-body">
      <PortfolioLayout />
    </div>
  );
}

export default App;
