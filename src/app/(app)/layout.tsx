import { SiteFooter } from "@/components/footer/site-footer";
import { SiteHeader } from "@/components/header/site-header";
import { ScrollTop } from "@/components/shared/scroll-top";
import { PROFILE } from "@/content/profile";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader profile={PROFILE} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter profile={PROFILE} />
      <ScrollTop />
    </>
  );
}
