import type { Metadata } from "next";
import { Bricolage_Grotesque, Just_Me_Again_Down_Here } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { nav } from "@/lib/content";
import { getProgrammes, getSite } from "@/lib/site-data";

// Pages show what staff last saved in /admin, so none can be built ahead of time.
export const dynamic = "force-dynamic";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const hand = Just_Me_Again_Down_Here({ variable: "--font-hand", subsets: ["latin"], weight: "400", preload: false });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID; // only in .env.production, so local visits are not counted

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle, seoDescription } = await getSite();
  return {
    title: { default: seoTitle, template: "%s | Nav Bharat Gurukul" },
    description: seoDescription,
    // Google may list the site only once NEXT_PUBLIC_SITE_URL (the school's own address) is set in .env.production.
    ...(SITE_URL ? { metadataBase: new URL(SITE_URL), openGraph: { siteName: "Nav Bharat Gurukul", type: "website", locale: "en_IN" } } : { robots: { index: false, follow: false } }),
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const programmes = await getProgrammes();
  const menu = nav.flatMap((item) => {
    if (item.href) return [{ label: item.label, href: item.href }];
    const children = programmes.filter((p) => p.section === item.section).map((p) => ({ label: p.title, href: `/${p.section}/${p.slug}` }));
    return children.length ? [{ label: item.label, href: children[0].href, children }] : [];
  });
  return (
    <html lang="en" className={`${bricolage.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide animated elements only when JS will reveal them */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Navbar nav={menu} />
        <main className="flex-1">{children}</main>
        <Footer />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
            {/* Visitors are mostly minors: Google's ad features stay off. */}
            <Script id="ga" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false})`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
