import HomeLayout from "../templates/HomeLayout";
import ProfilePanel from "../organisms/ProfilePanel";
import HomeContent from "./HomeContent";
export default function HomePage() {
  return <HomeLayout profile={<ProfilePanel/>}><HomeContent/></HomeLayout>;
}
