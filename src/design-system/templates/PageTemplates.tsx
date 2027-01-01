import type {ReactNode} from "react";
import {Heading,Text} from "../atoms/Primitives";
import {Breadcrumbs} from "../organisms/Navigation";
export function ArchiveTemplate({title,intro,links,children,className=""}: {title:string;intro?:string;links:readonly {href:string;label:string}[];children:ReactNode;className?:string}) {
  return <main className={`ds-archive ${className}`.trim()}><Breadcrumbs links={links}/><header><Heading level={1} variant="title">{title}</Heading>{intro&&<Text>{intro}</Text>}</header>{children}</main>;
}
export function DetailTemplate({links,title,meta,intro,headerExtra,children}:{links:readonly {href:string;label:string}[];title:string;meta?:string;intro?:string;headerExtra?:ReactNode;children:ReactNode}) {
  return <main className="ds-archive"><Breadcrumbs links={links}/><article className="ds-detail"><header>{meta&&<Text variant="meta">{meta}</Text>}<Heading level={1} variant="title">{title}</Heading>{intro&&<Text variant="lead">{intro}</Text>}{headerExtra}</header>{children}</article></main>;
}
