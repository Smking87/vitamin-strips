import { PageWrapper } from '../components/layout/PageWrapper';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { productsMetadata } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';

export function ProductsCatalog() {
    const { language } = useLanguage();
    const t = translations[language].catalog;
    const pt = translations[language].products;

    return (
        <PageWrapper>
            <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
                <h1 className="text-5xl font-bold mb-12 text-center">{t.title}</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                    {productsMetadata.map((product, index) => {
                        const productTranslations = pt[product.id as keyof typeof pt];
                        return (
                            <ProductCard
                                key={product.id}
                                product={product}
                                translations={productTranslations}
                                index={index}
                            />
                        );
                    })}
                </div>
            </div>
        </PageWrapper>
    );
}
