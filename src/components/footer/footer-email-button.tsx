"use client";

import { ArrowUpRightIcon } from "lucide-react";
import { decodeEmail } from "@/lib/string";

/** Decodes the address in the browser so it never appears in the server-rendered HTML. */
export function FooterEmailButton({ email }: { email: string }) {
  const address = decodeEmail(email);

  return (
    <a
      href={`mailto:${address}`}
      className="bp-btn inline-flex h-10 items-center gap-2 rounded-full bg-brand px-4.5 font-semibold text-brand-foreground text-sm shadow-[0_10px_30px_-12px] shadow-brand"
    >
      {address}
      <ArrowUpRightIcon className="size-4" />
    </a>
  );
}
