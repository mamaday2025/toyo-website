import Link from 'next/link';
import { Locale, getDictionary } from '@/lib/i18n';

interface ProductCategory {
    id: string;
    name: string;
    jpName: string;
    description?: string;
}

const categories: ProductCategory[] = [
    { id: 'wooden-bed-frames', name: 'Wooden Bed Frames', jpName: '木製床架' },
    { id: 'storage-lift-beds', name: 'Storage Lift Beds', jpName: '跳床收納床' },
    { id: 'care-electric-beds', name: 'Care Electric Beds', jpName: '介護電動床' },
    { id: 'storage-furniture', name: 'Storage Furniture', jpName: '床頭櫃・餐邊櫃' },
    { id: 'tv-boards', name: 'TV Boards', jpName: '電視櫃' },
    { id: 'sofas', name: 'Sofas - Wooden Arm Series', jpName: '沙發' },
    { id: 'mattresses', name: 'Mattresses', jpName: '床墊' },
    { id: 'foam-products', name: 'Foam Products', jpName: '海綿・枕頭' },
    { id: 'electric-reclining-chairs', name: 'Electric Reclining Chairs', jpName: '電動リクライニングチェア' },
];

export default async function ProductsPage({
    params,
}: {
    params: Promise<{ locale: Locale }>;
}) {
    const { locale } = await params;
    const dict = getDictionary(locale);

    return (
        <div className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <h1 className="text-2xl md:text-3xl font-medium font-serif text-zinc-800 mb-4 tracking-wide">
                        {dict.products.title}
                    </h1>
                    <p className="text-base text-zinc-500 max-w-2xl mx-auto font-light leading-relaxed">
                        {dict.products.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/${locale}/products/${category.id}`}
                            className="group block bg-white rounded-lg overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100"
                        >
                            <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                                {/* Placeholder for product image - using a subtle gradient for now */}
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 opacity-80" />
                                <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                                    <span className="sr-only">Image for {category.name}</span>
                                    {/* Icon placeholder could go here */}
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-lg font-medium text-zinc-800 group-hover:text-zinc-600 transition-colors mb-1">
                                    {category.name}
                                </h3>
                                <p className="text-sm text-zinc-400 font-normal">
                                    {category.jpName}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
