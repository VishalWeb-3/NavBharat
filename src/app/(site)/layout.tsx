import type { Metadata } from "next";
import { Bricolage_Grotesque, Just_Me_Again_Down_Here } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const hand = Just_Me_Again_Down_Here({ variable: "--font-hand", subsets: ["latin"], weight: "400" });

const GA_ID = process.env.NEXT_PUBLIC_GA_ID; // only in .env.production, so local visits are not counted

export const metadata: Metadata = {
  title: { default: "Nav Bharat Gurukul — Knowledge, Discipline & Direction", template: "%s | Nav Bharat Gurukul" },
  description:
    "Nav Bharat Gurukul: CBSE Class IX & XI, JEE and NDA preparation, residential campus, and an AI-assisted career counselling platform for Classes 8–12.",
  // shortcut: draft for design review with placeholder content — remove before the real launch.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide animated elements only when JS will reveal them */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            {/* Visitors are mostly minors: Google's ad features stay off. */}
            <Script id="ga">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false})`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
