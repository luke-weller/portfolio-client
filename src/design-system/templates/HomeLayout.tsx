import type {ReactNode} from "react";
import "./HomeLayout.css";
export default function HomeLayout({profile,children}:{profile:ReactNode;children:ReactNode}) {
  return <main className="portfolio-layout">{profile}{children}</main>;
}
