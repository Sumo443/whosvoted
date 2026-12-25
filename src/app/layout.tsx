import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "WHO VOTED｜衆議院の記名投票を、議員一人ひとりの賛否まで",
    template: "%s｜WHO VOTED",
  },
  description:
    "衆議院本会議の記名投票581件を、議員ごとの賛成・反対まで記録したデータベース。出典は国会会議録検索システム。採決の背景や記録の読み方もあわせて解説します。",
  metadataBase: new URL("https://whosvoted.com"),
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "WHO VOTED",
    images: [{ url: "/og-image.svg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F7F5F0" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="google-site-verification" content="9TJo8tXl2_FZQyJw7c8hXuScs7RD-EjNdj_VdMXc338" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5129078857293408" crossOrigin="anonymous"></script>
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-sheet border border-ink px-3 py-1 text-sm z-50">本文へ移動</a>
        <Nav />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
