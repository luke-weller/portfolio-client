import "./SectionFooterLink.css";
import Link from "../atoms/Link";
import {Text} from "../atoms/Primitives";

type SectionFooterLinkProps = {
  href: string;
  label: string;
  external?: boolean;
};

function SectionFooterLink({
  href,
  label,
  external = true,
}: Readonly<SectionFooterLinkProps>) {
  return (
    <Text className="section-footer-link">
      <Link href={href} kind={external ? "external" : "internal"}>
        {label}
      </Link>
    </Text>
  );
}

export default SectionFooterLink;
