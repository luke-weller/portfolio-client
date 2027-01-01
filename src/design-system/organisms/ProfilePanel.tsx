import type {ReactNode} from "react";
import {Heading,Text} from "../atoms/Primitives";
import "./ProfilePanel.css";

type ProfilePanelProps={
  name:string;
  title:string;
  summary:string;
  actions?:ReactNode;
};

/** A short, content-led introduction; navigation belongs to the site shell. */
export default function ProfilePanel({name,title,summary,actions}:ProfilePanelProps) {
  return <header className="profile-intro">
    <Heading level={1} variant="title">{name}</Heading>
    <Text className="profile-intro__role">{title}</Text>
    <Text>{summary}</Text>
    {actions}
  </header>;
}
