import type { Metadata } from "next";
import { Manrope, Open_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { EnglishHeader } from "@/components/en/EnglishHeader";
import { EnglishFooter } from "@/components/en/EnglishFooter";
import { EnglishAnalytics } from "@/components/en/EnglishAnalytics";
import { UtmCapture } from "@/components/analytics/UtmCapture";
import { getCmsPage, getPortalSettings } from "@/lib/portal";
import { generateThemeCss } from "@/lib/theme";
import "../globals.css";

const manrope = Manrope({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600", "700", "800"], variable: "--font-manrope", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600"], variable: "--font-open-sans", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jetbrains-mono", display: "swap" });

export const revalidate = 3600;
export const metadata: Metadata = {
  metadataBase: new URL("https://tirskix-academy.com"),
  title: { default: "Online coding classes for kids | TirSkix Academy", template: "%s | TirSkix Academy" },
  description: "Live online programming for school students from Grade 3. Learn to code, reason mathematically, solve problems and build real projects.",
  openGraph: { type: "website", locale: "en_US", siteName: "TirSkix Academy" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg", apple: "/apple-icon" },
  manifest: "/en-manifest.webmanifest",
  formatDetection: { telephone: false },
};

export default async function EnglishLayout({ children }: { children: React.ReactNode }) {
  const [settings, branding] = await Promise.all([
    getPortalSettings(), getCmsPage("branding") as Promise<Record<string, unknown>>,
  ]);
  const brandHex = typeof branding.brand_hex === "string" && /^#[0-9a-fA-F]{6}$/.test(branding.brand_hex) ? branding.brand_hex : null;
  // Do not load RU announcement text, raw CMS head scripts, or ad pixels on
  // international pages. Optional GA/Metrica have their own consent control.
  const email = settings.contact_email || "director@academy-wincode.com";
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${openSans.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <head>{brandHex && <style dangerouslySetInnerHTML={{ __html: generateThemeCss(brandHex) }} />}</head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <EnglishAnalytics ga={settings.ga_measurement_id} ym={settings.ym_counter_id} />
          <EnglishHeader />
          <UtmCapture />
          {children}
          <EnglishFooter email={email} />
        </ThemeProvider>
      </body>
    </html>
  );
}
