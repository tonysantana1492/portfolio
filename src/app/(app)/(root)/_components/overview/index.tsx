import { MapPinIcon } from "lucide-react";
import { EmailItem } from "@/app/(app)/(root)/_components/overview/email-item";
import { IntroItem } from "@/app/(app)/(root)/_components/overview/intro-item";
import { JobItem } from "@/app/(app)/(root)/_components/overview/job-item";
import { PhoneItem } from "@/app/(app)/(root)/_components/overview/phone-item";
import { SocialLinkItem } from "@/app/(app)/(root)/_components/social-links/social-link-item";
import { Row } from "@/components/shared/blueprint";
import type { IProfile } from "@/content/profile";
import { getLastCompany } from "@/services/experience";

/** Contact details and social profiles in one two-column grid. */
export function Overview({ profile }: { profile: IProfile }) {
  const lastCompany = getLastCompany(profile.sections.experiences?.items ?? []);
  const socialLinks = profile.sections.socialLinks?.items ?? [];

  return (
    <Row innerClassName="grid grid-cols-1 sm:grid-cols-2">
      <h2 id="social-links" className="sr-only">
        Overview
      </h2>

      <JobItem
        key={lastCompany.companyName}
        title={lastCompany.positions[0].title}
        company={lastCompany.companyName}
        website={lastCompany.website ?? ""}
      />
      <IntroItem icon={MapPinIcon} content={profile.address} />
      <PhoneItem phoneNumber={profile.phoneNumber} />
      <EmailItem email={profile.email} />

      {socialLinks.map((link) => (
        <SocialLinkItem key={link.href} {...link} />
      ))}
    </Row>
  );
}
