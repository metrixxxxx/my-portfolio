"use client";

import type { AnchorHTMLAttributes, DetailedHTMLProps, MouseEvent } from "react";

type SmoothLinkProps = DetailedHTMLProps<AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement> & {
  href: string;
};

export default function SmoothLink({ href, children, ...props }: SmoothLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      const targetId = href.slice(1);
      const target = document.getElementById(targetId);

      if (target) {
        event.preventDefault();
        const headerOffset = 80;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: targetPosition, behavior: "smooth" });
        window.history.pushState(null, "", href);
      }
    }
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
