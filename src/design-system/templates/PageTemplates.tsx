import {useLayoutEffect, useRef, type ReactNode} from "react";
import Link from "../atoms/Link";
import {Breadcrumbs} from "../organisms/Navigation";
import {PageHeader} from "../molecules/PageHeader";
import "./PageTemplates.css";

type ContextLink={href:string;label:string};

export function SiteLayout({navigation,footer,children}:{navigation:ReactNode;footer:ReactNode;children:ReactNode}) {
  const headerRef=useRef<HTMLElement>(null);
  useLayoutEffect(()=>{
    const header=headerRef.current;
    if(!header)return;
    const root=document.documentElement;
    const update=()=>root.style.setProperty("--nav-offset",`${header.getBoundingClientRect().height}px`);
    update();
    const observer=new ResizeObserver(update);
    observer.observe(header);
    return ()=>{observer.disconnect();root.style.removeProperty("--nav-offset");};
  },[]);
  return <div className="portfolio-site">
    <Link href="#main-content" variant="secondary" showArrow={false} className="ds-skip-link">Skip to main content</Link>
    <header ref={headerRef} className="portfolio-site__header">{navigation}</header>
    {children}
    <div className="portfolio-site__footer">{footer}</div>
  </div>;
}

export function HomeTemplate({profile,children}:{profile:ReactNode;children:ReactNode}) {
  return <main id="main-content" tabIndex={-1} className="portfolio-layout">
    {profile}
    <div className="portfolio-main">{children}</div>
  </main>;
}

export function ArchiveTemplate({title,intro,links,children,className=""}:{
  title:string;intro?:string;links?:readonly ContextLink[];children:ReactNode;className?:string;
}) {
  return <main id="main-content" tabIndex={-1} className={`ds-archive ${className}`.trim()}>
    {links?.length?<Breadcrumbs links={links}/>:null}
    <PageHeader title={title} intro={intro}/>
    {children}
  </main>;
}

export function DetailTemplate({title,meta,intro,back,children}:{
  title:string;meta?:string;intro?:string;back?:ContextLink;children:ReactNode;
}) {
  return <main id="main-content" tabIndex={-1} className="ds-archive ds-archive--detail">
    {back&&<Breadcrumbs links={[back]}/>}
    <article className="ds-detail">
      <PageHeader variant="detail" title={title} meta={meta} intro={intro}/>
      {children}
    </article>
  </main>;
}
