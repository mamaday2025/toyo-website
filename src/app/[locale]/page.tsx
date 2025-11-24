import { Locale, getDictionary } from "@/lib/i18n";
import Image from "next/image";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <div className="min-h-screen bg-[#f5f2ed]">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] bg-[#f5f2ed] overflow-hidden">
        {/* Background image */}
        <Image
          src="/images/toyo-hero-floating-bed-v3.jpg"
          alt="TOYO Hero Image"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Gradient overlay - all screens for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 pointer-events-none z-[5]" />

        {/* Text overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6">
          {/* Locale-specific subheadline */}
          <p className="hero-subheadline text-center max-w-3xl mb-5 md:mb-8">
            {dict.hero.subheadline}
          </p>
        </div>
      </section>
    </div>
  );
}
