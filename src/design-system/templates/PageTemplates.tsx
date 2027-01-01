import type {ReactNode} from "react";
import {Breadcrumbs} from "../organisms/Navigation";
import {PageHeader} from "../molecules/PageHeader";
import "./PageTemplates.css";

type ContextLink={href:string;label:string};

export function SiteLayout({navigation,footer,children}:{navigation:ReactNode;footer:ReactNode;children:ReactNode}) {
  return <div className="portfolio-site">
    <header className="portfolio-site__header">{navigation}</header>
    {children}
    <div className="portfolio-site__footer">{footer}</div>
  </div>;
}

export function HomeTemplate({profile,children}:{profile:ReactNode;children:ReactNode}) {
  return <main className="portfolio-layout">
    {profile}
    <div className="portfolio-main">{children}</div>
  </main>;
}

export function ArchiveTemplate({title,intro,links,children,className=""}:{
  title:string;intro?:string;links?:readonly ContextLink[];children:ReactNode;className?:string;
}) {
  return <main className={`ds-archive ${className}`.trim()}>
    {links?.length?<Breadcrumbs links={links}/>:null}
    <PageHeader title={title} intro={intro}/>
    {children}
  </main>;
}

export function DetailTemplate({links,title,meta,intro,children}:{
  links?:readonly ContextLink[];title:string;meta?:string;intro?:string;children:ReactNode;
}) {
  return <main className="ds-archive ds-archive--detail">
    {links?.length?<Breadcrumbs links={links}/>:null}
    <article className="ds-detail">
      <PageHeader variant="detail" title={title} meta={meta} intro={intro}/>
      {children}
    </article>
  </main>;
}
