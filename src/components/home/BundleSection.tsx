import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Zap, Heart } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface Bundle {
    id: string;
    name: { he: string; en: string };
    description: { he: string; en: string };
    products: string[];
    originalPrice: number;
    bundlePrice: number;
    icon: React.ElementType;
    gradient: string;
    tag?: { he: string; en: string };
}

const bundles: Bundle[] = [
    {
        id: 'starter-pack',
        name: { he: 'חבילת התחלה', en: 'Starter Pack' },
        description: {
            he: 'השילוב המושלם למתחילים - מולטי-ויטמין + אנרגיה',
            en: 'Perfect combo for beginners - Multivitamin + Energy'
        },
        products: ['VIT-X', 'ENER-X'],
        originalPrice: 258,
        bundlePrice: 219,
        icon: Zap,
        gradient: 'from-orange-500 to-red-500',
        tag: { he: 'הכי פופולרי', en: 'Most Popular' },
    },
    {
        id: 'longevity-stack',
        name: { he: 'ערכת אריכות ימים', en: 'Longevity Stack' },
        description: {
            he: 'הנוסחה המתקדמת לבריאות לאורך זמן',
            en: 'Advanced formula for long-term health'
        },
        products: ['VIT-X', 'LONGIVITI-X'],
        originalPrice: 328,
        bundlePrice: 279,
        icon: Heart,
        gradient: 'from-emerald-500 to-teal-500',
    },
    {
        id: 'complete-wellness',
        name: { he: 'בריאות מלאה', en: 'Complete Wellness' },
        description: {
            he: 'כל מה שצריך ליום מושלם - בריאות, אנרגיה וריכוז',
            en: 'Everything for a perfect day - Health, Energy & Focus'
        },
        products: ['VIT-X', 'ENER-X', 'FOCUS-X'],
        originalPrice: 387,
        bundlePrice: 329,
        icon: Sparkles,
        gradient: 'from-purple-500 to-pink-500',
        tag: { he: 'הכי משתלם', en: 'Best Value' },
    },
];

export function BundleSection() {
    const { language } = useLanguage();

    return (
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-sm font-bold tracking-widest text-gray-600 uppercase block mb-2">
                        {language === 'he' ? 'חבילות חיסכון' : 'Value Bundles'}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                        {language === 'he' ? 'חסוך עם חבילות' : 'Save with Bundles'}
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        {language === 'he'
                            ? 'שלב מוצרים וחסוך עד 15% על הקנייה שלך'
                            : 'Combine products and save up to 15% on your purchase'
                        }
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {bundles.map((bundle, index) => (
                        <motion.div
                            key={bundle.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow"
                        >
                            {bundle.tag && (
                                <div className={`absolute top-4 right-4 bg-gradient-to-r ${bundle.gradient} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                                    {language === 'he' ? bundle.tag.he : bundle.tag.en}
                                </div>
                            )}

                            <div className={`h-2 bg-gradient-to-r ${bundle.gradient}`} />

                            <div className="p-6">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${bundle.gradient} flex items-center justify-center mb-4`}>
                                    <bundle.icon className="w-6 h-6 text-white" />
                                </div>

                                <h3 className="text-xl font-bold mb-2">
                                    {language === 'he' ? bundle.name.he : bundle.name.en}
                                </h3>

                                <p className="text-gray-600 text-sm mb-4">
                                    {language === 'he' ? bundle.description.he : bundle.description.en}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {bundle.products.map((product) => (
                                        <span
                                            key={product}
                                            className="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded"
                                        >
                                            {product}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-3xl font-black">
                                        ₪{bundle.bundlePrice}
                                    </span>
                                    <span className="text-gray-400 line-through text-lg">
                                        ₪{bundle.originalPrice}
                                    </span>
                                    <span className="text-green-600 text-sm font-bold">
                                        {language === 'he' ? 'חיסכון' : 'Save'} ₪{bundle.originalPrice - bundle.bundlePrice}
                                    </span>
                                </div>

                                <Link
                                    to="/products"
                                    className={`block w-full text-center py-3 px-4 rounded-xl bg-gradient-to-r ${bundle.gradient} text-white font-bold hover:opacity-90 transition-opacity`}
                                >
                                    {language === 'he' ? 'בחר חבילה' : 'Select Bundle'}
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
