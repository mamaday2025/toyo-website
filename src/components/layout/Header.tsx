import Link from 'next/link';
import { Locale, getDictionary } from '@/lib/i18n';

interface HeaderProps {
    locale: Locale;
}

export function Header({ locale }: HeaderProps) {
    const dict = getDictionary(locale);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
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
                <div className="flex items-center space-x-2">
                    <Link
                        href="/zh"
                        className={`text-sm px-2 py-1 rounded transition-colors ${locale === 'zh' ? 'font-bold bg-zinc-100' : 'text-zinc-500 hover:text-zinc-900'}`}
                    >
                        中
                    </Link>
                    <Link
                        href="/ja"
                        className={`text-sm px-2 py-1 rounded transition-colors ${locale === 'ja' ? 'font-bold bg-zinc-100' : 'text-zinc-500 hover:text-zinc-900'}`}
                    >
                        日
                    </Link>
                    <Link
                        href="/en"
                        className={`text-sm px-2 py-1 rounded transition-colors ${locale === 'en' ? 'font-bold bg-zinc-100' : 'text-zinc-500 hover:text-zinc-900'}`}
                    >
                        EN
                    </Link>
                </div>
            </div>
        </header>
    );
}
