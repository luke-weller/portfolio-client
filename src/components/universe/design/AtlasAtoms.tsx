import type { ComponentPropsWithRef, ReactNode } from "react";
import "./atoms.css";

type AtlasButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: "action" | "landmark";
};

export function AtlasButton({ variant = "action", className, children, type = "button", ...props }: AtlasButtonProps) {
  return <button {...props} type={type} className={`atlas-button atlas-button--${variant}${className ? ` ${className}` : ""}`}>{children}</button>;
}

export function AtlasEyebrow({ children }: { children: ReactNode }) {
  return <p className="atlas__eyebrow">{children}</p>;
}
