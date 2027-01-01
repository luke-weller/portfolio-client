import type {ReactNode} from "react";
import "./HomeLayout.css";
export default function HomeLayout({profile,children,footer}:{profile:ReactNode;children:ReactNode;footer:ReactNode}) {
  return <div className="portfolio-layout">{profile}<main className="portfolio-main">{children}</main>{footer}</div>;
}
