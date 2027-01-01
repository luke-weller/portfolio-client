import {useEffect,useState,type MouseEvent,type ReactNode} from "react";
import type {NavSection} from "../../types/portfolio";
import Link from "../atoms/Link";

export function Breadcrumbs({links}:{links:readonly {href:string;label:string}[]}) {
  return <nav className="ds-nav" aria-label="Page navigation"><ol>{links.map(link=><li key={link.href}><Link href={link.href} showArrow={false}>{link.label}</Link></li>)}</ol></nav>;
}
export function RelatedNavigation({children}:{children:ReactNode}) {
  return <nav className="ds-related-nav" aria-label="Related experience">{children}</nav>;
}

/** Visible anchors in document flow: no overlay, fixed chrome or hidden menu. */
export function SectionNavigation({sections}:{sections:readonly NavSection[]}) {
  const [active,setActive]=useState(()=>window.location.hash.slice(1));
  useEffect(()=>{
    const update=()=>setActive(window.location.hash.slice(1));
    window.addEventListener("hashchange",update);
    window.addEventListener("popstate",update);
    return ()=>{window.removeEventListener("hashchange",update);window.removeEventListener("popstate",update);};
  },[]);
  function navigate(event:MouseEvent<HTMLAnchorElement>,id:string) {
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const target=document.getElementById(id);
    if(!target)return;
    event.preventDefault();
    if(window.location.hash!=="#"+id)window.history.pushState(null,"","#"+id);
    setActive(id);
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"start",behavior:"auto"});
  }
  return <nav className="ds-section-nav" aria-label="Section navigation">
    <ul>{sections.map(({id,label})=><li key={id}>
      <Link href={"#"+id} variant="bare" showArrow={false} aria-current={id===active?"location":undefined} onClick={event=>navigate(event,id)}>{label}</Link>
    </li>)}</ul>
  </nav>;
}
