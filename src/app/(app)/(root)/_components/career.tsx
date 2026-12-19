import Link from "next/link";

import { ArrowUpRight } from "lucide-react";
import { credentials, expertise, languages } from "@/content/expertise";
import { PROFILE } from "@/content/profile";
import { period } from "@/lib/resume";

const sections = PROFILE.sections;

export function Career() {
  return (
    <section id="experiences" className="folio-section">
      <h2>Professional experience</h2>
      {sections.experiences?.items.map((company) => (
        <div className="split company" key={company.id}>
          <h3>
            {company.website ? (
              <a href={company.website}>
                {company.companyName} <ArrowUpRight size={17} aria-hidden />
              </a>
            ) : (
              company.companyName
            )}
          </h3>
          <div>
            {company.positions.map((job) => (
              <div className="job" key={job.id}>
                <div className="section-line">
                  <h4>{job.title}</h4>
                  <span className="date">{period(job.employmentPeriod)}</span>
                </div>
                <ul>
                  {job.description?.split("\n").map((line) => (
                    <li key={line}>{line.replace(/^- /, "")}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
export function Expertise() {
  return (
    <section id="tech-stack" className="folio-section">
      <h2>Engineering expertise</h2>
      {expertise.map(([name, focus, slug]) => (
        <Link className="split discipline" href={`/blog/${slug}`} key={name}>
          <h3>{name}</h3>
          <p>
            {focus}
            <ArrowUpRight aria-hidden size={19} />
          </p>
        </Link>
      ))}
      <details className="tools">
        <summary>Languages, frameworks and tools</summary>
        <div className="text-links">
          {sections.techStack?.items.map((item) => (
            <a key={item.key} href={item.href}>
              {item.title}
            </a>
          ))}
        </div>
      </details>
    </section>
  );
}
export function Education() {
  return (
    <section id="educations" className="folio-section split">
      <h2>Education</h2>
      <div className="copy">
        {sections.educations?.items.map((school) => (
          <div key={school.id}>
            {school.positions.map((degree) => (
              <div key={degree.id}>
                <h3>{degree.description}</h3>
                <p>
                  <a href={school.website}>{school.companyName}</a> ·{" "}
                  {degree.employmentPeriod.end?.slice(-4)}
                </p>
              </div>
            ))}
          </div>
        ))}
        <p>{credentials}</p>
        <p>{languages}</p>
      </div>
    </section>
  );
}
