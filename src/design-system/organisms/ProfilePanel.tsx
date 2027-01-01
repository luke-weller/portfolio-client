import { type MouseEvent, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import type {
  NavSection,
  SocialLink,
} from "../../types/portfolio";
import "./ProfilePanel.css";
import {Heading,Text} from "../atoms/Primitives";
import Link from "../atoms/Link";

export type ProfilePanelProps = {
  name:string; title:string; summary:string; sections:readonly NavSection[];
  actions?:ReactNode; socialLinks:readonly SocialLink[]; footer?:ReactNode;
};
function ProfilePanel({name,title,summary,sections:navSections,actions,socialLinks,footer}:ProfilePanelProps) {
  const [activeSection, setActiveSection] =
    useState<string>(navSections[0]?.id ?? "");
  const [isMobileNavPinned, setIsMobileNavPinned] = useState(false);
  const navSentinelRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const layout = nav?.closest<HTMLElement>(".portfolio-layout");
    if (!nav || !layout) return undefined;

    const measure = () => {
      if (globalThis.innerWidth > 1024) {
        layout.style.removeProperty("--mobile-nav-height");
        return;
      }
      const height = Math.ceil(nav.getBoundingClientRect().height);
      layout.style.setProperty("--mobile-nav-height", `${height}px`);
    };

    measure();
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(nav);
    globalThis.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      globalThis.removeEventListener("resize", measure);
      layout.style.removeProperty("--mobile-nav-height");
    };
  }, []);

  useEffect(() => {
    const sections = navSections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) {
      return undefined;
    }

    const syncActiveSection = () => {
      const navHeight = globalThis.innerWidth <= 1024
        ? navRef.current?.getBoundingClientRect().height ?? 0
        : 0;
      const marker = globalThis.scrollY + Math.max(140, navHeight + 40);
      let nextActive = navSections[0]?.id ?? "";

      for (const section of sections) {
        const top = section.getBoundingClientRect().top + globalThis.scrollY;
        if (top <= marker && navSections.some(item=>item.id===section.id)) {
          nextActive = section.id;
        } else {
          break;
        }
      }

      setActiveSection(nextActive);
    };

    syncActiveSection();
    globalThis.addEventListener("scroll", syncActiveSection, { passive: true });
    globalThis.addEventListener("resize", syncActiveSection);

    return () => {
      globalThis.removeEventListener("scroll", syncActiveSection);
      globalThis.removeEventListener("resize", syncActiveSection);
    };
  }, [navSections]);

  useEffect(() => {
    const getPinOffset = () => {
      const rootFontSize = Number.parseFloat(
        globalThis.getComputedStyle(document.documentElement).fontSize,
      );
      return (Number.isNaN(rootFontSize) ? 16 : rootFontSize) * 0.75;
    };

    const syncNavPinState = () => {
      if (globalThis.innerWidth > 1024) {
        setIsMobileNavPinned(false);
        return;
      }

      const sentinel = navSentinelRef.current;
      if (!sentinel) {
        return;
      }

      const navHeight=navRef.current?.getBoundingClientRect().height ?? 0;
      const shouldPin = navHeight < window.innerHeight * .4 && sentinel.getBoundingClientRect().top <= getPinOffset();
      setIsMobileNavPinned((current) =>
        current === shouldPin ? current : shouldPin,
      );
    };

    syncNavPinState();
    globalThis.addEventListener("scroll", syncNavPinState, { passive: true });
    globalThis.addEventListener("resize", syncNavPinState);

    return () => {
      globalThis.removeEventListener("scroll", syncNavPinState);
      globalThis.removeEventListener("resize", syncNavPinState);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const updateInset = () => {
      const nav = navRef.current;
      if (!nav || !isMobileNavPinned || window.innerWidth > 1024) {
        root.style.removeProperty("--sticky-nav-offset");
        return;
      }
      root.style.setProperty("--sticky-nav-offset", Math.ceil(nav.getBoundingClientRect().bottom + 8) + "px");
    };
    const focusVisible = (event:FocusEvent) => {
      const nav=navRef.current, target=event.target;
      if (!nav || !isMobileNavPinned || !(target instanceof HTMLElement) || nav.contains(target)) return;
      if (target.getBoundingClientRect().top < nav.getBoundingClientRect().bottom + 4) {
        target.scrollIntoView({block:"center",inline:"nearest",behavior:"auto"});
      }
    };
    updateInset();
    const focused=document.activeElement;
    if(isMobileNavPinned&&focused instanceof HTMLElement&&focused.closest(".right-pane")&&focused.getBoundingClientRect().top<(navRef.current?.getBoundingClientRect().bottom??0)){
      focused.scrollIntoView({block:"center",behavior:"auto"});
    }
    window.addEventListener("resize",updateInset);
    document.addEventListener("focusin",focusVisible);
    return ()=>{
      root.style.removeProperty("--sticky-nav-offset");
      window.removeEventListener("resize",updateInset);
      document.removeEventListener("focusin",focusVisible);
    };
  },[isMobileNavPinned]);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    setActiveSection(sectionId);

    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }

    const reducedMotion = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    section.focus({preventScroll:true});
    section.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    globalThis.history.replaceState(
      null,
      "",
      `${globalThis.location.pathname}${globalThis.location.search}#${sectionId}`,
    );
  };

  return (
    <aside className="left-pane">
      <div className="left-pane__content">
        <Heading level={1} variant="title" className="left-pane__name">
          <span className="left-pane__name-text">{name}</span>
        </Heading>
        <Heading level={2} className="left-pane__title">{title}</Heading>
        <Text className="left-pane__summary">{summary}</Text>
        {actions}
        <div className="left-pane__nav-sentinel" ref={navSentinelRef} aria-hidden="true" />
        <div
          className={`left-pane__nav-overlay${isMobileNavPinned ? " left-pane__nav-overlay--active" : ""}`}
          aria-hidden="true"
        />
        <div
          className={`left-pane__nav-spacer${isMobileNavPinned ? " left-pane__nav-spacer--active" : ""}`}
          aria-hidden="true"
        />
        <nav
          ref={navRef}
          className={`left-pane__nav${isMobileNavPinned ? " left-pane__nav--pinned" : ""}`}
          aria-label="Section navigation"
        >
          {navSections.map(({ id, label }) => {
            const isActive = activeSection === id;
            return (
              <Link
                variant="bare" showArrow={false}
                key={id}
                href={`#${id}`}
                className={`left-pane__nav-link${isActive ? " left-pane__nav-link--active" : ""}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => handleNavClick(event, id)}
              >
                <span className="left-pane__nav-label">{label}</span>
                <span className="left-pane__nav-dot" aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <ul className="left-pane__social-list" aria-label="Social links">
          {socialLinks.map(({ name, href, icon }) => (
            <li key={name}>
              <Link variant="bare" showArrow={false}
                className="left-pane__social-link"
                href={href}
                aria-label={name}
              >
                {icon}
              </Link>
            </li>
          ))}
        </ul>
        {footer}
      </div>
    </aside>
  );
}

export default ProfilePanel;
