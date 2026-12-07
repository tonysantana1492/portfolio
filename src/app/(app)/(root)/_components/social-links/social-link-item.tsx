import Image from "next/image";

import { ArrowUpRightIcon } from "lucide-react";
import type { SocialLink } from "@/content/profile";

export function SocialLinkItem({ icon, title, description, href }: SocialLink) {
  return (
    <a
      className="bp-link flex select-none items-center gap-3.5 py-3.5 pr-3 pl-4 shadow-[1px_0_0,0_1px_0] shadow-edge"
      href={href}
      target="_blank"
      rel="noopener"
    >
      <Image
        className="shrink-0"
        src={icon}
        alt=""
        width={40}
        height={40}
        quality={100}
        unoptimized
        loading="eager"
      />

      <span className="flex flex-1 flex-col leading-[1.35]">
        <span className="font-medium text-[15px]">{title}</span>
        {description && <span className="text-[13px] text-muted-foreground">{description}</span>}
      </span>

      <ArrowUpRightIcon className="bp-arrow size-4 text-muted-foreground" />
    </a>
  );
}
