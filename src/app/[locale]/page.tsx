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

        {/* Text overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-wide text-zinc-800 mb-8 md:mb-12">
            TOYO
          </h1>

          {/* Multilingual taglines */}
          <div className="flex flex-col items-center space-y-3 md:space-y-4 max-w-4xl">
            {/* Chinese tagline */}
            <p className="text-lg md:text-2xl lg:text-3xl text-zinc-800 font-light tracking-wide">
              漂浮般的舒適。木質的溫度。帶來更輕盈的睡眠體驗。
            </p>

            {/* Japanese tagline */}
            <p className="text-base md:text-xl lg:text-2xl text-zinc-700 font-light tracking-wide">
              浮かぶような心地よさ。木の温もりと、やさしい眠り。
            </p>

            {/* English tagline */}
            <p className="text-sm md:text-lg lg:text-xl text-zinc-600 font-light tracking-wide italic">
              Light as air. Warm as wood. Made for better rest.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
