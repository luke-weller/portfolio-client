import type {ReactNode} from "react";
import type {NavSection} from "../../types/portfolio";
import {Heading,Text} from "../atoms/Primitives";
import {SectionNavigation} from "./Navigation";
import "./ProfilePanel.css";

export type ProfilePanelProps = {
  name:string; title:string; summary:string; sections:readonly NavSection[];
  actions?:ReactNode;
};

/** Identity and decision-making cues occupy one compact, non-fixed introduction. */
export default function ProfilePanel({name,title,summary,sections,actions}:ProfilePanelProps) {
  return <header className="profile-intro">
    <div className="profile-intro__hero">
      <div className="profile-intro__identity">
        <Heading level={1} variant="title" className="profile-intro__name"><span>{name}</span></Heading>
        <Text className="profile-intro__role">{title}</Text>
      </div>
      <div className="profile-intro__context">
        <Text variant="lead">{summary}</Text>
        {actions}
      </div>
    </div>
    <SectionNavigation sections={sections}/>
  </header>;
}
