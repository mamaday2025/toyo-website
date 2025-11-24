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
          src="/images/toyo-hero-floating-bed-v2.jpg"
          alt="TOYO Hero Image"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Gradient overlay - desktop only */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/[0.08] z-[5]" />

        {/* Text overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-wide text-zinc-800 mb-8 md:mb-12">
            TOYO
          </h1>

          {/* Main English headline */}
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold tracking-wider text-zinc-800 mb-6 md:mb-8">
            DREAM. REST. FLOAT.
          </h2>

          {/* Multilingual taglines */}
          <div className="flex flex-col items-center space-y-4 md:space-y-6 max-w-4xl mb-8 md:mb-10">
            {/* Chinese tagline */}
            <p className="text-base md:text-xl lg:text-2xl text-zinc-800 font-light tracking-wide text-center leading-relaxed">
              漂浮般的舒適．木質的溫度．
              <br />
              帶來更輕盈的睡眠體驗。
            </p>

            {/* Japanese tagline */}
            <p className="text-sm md:text-lg lg:text-xl text-zinc-700 font-light tracking-wide text-center leading-relaxed">
              浮かぶような心地よさ．木のぬくもりと．
              <br />
              やさしい眠り。
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto px-4 md:px-0 max-w-md md:max-w-none">
            {/* Primary CTA */}
            <a
              href={`/${locale}/products`}
              className="w-full md:w-auto px-8 py-4 bg-zinc-800 text-white text-center font-medium tracking-wide hover:bg-zinc-700 transition-colors duration-300"
            >
              View Products & Solutions
            </a>

            {/* Secondary CTA */}
            <a
              href={`/${locale}/about`}
              className="w-full md:w-auto px-8 py-4 border-2 border-zinc-800 text-zinc-800 text-center font-medium tracking-wide hover:bg-zinc-800 hover:text-white transition-colors duration-300"
            >
              Learn more about Toyo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
