import type {ReactNode} from "react";
import {Heading,Text} from "../atoms/Primitives";

export function PageHeader({title,meta,intro,extra,variant="archive"}:{title:string;meta?:string|undefined;intro?:string|undefined;extra?:ReactNode;variant?:"archive"|"detail"}) {
  return <header className={`ds-page-header ds-page-header--${variant}`}>
    <Heading level={1} variant="title">{title}</Heading>
    {meta&&<Text variant="meta">{meta}</Text>}
    {intro&&<Text variant={variant==="detail"?"lead":"body"}>{intro}</Text>}
    {extra&&<div className="ds-page-header__extra">{extra}</div>}
  </header>;
}
