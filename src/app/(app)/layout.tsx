import { SiteFooter } from "@/components/footer/site-footer";
import { SiteHeader } from "@/components/header/site-header";
import { ScrollTop } from "@/components/shared/scroll-top";
import { PROFILE } from "@/content/profile";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-background focus:p-3"
      >
        Skip to content
      </a>
      <SiteHeader profile={PROFILE} />
      <main id="main" tabIndex={-1} className="max-w-screen overflow-x-clip px-2">
        {children}
      </main>
      <SiteFooter profile={PROFILE} />
      <ScrollTop />
    </>
  );
}
