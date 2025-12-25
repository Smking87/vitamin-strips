import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components/layout/PageWrapper';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { Check, Star, Leaf, Brain, Heart, Zap } from 'lucide-react';
import { cn } from '../lib/utils';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../translations';
import { SEOHead } from '../components/seo/SEOHead';

// Metadata that doesn't change with language
const productsMetadata: Record<string, any> = {
    'vitx': {
        color: 'bg-vitx',
        textColor: 'text-vitx',
        gradient: 'from-orange-500 to-red-500',
        icon: Leaf,
        price: 129
    },
    'enerx': {
        color: 'bg-enerx',
        textColor: 'text-enerx',
        gradient: 'from-lime-500 to-green-600',
        icon: Zap,
        price: 129
    },
    'focusx': {
        color: 'bg-focusx',
        textColor: 'text-focusx',
        gradient: 'from-cyan-500 to-blue-600',
        icon: Brain,
        price: 129
    },
    'calmx': {
        color: 'bg-purple-500',
        textColor: 'text-purple-500',
        gradient: 'from-purple-500 to-indigo-600',
        icon: Heart,
        price: 129
    }
};

export function ProductPage() {
    const { id } = useParams();
    const { addItem } = useCart();
    const { language } = useLanguage();
    const t = translations[language].shared;
    const pt = translations[language].products;

    const { setTheme } = useTheme();

    const productId = id || 'vitx';
    const metadata = productsMetadata[productId];
    const productTranslations = pt[productId as keyof typeof pt];

    useEffect(() => {
        window.scrollTo(0, 0);
        setTheme(productId as any);
    }, [id, setTheme, productId]);

    if (!productTranslations || !metadata) return (
        <PageWrapper>
            <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
                <h2 className="text-2xl font-bold mb-4">{t.notFound}</h2>
                <p className="text-gray-400 mb-8">{t.notFoundDesc}</p>
                <Link to="/products">
                    <Button variant="outline">{t.goBack}</Button>
                </Link>
            </div>
        </PageWrapper>
    );

    return (
        <PageWrapper>
            <SEOHead
                title={productTranslations.name}
                description={productTranslations.desc}
                type="product"
            />
            <div className="min-h-screen pt-20 bg-background">
                {/* Hero Section */}
                <section className="relative overflow-hidden pb-12 lg:pb-20">
                    <div className={cn("absolute top-0 right-0 w-[600px] h-[600px] blur-[150px] opacity-20 rounded-full bg-linear-to-b", metadata.gradient)}></div>

                    <div className="container mx-auto px-6 pt-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-center lg:text-right"
                        >
                            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 backdrop-blur-md shadow-sm">
                                <metadata.icon size={16} className={metadata.textColor} />
                                <span className={cn("text-sm font-bold tracking-wide uppercase", metadata.textColor)}>{productTranslations.title}</span>
                            </div>

                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[0.9] tracking-tight text-transparent bg-clip-text bg-linear-to-b from-black to-gray-600">
                                {productTranslations.name}
                            </h1>

                            <p className="text-xl md:text-2xl text-gray-500 font-medium leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                                {productTranslations.desc}
                            </p>

                            <div className="flex flex-col lg:flex-row items-center gap-6 mb-10 justify-center lg:justify-start">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-bold font-mono tracking-tighter">₪{metadata.price}</span>
                                    <span className="text-gray-400 line-through text-lg">₪{(metadata.price * 1.2).toFixed(0)}</span>
                                </div>
                                <div className="h-8 w-px bg-gray-200 hidden lg:block"></div>
                                <div className="flex items-center gap-1 text-yellow-500">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={18} fill="currentColor" />)}
                                    <span className="text-gray-400 text-sm mr-2 font-medium">(128 {t.reviews})</span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Button size="lg" variant="glow" className="w-full sm:w-auto min-w-[200px] btn-premium" magnetic onClick={() => addItem({
                                    id: productId,
                                    name: productTranslations.name,
                                    price: metadata.price,
                                    image: `/${productId}-logo.png`,
                                    color: metadata.color
                                })}>
                                    {t.addToCart}
                                </Button>
                                <Button size="lg" variant="outline" className="w-full sm:w-auto glass" magnetic>
                                    {t.learnMore}
                                </Button>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative h-[400px] lg:h-[600px] flex items-center justify-center order-first lg:order-last"
                        >
                            <div className={cn("w-[80%] h-[80%] relative z-10 transform hover:scale-105 transition-transform duration-500 flex items-center justify-center")}>
                                <img
                                    src={`/${productId}-logo.png`}
                                    alt={productTranslations.name}
                                    className="w-full h-full object-contain filter drop-shadow-2xl"
                                />
                            </div>
                            <div className={cn("absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full blur-[80px] opacity-20 animate-pulse", metadata.color)}></div>
                        </motion.div>
                    </div>
                </section>

                {/* Info Grid (Taste, Usage, Story) */}
                <section className="py-12 border-y border-white/20 glass-premium">
                    <div className="container mx-auto px-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200/20 rtl:divide-x-reverse">
                            <div className="p-4">
                                <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2">{t.flavor}</h3>
                                <p className="text-2xl font-bold">{productTranslations.flavor}</p>
                            </div>
                            <div className="p-4">
                                <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2">{t.recommendedUse}</h3>
                                <p className="text-xl font-medium leading-normal">{productTranslations.usage}</p>
                            </div>
                            <div className="p-4">
                                <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2">כמות</h3>
                                <p className="text-2xl font-bold">30 סטריפים</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Deep Dive & Ingredients */}
                <section className="py-24 relative">
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl mx-auto mb-20 text-center">
                            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                                {productTranslations.longDesc}
                            </h2>
                            <div className="w-24 h-1 bg-linear-to-r from-transparent via-gray-400 to-transparent mx-auto opacity-30"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
                            <div>
                                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                    <span className={cn("w-2 h-8 rounded-full", metadata.color)}></span>
                                    {t.activeIngredients}
                                </h3>
                                <div className="space-y-4">
                                    {productTranslations.ingredientsList && productTranslations.ingredientsList.map((ing: string, i: number) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.05 }}
                                            className="flex items-center justify-between p-5 rounded-2xl glass hover:border-black/5 transition-colors group"
                                        >
                                            <span className="font-medium text-lg group-hover:translate-x-2 transition-transform">{ing}</span>
                                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-black opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Check size={14} />
                                            </div>
                                        </motion.div>
                                    ))}
                                    {/* Fallback to features if ingredientsList is missing */}
                                    {!productTranslations.ingredientsList && productTranslations.features.map((feature: string, i: number) => (
                                        <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-surface/50 border border-white/5">
                                            <Check size={16} className={metadata.textColor} />
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                    <span className={cn("w-2 h-8 rounded-full", metadata.color)}></span>
                                    {t.whyUs} {productTranslations.name}?
                                </h3>
                                <div className="space-y-8">
                                    {productTranslations.benefits.map((benefit: string, i: number) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                            className="relative pl-8"
                                        >
                                            <div className={cn("absolute top-0 right-0 w-1 h-full rounded-full bg-linear-to-b opacity-20", metadata.gradient)}></div>
                                            <h4 className="font-bold text-xl mb-2">{benefit}</h4>
                                            <p className="text-gray-500 leading-relaxed">{t.benefitSupport}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </PageWrapper>
    );
}
