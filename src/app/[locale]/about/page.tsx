import { Locale, getDictionary } from "@/lib/i18n";

export default async function AboutPage({
    params,
}: {
    params: Promise<{ locale: Locale }>;
}) {
    const { locale } = await params;
    const dict = getDictionary(locale);

    return (
        <div className="min-h-screen bg-[#f5f2ed]">
            <div className="container max-w-3xl mx-auto px-4 py-16 md:py-24">
                {/* Title */}
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-zinc-800 mb-8 md:mb-12">
                    {dict.about.title}
                </h1>

                {/* Brand Story Section */}
                <div className="mb-10 md:mb-12 pb-8 md:pb-10 border-b border-zinc-200">
                    <h2 className="text-xl md:text-2xl font-medium text-zinc-800 mb-4">
                        {dict.about.brandStory.title}
                    </h2>
                    <p className="text-base md:text-lg text-zinc-700 leading-relaxed italic">
                        {dict.about.brandStory.content}
                    </p>
                </div>

                {/* Introduction */}
                <div className="space-y-6 md:space-y-8 text-zinc-700 leading-relaxed">
                    <p className="text-base md:text-lg whitespace-pre-line">
                        {dict.about.intro}
                    </p>

                    <p className="text-base md:text-lg whitespace-pre-line">
                        {dict.about.paragraph1}
                    </p>

                    {/* Specialties Section */}
                    <div className="pt-4">
                        <h2 className="text-lg md:text-xl font-medium text-zinc-800 mb-4">
                            {dict.about.specialtiesTitle}
                        </h2>
                        <ul className="space-y-3">
                            {dict.about.specialties.map((specialty, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="text-zinc-500 mr-3">・</span>
                                    <span className="text-base md:text-lg">{specialty}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Closing Statement */}
                    <p className="text-base md:text-lg whitespace-pre-line pt-4">
                        {dict.about.closing}
                    </p>
                </div>
            </div>
        </div>
    );
}
