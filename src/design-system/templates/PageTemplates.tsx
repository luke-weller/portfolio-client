import type {ReactNode} from "react";
import {Breadcrumbs} from "../organisms/Navigation";
import {PageHeader} from "../molecules/PageHeader";
export function ArchiveTemplate({title,intro,links,children,className=""}: {title:string;intro?:string;links:readonly {href:string;label:string}[];children:ReactNode;className?:string}) {
  return <main className={`ds-archive ${className}`.trim()}><Breadcrumbs links={links}/><PageHeader title={title} intro={intro}/>{children}</main>;
}
export function DetailTemplate({links,title,meta,intro,headerExtra,children}:{links:readonly {href:string;label:string}[];title:string;meta?:string;intro?:string;headerExtra?:ReactNode;children:ReactNode}) {
  return <main className="ds-archive ds-archive--detail"><Breadcrumbs links={links}/><article className="ds-detail"><PageHeader variant="detail" title={title} meta={meta} intro={intro} extra={headerExtra}/>{children}</article></main>;
}
