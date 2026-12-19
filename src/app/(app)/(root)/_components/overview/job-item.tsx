import { BriefcaseBusinessIcon } from "lucide-react";
import { IntroItem } from "@/app/(app)/(root)/_components/overview/intro-item";
import { UTM_PARAMS } from "@/config/site.config";
import { addQueryParams } from "@/lib/url";

export function JobItem({
  title,
  company,
  website,
}: {
  title: string;
  company: string;
  website: string;
}) {
  return (
    <IntroItem
      icon={BriefcaseBusinessIcon}
      content={
        <>
          {title} @
          <a
            className="ml-0.5 font-semibold underline decoration-brand underline-offset-4"
            href={addQueryParams(website, UTM_PARAMS)}
            target="_blank"
            rel="noopener"
          >
            {company}
          </a>
        </>
      }
    />
  );
}
