import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Zap, Shield, Target } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PageWrapper } from '../components/layout/PageWrapper';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../translations';
import { ProductCard } from '../components/ui/ProductCard';
import { ScienceScroll } from '../components/home/ScienceScroll';
import { SEOHead } from '../components/seo/SEOHead';
import { TrustBar } from '../components/home/TrustBar';
import { ShippingBanner } from '../components/home/ShippingBanner';
import { ComparisonTable } from '../components/home/ComparisonTable';
import { BundleSection } from '../components/home/BundleSection';
import { EmailCapture } from '../components/home/EmailCapture';
import { StickyCTA } from '../components/layout/StickyCTA';

const products = [
    { id: 'longivitix', name: 'LONGIVITI-X', title: 'LONG LIFE', desc: 'Premium longevity autophagy formula.', color: 'text-emerald-500', accent: 'bg-emerald-500', price: 199 },
    { id: 'vitx', name: 'VIT-X', title: 'MULTIVITAMIN', desc: 'Complete daily health & vitality matrix.', color: 'text-vitx', accent: 'bg-vitx', price: 129 },
    { id: 'enerx', name: 'ENER-X', title: 'ENERGY & FOCUS', desc: 'Peak performance neural enhancer.', color: 'text-enerx', accent: 'bg-enerx', price: 129 },
    { id: 'focusx', name: 'FOCUS-X', title: 'COGNITIVE CLARITY', desc: 'Advanced nootropic blend.', color: 'text-focusx', accent: 'bg-focusx', price: 129 },
    { id: 'calmx', name: 'CALM-X', title: 'STRESS RELIEF', desc: 'Cortisol regulation system.', color: 'text-purple-500', accent: 'bg-purple-500', price: 129 },
];

const heroHighlights = {
    he: [
        { icon: Zap, text: '95% ספיגה' },
        { icon: Shield, text: '30 שניות לפעולה' },
        { icon: Target, text: 'אפס חומרי מילוי' },
    ],
    en: [
        { icon: Zap, text: '95% Absorption' },
        { icon: Shield, text: '30 Sec Action' },
        { icon: Target, text: 'Zero Fillers' },
    ],
};

