import "./PageHeader.css";
import {Heading,Text} from "../atoms/Primitives";

export function PageHeader({title,meta,intro,variant="archive"}:{title:string;meta?:string|undefined;intro?:string|undefined;variant?:"archive"|"detail"}) {
  return <header className={`ds-page-header ds-page-header--${variant}`}>
    <Heading level={1} variant="title">{title}</Heading>
    {meta&&<Text variant="meta">{meta}</Text>}
    {intro&&<Text variant={variant==="detail"?"lead":"body"}>{intro}</Text>}
  </header>;
}
