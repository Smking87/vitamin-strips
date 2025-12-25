import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Truck, CreditCard, Package, RefreshCw, Shield, Leaf } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEOHead } from '../components/seo/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';


export function FAQ() {
    const { language } = useLanguage();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const tSource = translations[language].faq;
    const t = {
        title: tSource.title,
        subtitle: tSource.subtitle,
        stillHaveQuestions: tSource.stillHaveQuestions,
        contactUs: tSource.contactUs,
    };

    const iconMap: Record<string, React.ElementType> = {
        GENERAL: HelpCircle,
        SHIPPING: Truck,
        PAYMENT: CreditCard,
        RETURNS: RefreshCw,
        SAFETY: Shield,
        DIET: Leaf,
        USAGE: Package
    };

    const faqs = tSource.items.map(item => ({
        ...item,
        icon: iconMap[item.category] || HelpCircle
    }));

    return (
        <PageWrapper>
            <SEOHead
                title={t.title}
                description={t.subtitle}
            />
            <div className="min-h-screen pt-28 pb-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-6 max-w-4xl">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-5xl md:text-6xl font-black mb-4">{t.title}</h1>
                        <p className="text-xl text-gray-600">{t.subtitle}</p>
                    </motion.div>

                    {/* FAQ Items */}
                    <div className="space-y-4">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;
                            const Icon = faq.icon;

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                                >
                                    <button
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        className="w-full px-6 py-5 flex items-center gap-4 text-right hover:bg-gray-50 transition-colors"
                                    >
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isOpen ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`}>
                                            <Icon size={20} />
                                        </div>
                                        <span className="flex-1 font-bold text-lg">{faq.question}</span>
                                        <motion.div
                                            animate={{ rotate: isOpen ? 180 : 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <ChevronDown className="text-gray-400" />
                                        </motion.div>
                                    </button>

                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                                            >
                                                <div className="px-6 pb-6 pt-2 border-t border-gray-50">
                                                    <div className="md:pr-14">
                                                        <p className="text-gray-600 leading-relaxed text-lg">
                                                            {faq.answer}
                                                        </p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Contact CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-16 text-center"
                    >
                        <p className="text-gray-500 mb-4">{t.stillHaveQuestions}</p>
                        <a
                            href="/contact"
                            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors"
                        >
                            {t.contactUs}
                        </a>
                    </motion.div>
                </div>
            </div>
        </PageWrapper>
    );
}
