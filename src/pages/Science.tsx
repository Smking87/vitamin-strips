import { motion } from 'framer-motion';
import { Dna, Zap, Shield, Microscope, Layers, Activity } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { Button } from '../components/ui/Button';

export function Science() {
    const { language } = useLanguage();
    const t = translations[language].science;

    return (
        <PageWrapper>
            <div className="min-h-screen bg-background text-white pt-10">
                {/* Hero Section */}
                <section className="relative py-32 px-6 overflow-hidden">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full mix-blend-screen opacity-50" />
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 blur-[150px] rounded-full mix-blend-screen opacity-50" />

                    <div className="container mx-auto relative z-10 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
                                <Microscope size={16} className="text-primary" />
                                <span className="text-sm font-medium tracking-wide text-primary">{t.badge}</span>
                            </div>
                            <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight">
                                {t.title} <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-500">{t.titleHighlight}</span>
                            </h1>
                            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12">
                                {t.description}
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Technology Breakdown */}
                <section className="py-24 bg-surface/50 border-t border-white/5">
                    <div className="container mx-auto px-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {t.features.map((item, i) => {
                                const icons = [Layers, Zap, Dna];
                                const colors = ["text-blue-400", "text-yellow-400", "text-purple-400"];
                                const Icon = icons[i];
                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.2 }}
                                        className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group"
                                    >
                                        <div className={cn("w-14 h-14 rounded-2xl bg-black/50 flex items-center justify-center mb-6 transition-transform group-hover:scale-110", colors[i])}>
                                            <Icon size={28} />
                                        </div>
                                        <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                                        <p className="text-gray-400 leading-relaxed text-sm md:text-base">{item.desc}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Detailed Explanation */}
                <section className="py-32 relative overflow-hidden">
                    <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-8">{t.beyond.title}</h2>
                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center shrink-0">
                                        <Activity size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">{t.beyond.feature1.title}</h3>
                                        <p className="text-gray-400 leading-relaxed">
                                            {t.beyond.feature1.desc}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center shrink-0">
                                        <Shield size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">{t.beyond.feature2.title}</h3>
                                        <p className="text-gray-400 leading-relaxed">
                                            {t.beyond.feature2.desc}
                                        </p>
                                    </div>
                                </div>
                                {t.beyond.feature3 && (
                                    <div className="flex gap-6">
                                        <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-500 flex items-center justify-center shrink-0">
                                            <Dna size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">{t.beyond.feature3.title}</h3>
                                            <p className="text-gray-400 leading-relaxed">
                                                {t.beyond.feature3.desc}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="mt-12">
                                <a href="#research">
                                    <Button variant="primary" size="lg">{t.beyond.cta}</Button>
                                </a>
                            </div>
                        </motion.div>

                        <div className="relative">
                            <div className="absolute inset-0 bg-linear-to-tr from-primary to-purple-600 blur-[80px] opacity-20" />
                            <div className="relative z-10 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-700">
                                <h3 className="text-xl font-mono text-primary mb-4">{t.comparison.title}</h3>

                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-sm font-bold">{t.comparison.mrd}</span>
                                            <span className="text-sm text-primary">95%</span>
                                        </div>
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '95%' }}
                                                transition={{ duration: 1.5, ease: "easeOut" }}
                                                className="h-full bg-linear-to-r from-primary to-purple-500"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-sm font-bold text-gray-500">{t.comparison.pill}</span>
                                            <span className="text-sm text-gray-500">15%</span>
                                        </div>
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '15%' }}
                                                transition={{ duration: 1.5, ease: "easeOut" }}
                                                className="h-full bg-gray-600"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-sm font-bold text-gray-500">{t.comparison.gummy}</span>
                                            <span className="text-sm text-gray-500">25%</span>
                                        </div>
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '25%' }}
                                                transition={{ duration: 1.5, ease: "easeOut" }}
                                                className="h-full bg-gray-600"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-8 border-t border-white/5">
                                    <p className="text-xs text-gray-500 font-mono">
                                        {t.comparison.disclaimer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Materials & Matrix Section */}
                <section className="py-24 bg-white text-black">
                    <div className="container mx-auto px-6">
                        <div className="max-w-4xl mb-16">
                            <h2 className="text-4xl md:text-5xl font-black mb-6">{t.materials.title}</h2>
                            <p className="text-xl text-gray-600 leading-relaxed font-medium">
                                {t.materials.p1}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {t.materials.items.map((item: any, i: number) => (
                                <div key={i} className="p-8 rounded-3xl bg-gray-50 border border-gray-100">
                                    <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Clinical Research Table */}
                <section id="research" className="py-24 border-t border-white/5 bg-black">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black mb-6">{t.research.title}</h2>
                            <p className="text-xl text-gray-400">{t.research.subtitle}</p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-right rtl:text-right ltr:text-left">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="py-6 px-4 text-primary uppercase tracking-widest text-xs">{language === 'he' ? 'מחקר' : 'Study'}</th>
                                        <th className="py-6 px-4 text-primary uppercase tracking-widest text-xs">{language === 'he' ? 'מקור' : 'Source'}</th>
                                        <th className="py-6 px-4 text-primary uppercase tracking-widest text-xs">{language === 'he' ? 'תוצאה קלינית' : 'Clinical Result'}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {t.research.studies.map((study: any, i: number) => (
                                        <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                            <td className="py-8 px-4 font-bold text-lg">{study.title}</td>
                                            <td className="py-8 px-4 text-gray-400 font-mono text-sm">{study.source}</td>
                                            <td className="py-8 px-4 text-blue-400 font-medium">{study.result}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </div>
        </PageWrapper>
    );
}

// Add cn helper since it's used
function cn(...classes: any[]) {
    return classes.filter(Boolean).join(' ');
}
