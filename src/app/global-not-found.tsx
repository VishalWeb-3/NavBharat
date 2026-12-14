// Unmatched URLs. Needed because the site and the Payload admin each have their own root layout.
import "./globals.css";
import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { Button } from "@/components/ui";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });

export const metadata: Metadata = { title: "Page Not Found | Nav Bharat Gurukul", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={bricolage.variable}>
      <body className="grid min-h-dvh place-items-center px-5 text-center">
        <div>
          <p className="text-[24px] text-muted">404</p>
          <h1 className="mt-2 text-[44px] leading-tight font-bold md:text-[64px]">Page Not Found</h1>
          <p className="mx-auto mt-4 max-w-md text-[18px] text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
          <div className="mt-8">
            <Button href="/">Back to Home</Button>
          </div>
        </div>
      </body>
    </html>
  );
}
