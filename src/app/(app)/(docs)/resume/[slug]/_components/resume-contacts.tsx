"use client";

import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { decodeEmail, decodePhoneNumber, formatPhoneNumber } from "@/lib/string";

export function ResumeContacts({
  address,
  email,
  phoneNumber,
}: {
  address: string;
  email: string;
  phoneNumber: string;
}) {
  const emailDecoded = decodeEmail(email);
  const phoneDecoded = decodePhoneNumber(phoneNumber);

  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[13px] text-muted-foreground [&_svg]:size-3.5">
      <span className="inline-flex items-center gap-1.5">
        <MapPinIcon aria-hidden />
        {address}
      </span>
      <a
        className="inline-flex items-center gap-1.5 text-foreground/90 hover:text-brand"
        href={`mailto:${emailDecoded}`}
      >
        <MailIcon aria-hidden />
        {emailDecoded}
      </a>
      <a
        className="inline-flex items-center gap-1.5 text-foreground/90 hover:text-brand"
        href={`tel:${phoneDecoded}`}
      >
        <PhoneIcon aria-hidden />
        {formatPhoneNumber(phoneDecoded)}
      </a>
    </div>
  );
}
