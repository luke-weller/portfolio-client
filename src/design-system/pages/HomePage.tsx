import HomeLayout from "../templates/HomeLayout";
import ProfilePanel from "../organisms/ProfilePanel";
import HomeContent from "./HomeContent";
import {BrandIcon} from "../atoms/BrandIcon";
import {Actions,Button,Link,Text} from "../index";
import {profileData} from "../../data/profileData";
import {showPreviewExamples,visibleCaseStudies} from "../../data/caseStudies";
import type {NavSection} from "../../types/portfolio";
const sections:readonly NavSection[]=[
  ...(visibleCaseStudies.length?[{id:"work",label:"Selected Work"}]:[]),
  {id:"about",label:"About"},
  {id:"experience",label:"Work Experience"}
];
const socials=profileData.socials.map(social=>({...social,icon:<BrandIcon platform={social.platform}/>}));
export default function HomePage() {
  return <HomeLayout profile={<ProfilePanel name={profileData.name} title={profileData.title} summary={profileData.summary} sections={sections} socialLinks={socials} actions={<Actions className="left-pane__actions">
    <Link href={profileData.contact.href} variant="primary">{profileData.contact.label}</Link>
    {showPreviewExamples&&<><Button disabled aria-describedby="resume-preview-note">Download résumé</Button><Text variant="meta" id="resume-preview-note" className="left-pane__action-note">Preview only · résumé awaiting approval</Text></>}
  </Actions>} footer={<Link href="/design-system">Design library</Link>}/>}>
    <HomeContent/>
  </HomeLayout>;
}
