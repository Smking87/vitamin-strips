import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { Shield, Truck, RefreshCw, Award } from 'lucide-react';

export function TrustBar() {
    const { language } = useLanguage();

    const certifications = [
        {
            icon: '/badges/gmp-badge.svg',
            label: language === 'he' ? 'GMP מוסמך' : 'GMP Certified',
        },
        {
            icon: '/badges/fda-badge.svg',
            label: language === 'he' ? 'מתקן רשום FDA' : 'FDA Registered',
        },
        {
            icon: '/badges/ou-kosher-badge.svg',
            label: language === 'he' ? 'כשרות OU' : 'OU Kosher',
        },
    ];

    const trustItems = [
        {
            icon: Shield,
            text: language === 'he' ? 'איכות מובטחת' : 'Quality Guaranteed',
        },
        {
            icon: Truck,
            text: language === 'he' ? 'משלוח חינם מעל ₪299' : 'Free Shipping Over ₪299',
        },
        {
            icon: RefreshCw,
            text: language === 'he' ? '30 יום החזרה' : '30-Day Returns',
        },
        {
            icon: Award,
            text: language === 'he' ? '+10,000 לקוחות מרוצים' : '10,000+ Happy Customers',
        },
    ];

    return (
        <section className="py-12 bg-white border-y border-black/5 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                    {/* Left Side: Accreditations */}
                    <div className="flex flex-wrap justify-center lg:justify-start items-center gap-10">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex flex-col items-center gap-3 group"
                            >
                                <div className="relative">
                                    <div className="absolute inset-0 bg-black/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <img
                                        src={cert.icon}
                                        alt={cert.label}
                                        className="w-16 h-16 md:w-20 md:h-20 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110"
                                    />
                                </div>
                                <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 group-hover:text-black transition-colors">
                                    {cert.label}
                                </span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Divider Line (Desktop only) */}
                    <div className="hidden lg:block w-px h-16 bg-black/5"></div>

                    {/* Right Side: Trust Props */}
                    <div className="flex flex-wrap justify-center lg:justify-end items-center gap-8 md:gap-12">
                        {trustItems.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-4 group"
                            >
                                <div className="p-3 rounded-2xl bg-gray-50 group-hover:bg-black group-hover:text-white transition-all duration-300">
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400">Trusted</span>
                                    <span className="text-sm font-bold text-black group-hover:text-blue-600 transition-colors">{item.text}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
