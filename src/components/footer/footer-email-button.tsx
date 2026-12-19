"use client";

import { ArrowUpRightIcon } from "lucide-react";
import { decodeEmail } from "@/lib/string";

/** Decodes the address in the browser so it never appears in the server-rendered HTML. */
export function FooterEmailButton({ email }: { email: string }) {
  const address = decodeEmail(email);

  return (
    <a href={`mailto:${address}`} className="text-link">
      {address}
      <ArrowUpRightIcon className="size-4" />
    </a>
  );
}
