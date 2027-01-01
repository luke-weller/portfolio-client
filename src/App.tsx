import HomePage from "./design-system/pages/HomePage";
import {WorkArchive, CaseStudyDetail} from "./design-system/pages/WorkPage";
import {ExperienceArchive, ExperienceDetail} from "./design-system/pages/ExperiencePage";
import {DesignSystemPage} from "./design-system/pages/DesignSystemPage";
import {DetailTemplate,Link,PrimaryNavigation,PortfolioFooter,SiteLayout} from "./design-system";
import {BrandIcon} from "./design-system/atoms/BrandIcon";
import {HomeCredits} from "./design-system/pages/HomeContent";
import {profileData} from "./data/profileData";
import {visibleCaseStudies} from "./data/caseStudies";

const navigationLinks=[
  {href:"/",label:"Home"},
  ...(visibleCaseStudies.length?[{href:"/work",label:"Work"}]:[]),
  {href:"/experience",label:"Experience"},
  {href:"/#about",label:"About"}
];
const socials=profileData.socials.map(social=>({...social,icon:<BrandIcon platform={social.platform}/>}));

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  let page;
  if (currentPath === "/") page = <HomePage />;
  else if (currentPath === "/work") page = <WorkArchive />;
  else if (currentPath.startsWith("/work/")) page = <CaseStudyDetail slug={currentPath.slice(6)} />;
  else if (currentPath === "/experience") page = <ExperienceArchive />;
  else if (currentPath.startsWith("/experience/")) page = <ExperienceDetail slug={currentPath.slice(12)} />;
  else if (currentPath === "/design-system") page = <DesignSystemPage />;
  else if (currentPath.startsWith("/design-system/")) page = <DesignSystemPage section={currentPath.slice(15)} />;
  else page = <DetailTemplate title="Page not found"><Link href="/">Return home</Link></DetailTemplate>;
  return <SiteLayout navigation={<PrimaryNavigation links={navigationLinks} currentPath={currentPath}/>}
      footer={<PortfolioFooter socialLinks={socials} utilityLinks={<Link href="/design-system">Design library</Link>}>
        {currentPath==="/"&&<HomeCredits/>}
      </PortfolioFooter>}>
      {page}
    </SiteLayout>;
}

export default App;
