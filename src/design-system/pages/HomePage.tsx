import HomeLayout from "../templates/HomeLayout";
import ProfilePanel from "../organisms/ProfilePanel";
import HomeContent,{HomeCredits} from "./HomeContent";
import {BrandIcon} from "../atoms/BrandIcon";
import {Actions,Link,PortfolioFooter} from "../index";
import {profileData} from "../../data/profileData";
import {visibleCaseStudies} from "../../data/caseStudies";
import type {NavSection} from "../../types/portfolio";
const sections:readonly NavSection[]=[
  ...(visibleCaseStudies.length?[{id:"work",label:"Selected Work"}]:[]),
  {id:"experience",label:"Work Experience"},
  {id:"about",label:"About"}
];
const socials=profileData.socials.map(social=>({...social,icon:<BrandIcon platform={social.platform}/>}));
export default function HomePage() {
  return <HomeLayout profile={<ProfilePanel name={profileData.name} title={profileData.title} summary={profileData.summary} sections={sections} actions={<Actions className="profile-intro__actions">
    <Link href={profileData.contact.href} variant="primary">{profileData.contact.label}</Link>
  </Actions>}/>} footer={<PortfolioFooter socialLinks={socials} utilityLinks={<Link href="/design-system">Design library</Link>}><HomeCredits/></PortfolioFooter>}>
    <HomeContent/>
  </HomeLayout>;
}
