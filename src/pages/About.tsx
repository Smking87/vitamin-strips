import { motion } from 'framer-motion';
import { Target, Users, Award, Rocket } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';

export function About() {
    const { language } = useLanguage();
    const t = translations[language].about;

    const statsIcons = [Target, Rocket, Users, Award];

    return (
        <PageWrapper>
            <div className="min-h-screen bg-background text-white pt-10">
                {/* Hero Section */}
                <section className="relative py-20 px-6 overflow-hidden">
                    <div className="absolute inset-0 bg-linear-to-b from-purple-900/20 to-background opacity-50" />
                    <div className="container mx-auto relative z-10 text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-black mb-6"
                        >
                            {t.hero.title}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
                        >
                            {t.hero.subtitle}
                        </motion.p>
                    </div>
                </section>

                {/* Content Grid */}
                <section className="py-20 bg-surface/30">
                    <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <h2 className="text-3xl font-bold text-primary">{t.innovation.title}</h2>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                {t.innovation.p1}
                            </p>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                {t.innovation.p2}
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-2 gap-4">
                            {t.stats.map((item, i) => {
                                const Icon = statsIcons[i];
                                return (
                                    <motion.div
                                        key={i}
                                        whileHover={{ y: -5 }}
                                        className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors"
                                    >
                                        <Icon className="text-primary mb-4" size={32} />
                                        <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                                        <p className="text-gray-400 text-sm">{item.text}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                    {/* Vision Section */}
                    <section className="py-24 border-t border-white/5">
                        <div className="container mx-auto px-6 text-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="max-w-4xl mx-auto p-12 rounded-[40px] bg-linear-to-br from-primary/10 to-transparent border border-white/10"
                            >
                                <h2 className="text-4xl font-black mb-8">{t.vision.title}</h2>
                                <p className="text-2xl text-gray-300 leading-relaxed font-medium">
                                    "{t.vision.text}"
                                </p>
                            </motion.div>
                        </div>
                    </section>
                </section>
            </div>
        </PageWrapper>
    );
}
