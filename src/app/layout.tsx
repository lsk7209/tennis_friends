import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Archivo_Black,
  Inter,
  Inter_Tight,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import { Toaster } from "@/components/ui/sonner";
import Tracking from "@/components/Tracking";
import MotionPreferences from "@/components/MotionPreferences";
import CafeBanner from "@/components/blog/CafeBanner";
import GAProvider from "@/components/analytics/GAProvider";
import OrganizationSchema from "@/components/seo/OrganizationSchema";
import WebSiteSchema from "@/components/seo/WebSiteSchema";
import { isAdsConsentReady, isProductionExternalEffectsEnabled } from "@/lib/external-effects";
import {
  DEFAULT_CONTACT_EMAIL,
  DEFAULT_PLACENAME,
  DEFAULT_REGION,
  DEFAULT_SITE_DESCRIPTION,
  DEFAULT_SITE_LANGUAGE,
  DEFAULT_SITE_LOCALE,
  SITE_NAME,
  getAbsoluteUrl,
  getSiteUrl,
} from "@/lib/site";

const PROD_GA_MEASUREMENT_ID = "G-W1K51D8SBX";
const ADSENSE_CLIENT = "ca-pub-3050601904412736";
const SITE_TITLE = `${SITE_NAME} - 테니스 실력 향상 플랫폼`;

function getGaMeasurementId(externalEffectsEnabled: boolean): string {
  if (!externalEffectsEnabled) return "";

  if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
    return process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  }

  return PROD_GA_MEASUREMENT_ID;
}

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
  adjustFontFallback: true,
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

const interTight = Inter_Tight({
  preload: false,
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  preload: false,
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#34D399",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_SITE_DESCRIPTION,
  keywords: [
    "테니스",
    "NTRP",
    "테니스 테스트",
    "테니스 전략",
    "테니스 훈련",
    "테니스 장비",
    "테니스 블로그",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: getAbsoluteUrl("/"),
    languages: {
      "ko-KR": getAbsoluteUrl("/"),
    },
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || "",
    other: {
      "naver-site-verification": process.env.NAVER_SITE_VERIFICATION || "",
      "daum-site-verification": process.env.DAUM_SITE_VERIFICATION || "",
      "msvalidate.01": process.env.BING_SITE_VERIFICATION || "",
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: DEFAULT_SITE_DESCRIPTION,
    url: getAbsoluteUrl("/"),
    siteName: SITE_NAME,
    locale: DEFAULT_SITE_LOCALE,
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} 대표 이미지`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: DEFAULT_SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
  },
  other: {
    "geo.region": DEFAULT_REGION,
    "geo.placename": DEFAULT_PLACENAME,
    "geo.position": "37.5665;126.9780",
    ICBM: "37.5665, 126.9780",
    language: DEFAULT_SITE_LANGUAGE,
    "contact:email": DEFAULT_CONTACT_EMAIL,
    NaverBot: "index, follow, all",
    Yeti: "index, follow, all",
    DaumBot: "index, follow, all",
    Daumoa: "index, follow, all",
    GPTBot: "index, follow",
    "OAI-SearchBot": "index, follow",
    "ChatGPT-User": "index, follow",
    "Google-Extended": "index, follow",
    "anthropic-ai": "index, follow",
    ClaudeBot: "index, follow",
    "Claude-Web": "index, follow",
    PerplexityBot: "index, follow",
    "cohere-ai": "index, follow",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const externalEffectsEnabled = isProductionExternalEffectsEnabled();
  const adsConsentReady = isAdsConsentReady();
  const gaMeasurementId = getGaMeasurementId(externalEffectsEnabled);

  return (
    <html
      lang="ko"
      data-external-effects={externalEffectsEnabled ? "production" : "off"}
      className={`${inter.variable} ${archivoBlack.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${SITE_NAME} RSS Feed`}
          href={getAbsoluteUrl("/feed")}
        />
        <link
          rel="search"
          type="application/opensearchdescription+xml"
          title={`${SITE_NAME} Search`}
          href={getAbsoluteUrl("/opensearch.xml")}
        />
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        {externalEffectsEnabled && (
          <>
            <link
              rel="preconnect"
              href="https://www.googletagmanager.com"
              crossOrigin="anonymous"
            />
            {adsConsentReady && <link
              rel="preconnect"
              href="https://pagead2.googlesyndication.com"
              crossOrigin="anonymous"
            />}
          </>
        )}
      </head>
      <body className="bg-gradient-to-br from-gray-50 via-white to-gray-100 font-display text-gray-900 antialiased dark:from-gray-950 dark:via-gray-900 dark:to-black dark:text-gray-100">
        <MotionPreferences>
        {adsConsentReady && (
          <Script
            id="adsense-loader"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        )}
        <OrganizationSchema />
        <WebSiteSchema />
        <div className="group/design-root relative flex min-h-screen w-full flex-col overflow-x-hidden">
          <div className="layout-container flex h-full grow flex-col">
            <a className="skip-link" href="#main-content">본문 바로가기</a>
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-1 pb-16 md:pb-0">{children}</main>
            <CafeBanner />
            <Footer />
            <MobileNav />
          </div>
        </div>
        <Toaster />
        {externalEffectsEnabled && (
          <>
            <GAProvider measurementId={gaMeasurementId} />
            <Tracking />
          </>
        )}
        </MotionPreferences>
      </body>
    </html>
  );
}
