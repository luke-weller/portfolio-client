import { useEffect } from "react";
import type {
  SpotlightVarName,
  SpotlightVars,
} from "./types/app";
import "./design-system/foundations/app-shell.css";
import HomePage from "./design-system/pages/HomePage";
import {WorkArchive, CaseStudyDetail} from "./design-system/pages/WorkPage";
import {ExperienceArchive, ExperienceDetail} from "./design-system/pages/ExperiencePage";
import {DesignSystemPage} from "./design-system/pages/DesignSystemPage";
import {DetailTemplate, Link} from "./design-system";

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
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

  let page;
  if (currentPath === "/") page = <HomePage />;
  else if (currentPath === "/work") page = <WorkArchive />;
  else if (currentPath.startsWith("/work/")) page = <CaseStudyDetail slug={currentPath.slice(6)} />;
  else if (currentPath === "/experience") page = <ExperienceArchive />;
  else if (currentPath.startsWith("/experience/")) page = <ExperienceDetail slug={currentPath.slice(12)} />;
  else if (currentPath === "/design-system") page = <DesignSystemPage />;
  else if (currentPath.startsWith("/design-system/")) page = <DesignSystemPage section={currentPath.slice(15)} />;
  else page = <DetailTemplate links={[{href:"/",label:"← Luke Weller"}]} title="Page not found"><Link href="/">Return home</Link></DetailTemplate>;
  return <div className="App-body">{page}</div>;
}

export default App;
