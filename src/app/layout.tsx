import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, DM_Sans, Oswald, Inter } from "next/font/google";
import "./globals.css";
import "./landing.css";
import { AppShell } from "@/components/AppShell";
import { GoogleAnalyticsPageviews } from "@/components/GoogleAnalyticsPageviews";
import { GoogleAnalyticsEvents } from "@/components/GoogleAnalyticsEvents";
import { AuthProvider } from "@/components/AuthProvider";
import { PageViewTracker } from "@/components/PageViewTracker";
import { SITE_DESCRIPTION, SITE_LANG, SITE_LOCALE, SITE_NAME, SITE_REGION, SITE_URL } from "@/lib/site";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const slab = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-slab",
  display: "swap",
});

const ui = Inter({
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GoScript — YouTube Script Generator Built on Proven Video Patterns",
    template: `%s`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    title: "GoScript — YouTube Script Generator Built on Proven Video Patterns",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: "/hero-script-generator.png",
        width: 1400,
        height: 913,
        alt: "GoScript script generator: a channel blueprint beside a generated script outline",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoScript — YouTube Script Generator Built on Proven Video Patterns",
    description: SITE_DESCRIPTION,
    images: ["/hero-script-generator.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={SITE_LANG}>
      <head>
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
              logo: `${SITE_URL}/icon.png`,
              description: SITE_DESCRIPTION,
              areaServed: {
                "@type": "Country",
                name: SITE_REGION,
              },
              knowsLanguage: SITE_LANG,
            }),
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-VP8MRRX6EM"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-VP8MRRX6EM');
          `}
        </Script>
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "yz9w7u9119");
          `}
        </Script>
      </head>
      <body
        className={`${display.variable} ${body.variable} ${slab.variable} ${ui.variable} min-h-screen bg-background antialiased font-body`}
      >
        <div className="bg-noise fixed inset-0 pointer-events-none z-0" />
        <AuthProvider>
          <PageViewTracker />
          <AppShell>{children}</AppShell>
        </AuthProvider>
        <GoogleAnalyticsPageviews />
        <GoogleAnalyticsEvents />
      </body>
    </html>
  );
}
