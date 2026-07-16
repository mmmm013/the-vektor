import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://2gdp.com"),
  title: {
    default: "The Vektor | Business Process Consulting",
    template: "%s | The Vektor",
  },
  description:
    "The Vektor is Gregory D. Putnam's GPEx consulting practice for business process clarity, operating control, customer flow, and sustainable improvement.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "The Vektor | Business Process Consulting",
    description:
      "Practical GPEx consulting for business process clarity, operating control, customer flow, and sustainable improvement.",
    url: "https://2gdp.com",
    siteName: "The Vektor",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
