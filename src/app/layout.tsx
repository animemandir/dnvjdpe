import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SessionWrapper from "../components/SessionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Creative Universe | Stories, Worlds, and Ideas",
    template: "%s | Creative Universe",
  },
  description: "Explore original blogs, comics, movies, novels, and more. Join our creative community and discover something new!",
  openGraph: {
    title: "Creative Universe | Stories, Worlds, and Ideas",
    description: "Explore original blogs, comics, movies, novels, and more. Join our creative community and discover something new!",
    type: "website",
    url: "https://yourdomain.com/",
    siteName: "Creative Universe",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Universe | Stories, Worlds, and Ideas",
    description: "Explore original blogs, comics, movies, novels, and more. Join our creative community and discover something new!",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" href="/next.svg" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionWrapper>
          <Header />
          {children}
          <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}
