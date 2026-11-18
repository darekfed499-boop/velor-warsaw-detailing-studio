import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";

import type { SectionId } from "@/lib/site-data";

type SectionLinkProps = Omit<ComponentProps<typeof Link>, "to" | "hash"> & {
  section: SectionId;
};

/** Link to a section of the home page; works from any page and scrolls smoothly. */
export function SectionLink({ section, ...props }: SectionLinkProps) {
  return <Link to="/" hash={section} hashScrollIntoView={{ behavior: "smooth" }} {...props} />;
}
