import type { Metadata } from "next";
import { SmoothScrollProvider } from "../components/smooth-scroll-provider";
import "@fontsource/montserrat/300.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Repyar Fleet Platform | Repair response without downtime chaos",
  description:
    "A dark, product-led landing experience for Repyar's B2B fleet repair platform with live dispatch, predictive maintenance, and recovery visibility.",
  keywords: [
    "fleet repair platform",
    "breakdown response software",
    "fleet dispatch dashboard",
    "predictive maintenance",
    "Repyar"
  ],
  openGraph: {
    title: "Repyar Fleet Platform",
    description:
      "Real-time fleet repair management with live dispatch, faster response, and less downtime.",
    images: ["/repyar-logo.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Repyar Fleet Platform",
    description:
      "Real-time repair management for fleets. Less downtime, more control."
  },
  icons: {
    icon: "/repyar-logo.png",
    apple: "/repyar-logo.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
