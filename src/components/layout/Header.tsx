import Link from 'next/link';
import { Locale, getDictionary } from '@/lib/i18n';

interface HeaderProps {
    locale: Locale;
}

export function Header({ locale }: HeaderProps) {
    const dict = getDictionary(locale);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/70 backdrop-blur-md">
            <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4">
                <div className="mr-4 flex">
                    <Link className="mr-6 flex items-center space-x-2" href={`/${locale}`}>
                        <span className="font-bold font-serif text-xl">Toyo</span>
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        <Link href={`/${locale}/about`} className="transition-colors hover:text-foreground/80 text-foreground/60">{dict.nav.about}</Link>
                        <Link href={`/${locale}/products`} className="transition-colors hover:text-foreground/80 text-foreground/60">{dict.nav.products}</Link>
                        <Link href={`/${locale}/contact`} className="transition-colors hover:text-foreground/80 text-foreground/60">{dict.nav.contact}</Link>
                    </nav>
                </div>
                <div className="flex items-center gap-1 text-xs">
                    <Link
                        href="/zh"
                        className={`px-2.5 py-1 rounded-md transition-all duration-200 ${locale === 'zh' ? 'bg-zinc-900 text-white font-medium' : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50'}`}
                    >
                        中
                    </Link>
                    <Link
                        href="/ja"
                        className={`px-2.5 py-1 rounded-md transition-all duration-200 ${locale === 'ja' ? 'bg-zinc-900 text-white font-medium' : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50'}`}
                    >
                        日
                    </Link>
                    <Link
                        href="/en"
                        className={`px-2.5 py-1 rounded-md transition-all duration-200 ${locale === 'en' ? 'bg-zinc-900 text-white font-medium' : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50'}`}
                    >
                        EN
                    </Link>
                </div>
            </div>
        </header>
    );
}
