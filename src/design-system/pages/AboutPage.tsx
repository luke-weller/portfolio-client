import {profileData} from "../../data/profileData";
import {ArticleSection, DetailTemplate, Link} from "../index";

export function AboutPage() {
  return (
    <DetailTemplate title="About me" intro={profileData.summary} back={{href:"/",label:"← Home"}}>
      {profileData.about.map((section,index) => <ArticleSection key={section.heading} id={`about-story-${index}`} content={section}/>)}
      <Link href="/experience">Explore my experience</Link>
    </DetailTemplate>
  );
}
