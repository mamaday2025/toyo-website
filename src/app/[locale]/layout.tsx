import type { Metadata } from "next";
import { Inter, Playfair_Display, Noto_Sans } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Locale, i18n } from "@/lib/i18n";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Toyo Enterprises | Furniture OEM/ODM Manufacturer",
  description: "Japanese OEM/ODM furniture & bedding solutions. Specialized in wooden bed frames, storage beds, care beds, and mattresses.",
  manifest: "/manifest.json",
  themeColor: "#f5f2ed",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Toyo",
  },
  icons: [
    {
      rel: "icon",
      url: "/icons/icon-192.png",
    },
    {
      rel: "apple-touch-icon",
      url: "/icons/icon-192.png",
    },
  ],
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale: locale as Locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const validLocale = i18n.locales.includes(locale as Locale) ? (locale as Locale) : i18n.defaultLocale;

  return (
    <html lang={validLocale}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#f5f2ed" />
      </head>
      <body
        className={`${inter.variable} ${playfairDisplay.variable} ${notoSans.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header locale={validLocale} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
