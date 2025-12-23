import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PageWrapper } from '../components/layout/PageWrapper';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';

export function Contact() {
    const { language } = useLanguage();
    const t = translations[language].contact;

    const contactItems = [
        { icon: Phone, title: t.phone, text: "+972 54-345-0400" },
        { icon: Mail, title: t.email, text: "support@mrd-innovations.com" },
        { icon: MapPin, title: t.offices, text: t.location }
    ];

    return (
        <PageWrapper>
            <div className="min-h-screen bg-background pt-20 pb-20 px-6">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-surface rounded-[3rem] overflow-hidden border border-white/5">
                        {/* Contact Info */}
                        <div className="p-12 md:p-16 bg-gradient-to-br from-primary/10 to-purple-900/10">
                            <motion.h1
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-4xl md:text-5xl font-black mb-8"
                            >
                                {t.title}
                            </motion.h1>
                            <p className="text-gray-400 text-lg mb-12">
                                {t.subtitle}
                            </p>

                            <div className="space-y-8">
                                {contactItems.map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 + 0.3 }}
                                        className="flex items-center gap-6"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary">
                                            <item.icon size={24} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">{item.title}</h3>
                                            <p className="text-gray-400">{item.text}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Form */}
                        <div className="p-12 md:p-16">
                            <form className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-400">{t.fullName}</label>
                                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder={t.placeholderName} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-400">{t.email}</label>
                                        <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="email@example.com" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400">{t.subject}</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder={t.placeholderSubject} />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-400">{t.message}</label>
                                    <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder={t.placeholderMessage} />
                                </div>

                                <Button size="lg" variant="glow" className="w-full">
                                    {t.send} <Send size={18} className="ml-2" />
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
}