export function Home() {
    const { language } = useLanguage();
    const t = translations[language].home;
    const scrollRef = useRef(null);
    const heroRef = useRef(null);
    const { setTheme } = useTheme();

    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -100]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);
    const scale = useTransform(scrollY, [0, 300], [1, 0.95]);

    useEffect(() => {
        setTheme('default');
    }, [setTheme]);

    const highlights = heroHighlights[language];

    return (
        <PageWrapper>
            <SEOHead
                title={language === 'he' ? 'דף הבית' : 'Home'}
                description={t.hero.description}
            />

            {/* Shipping Banner */}
            <ShippingBanner />

            {/* Sticky Mobile CTA */}
            <StickyCTA />

            <div ref={scrollRef} className="bg-background text-foreground">
                {/* 1. Hero Section (Improved Value Proposition) */}
                <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background pt-16 pb-8">
                    {/* Performance-Optimized CSS Mesh Background with Parallax */}
                    <motion.div
                        style={{ y: y1 }}
                        className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40"
                    >
                        <div className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] bg-linear-to-br from-gray-100 via-white to-gray-200 rounded-full blur-[120px] animate-mesh-1" />
                        <div className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-linear-to-tr from-gray-200 via-white to-gray-50 rounded-full blur-[100px] animate-mesh-2" />
                    </motion.div>

                    <motion.div
                        style={{ opacity, scale, y: y2 }}
                        className="container relative z-10 px-4 md:px-6 text-center flex flex-col justify-center items-center"
                    >
                        <div className="flex flex-col items-center max-w-4xl">
                            {/* Subtitle Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="mb-6 relative inline-block"
                            >
                                <span className="relative z-10 text-xs md:text-sm font-bold tracking-[0.4em] uppercase py-2 px-6 border border-black/10 rounded-full bg-white/50 backdrop-blur-md">
                                    {t.hero.subtitle}
                                </span>
                            </motion.div>

                            {/* Main Headline */}
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter mb-6 text-black select-none">
                                <span className="block">{t.hero.titleMain}</span>
                                <span className="block text-transparent bg-clip-text bg-linear-to-b from-black to-gray-400 opacity-80">{t.hero.titleHighlight}</span>
                            </h1>

                            {/* Clear Value Proposition */}
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="text-lg md:text-2xl text-gray-700 max-w-2xl mx-auto mb-6 font-semibold leading-relaxed"
                            >
                                {language === 'he'
                                    ? 'סטריפים נמסים שמספקים ויטמינים ישירות לזרם הדם -\nספיגה של 95% לעומת 20% בכדורים.'
                                    : 'Dissolving strips that deliver vitamins directly to your bloodstream -\n95% absorption vs 20% from pills.'
                                }
                            </motion.p>

                            {/* 3 Highlight Badges */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="flex flex-wrap justify-center gap-4 mb-8"
                            >
                                {highlights.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-2 px-4 py-2.5 bg-black/5 rounded-full backdrop-blur-sm"
                                    >
                                        <item.icon className="w-4 h-4 text-black" />
                                        <span className="text-sm font-bold text-black">{item.text}</span>
                                    </div>
                                ))}
                            </motion.div>

                            {/* Single Clear CTA */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="flex flex-col items-center gap-4"
                            >
                                <Link to="/products">
                                    <Button size="lg" magnetic className="btn-premium rounded-full px-14 h-16 text-lg bg-black text-white hover:scale-105 transition-transform shadow-2xl font-bold">
                                        {language === 'he' ? 'קנה עכשיו' : 'Shop Now'}
                                    </Button>
                                </Link>
                                <span className="text-sm text-gray-500 font-medium">
                                    {language === 'he' ? '✓ משלוח חינם מעל ₪299' : '✓ Free shipping over ₪299'}
                                </span>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Scroll Indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5, duration: 1 }}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    >
                        <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Scroll</span>
                        <div className="w-px h-12 bg-linear-to-b from-gray-900 to-transparent opacity-20"></div>
                    </motion.div>
                </section>

                {/* 1.5 Trust Bar */}
                <TrustBar />

                {/* 2. Fruit Splash Visual Section */}
                <section className="relative py-24 md:py-40 overflow-hidden bg-white">
                    <div className="container mx-auto px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/* Image Side */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="relative order-2 lg:order-1"
                            >
                                <img
                                    src="/images/fruit-splash.png"
                                    alt="Vitamin Strips Fruit Explosion"
                                    className="w-full h-auto max-w-lg mx-auto drop-shadow-2xl mix-blend-multiply"
                                    style={{ filter: 'contrast(1.05)' }}
                                />
                            </motion.div>

                            {/* Text Side */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="order-1 lg:order-2 text-center lg:text-right"
                            >
                                <span className="text-sm font-bold tracking-widest text-gray-600 uppercase block mb-4">
                                    {language === 'he' ? 'טעם של חדשנות' : 'A Taste of Innovation'}
                                </span>
                                <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                                    {language === 'he' ? 'טעמים אמיתיים.' : 'Real Flavors.'}<br />
                                    <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-red-500">
                                        {language === 'he' ? 'ספיגה מקסימלית.' : 'Maximum Absorption.'}
                                    </span>
                                </h2>
                                <p className="text-xl text-gray-700 leading-relaxed max-w-lg mx-auto lg:mr-0 lg:ml-auto mb-8 font-medium">
                                    {language === 'he'
                                        ? 'הסטריפים שלנו משלבים פירות טבעיים עם טכנולוגיית ספיגה פורצת דרך.\nכל סטריפ מכיל מינון מדויק שנספג ישירות לזרם הדם.'
                                        : 'Our strips combine natural fruits with breakthrough absorption technology.\nEach strip contains a precise dose that absorbs directly into the bloodstream.'}
                                </p>
                                <div className="flex flex-wrap gap-4 justify-center lg:justify-end">
                                    <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full">
                                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                        <span className="text-sm font-medium">{language === 'he' ? 'ללא סוכר מוסף' : 'No Added Sugar'}</span>
                                    </div>
                                    <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full">
                                        <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                                        <span className="text-sm font-medium">{language === 'he' ? 'טבעוני 100%' : '100% Vegan'}</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 3. Comparison Table */}
                <ComparisonTable />

                {/* 4. Scientific Advantage (Scrollytelling) */}
                <ScienceScroll />

                {/* 5. Products Collection */}
                <section className="py-32 bg-gray-50/50">
                    <div className="container mx-auto px-6">
                        <div className="flex justify-between items-end mb-16 border-b border-gray-200 pb-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className="text-sm font-bold tracking-widest text-gray-600 uppercase block mb-2">{t.products.subtitle}</span>
                                <h2 className="text-5xl md:text-7xl font-black tracking-tight">{t.products.title}</h2>
                            </motion.div>
                            <Link to="/products" className="hidden md:flex items-center font-medium hover:opacity-70 transition-opacity">
                                {t.products.viewAll} <ArrowUpRight size={18} className="mx-2" />
                            </Link>
                        </div>

                        <div className="flex flex-col items-center gap-16 md:gap-24">
                            {/* Top of Pyramid: Featured Product */}
                            <div className="max-w-sm w-full mx-auto">
                                <ProductCard
                                    product={products[0]}
                                    translations={{
                                        ...translations[language].products[products[0].id as keyof typeof translations.en.products],
                                        subtitle: translations[language].products[products[0].id as keyof typeof translations.en.products].desc
                                    }}
                                    index={0}
                                />
                            </div>

                            {/* Base of Pyramid: Other Products */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 w-full">
                                {products.slice(1).map((product, index) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        translations={{
                                            ...translations[language].products[product.id as keyof typeof translations.en.products],
                                            subtitle: translations[language].products[product.id as keyof typeof translations.en.products].desc
                                        }}
                                        index={index + 1}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6. Bundle Section */}
                <BundleSection />

                {/* 7. Email Capture */}
                <EmailCapture />

                {/* 8. Marquee Text */}
                <div className="py-10 bg-black text-white overflow-hidden whitespace-nowrap border-y border-white/10">
                    <motion.div
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="flex text-8xl font-black tracking-tighter opacity-20 select-none"
                    >
                        {t.marquee.map((item, i) => (
                            <span key={i} className="mx-8">{item}</span>
                        ))}
                        {t.marquee.map((item, i) => (
                            <span key={i + t.marquee.length} className="mx-8">{item}</span>
                        ))}
                    </motion.div>
                </div>
            </div>
        </PageWrapper>
    );
}
