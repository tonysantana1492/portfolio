import { FooterEmailButton } from "@/components/footer/footer-email-button";
import { VCardQR } from "@/components/shared/v-card-qrcode";
import type { IProfile } from "@/content/profile";

export function SiteFooter({ profile }: { profile: IProfile }) {
  return (
    <footer id="contact" className="site-end">
      <div className="wrap">
        <div id="social-links" className="split">
          <div>
            <h2>Get in touch</h2>
            <FooterEmailButton email={profile.email} />
          </div>
          <div className="contact-options">
            <div>
              <div className="text-links">
                {profile.sections.socialLinks?.items.map((item) => (
                  <a key={item.title} href={item.href}>
                    {item.title} ↗
                  </a>
                ))}
              </div>
              <div className="text-links">
                <a href={`tel:${atob(profile.phoneNumber).replaceAll(" ", "")}`}>
                  {atob(profile.phoneNumber)}
                </a>
                <a href="/vcard">Save contact</a>
              </div>
            </div>
            <VCardQR size={72} />
          </div>
        </div>
        <div className="bottom-line">
          <span>
            {profile.displayName} · {profile.address}
          </span>
          <div className="text-links">
            <a href={`https://github.com/${profile.githubUserName}/portfolio`}>Source</a>
            <a href="/blog/rss">RSS</a>
            <a href="/llms.txt">llms.txt</a>
            <a href="/sitemap.xml">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
