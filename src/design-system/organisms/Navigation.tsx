import {useEffect,useState,type ReactNode} from "react";
import Link from "../atoms/Link";

type NavLink={href:string;label:string};

export function Breadcrumbs({links}:{links:readonly NavLink[]}) {
  return <nav className="ds-nav" aria-label="Page navigation">
    <ol>{links.map(link=><li key={link.href}><Link href={link.href} showArrow={false}>{link.label}</Link></li>)}</ol>
  </nav>;
}

export function RelatedNavigation({children}:{children:ReactNode}) {
  return <nav className="ds-related-nav" aria-label="Related experience">{children}</nav>;
}

/** One visible, ordinary link-based navigation across visitor pages. */
export function PrimaryNavigation({links,currentPath}:{links:readonly NavLink[];currentPath:string}) {
  const [hash,setHash]=useState(()=>window.location.hash);
  useEffect(()=>{
    const update=()=>{
      setHash(window.location.hash);
      // Focus the destination heading, not the entire article or section.
      if(!window.location.hash)return;
      const id=window.location.hash.slice(1);
      const target=document.getElementById(id);
      if(target){
        const heading=document.getElementById(id+"-heading");
        (heading??target).focus({preventScroll:true});
        target.scrollIntoView({block:"start",behavior:"auto"});
      }
    };
    update();
    window.addEventListener("hashchange",update);
    return ()=>window.removeEventListener("hashchange",update);
  },[currentPath]);

  return <nav className="ds-primary-nav" aria-label="Portfolio navigation">
    <ul>{links.map(({href,label})=>{
      const current=href.includes("#") ? href===currentPath+hash
        : href==="/" ? currentPath==="/"&&hash!=="#about"
        : currentPath===href||currentPath.startsWith(href+"/");
      return <li key={href}>
        <Link href={href} variant="bare" showArrow={false}
          aria-current={current?(href===currentPath?"page":"location"):undefined}>{label}</Link>
      </li>;
    })}</ul>
  </nav>;
}
