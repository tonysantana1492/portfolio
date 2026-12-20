import "server-only";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";
import { PWAPrompts } from "@/components/shared/pwa-prompts";
import { Toaster } from "@/components/ui/notifications";
import { AppProgressProvider } from "@/providers/app-progress.provider";
import { ThemeColorProvider } from "@/providers/theme-color.provider";

interface Props {
  children: React.ReactNode;
}

export const Providers = ({ children }: Props) => {
  return (
    <AppProgressProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange
        enableColorScheme
      >
        <ThemeColorProvider>{children}</ThemeColorProvider>
        <Toaster />
        {process.env.VERCEL && (
          <>
            <SpeedInsights sampleRate={0.5} />
            <Analytics />
          </>
        )}
        <PWAPrompts />
      </ThemeProvider>
    </AppProgressProvider>
  );
};
