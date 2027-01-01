import ProfilePanel from "../organisms/ProfilePanel";
import HomeContent from "./HomeContent";
import {Actions,Link,HomeTemplate} from "../index";
import {profileData} from "../../data/profileData";

export default function HomePage() {
  return <HomeTemplate profile={<ProfilePanel
    name={profileData.name}
    title={profileData.title}
    summary={profileData.summary}
    actions={<Actions><Link href={profileData.contact.href} variant="secondary">{profileData.contact.label}</Link></Actions>}
  />}>
    <HomeContent/>
  </HomeTemplate>;
}
