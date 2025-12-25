import { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useTransform } from 'framer-motion';
import { Zap, Hexagon, Cpu, Check } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../translations';

export function ScienceScroll() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { language } = useLanguage();
    const t = translations[language].home.science;

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    const [activeSection, setActiveSection] = useState(0);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest < 0.25) setActiveSection(0);
        else if (latest < 0.5) setActiveSection(1);
        else if (latest < 0.75) setActiveSection(2);
        else setActiveSection(3);
    });

    const features = [
        {
            icon: Zap,
            title: t.feature1,
            desc: t.feature1Desc,
            color: "text-enerx",
            bgColor: "bg-enerx/10",
            image: "/images/science-comparison.png"
        },
        {
            icon: Hexagon,
            title: t.feature2,
            desc: t.feature2Desc,
            color: "text-focusx",
            bgColor: "bg-focusx/10",
            image: "/images/science-mouth.png"
        },
        {
            icon: Cpu,
            title: t.feature3,
            desc: t.feature3Desc,
            color: "text-vitx",
            bgColor: "bg-vitx/10",
            image: "/images/science-strip-glow.png"
        },
        {
            icon: Check,
            title: t.feature4,
            desc: t.feature4Desc,
            color: "text-gutx",
            bgColor: "bg-gutx/10",
            image: "/images/flavor-amplified.png"
        }
    ];


    const imageScale = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [1, 1.05, 1, 1.05, 1]);
    const imageRotate = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0, 1, -1, 1, 0]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-surface">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-[80vh]">

                    {/* Left Side: Dynamic Image - Optimized opacity transition */}
                    <div className="hidden lg:flex justify-center items-center h-full relative p-4 order-2 lg:order-1">
                        <motion.div
                            style={{ scale: imageScale, rotateZ: imageRotate }}
                            className="relative w-full max-w-sm aspect-9/16 rounded-3xl overflow-hidden shadow-xl border border-black/5 bg-gray-100"
                        >
                            {features.map((feature, i) => (
                                <img
                                    key={i}
                                    src={feature.image}
                                    alt=""
                                    className={cn(
                                        "absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out",
                                        activeSection === i ? "opacity-100" : "opacity-0"
                                    )}
                                    loading="lazy"
                                />
                            ))}
                            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent pointer-events-none"></div>
                        </motion.div>
                    </div>

                    {/* Right Side: Vertical Stacked Cards */}
                    <div className="lg:col-span-1 z-10 flex flex-col justify-center h-full order-1 lg:order-2">
                        <div className="mb-6">
                            <h3 className="text-4xl md:text-5xl font-black mb-3 leading-tight uppercase tracking-tight">
                                {t.title} <span className="text-gray-400">{t.titleHighlight}</span>
                            </h3>
                            <p className="text-lg text-gray-500 leading-relaxed font-medium max-w-lg">
                                {t.description}
                            </p>
                        </div>

                        {/* Vertical Feature Cards - Performance optimized transitions */}
                        <div className="space-y-3">
                            {features.map((feature, i) => (
                                <div
                                    key={i}
                                    onClick={() => setActiveSection(i)}
                                    className={cn(
                                        "p-5 rounded-2xl border transition-all duration-300 cursor-pointer",
                                        activeSection === i
                                            ? "bg-white shadow-md border-black/10 translate-x-1"
                                            : "bg-white/40 border-transparent opacity-50 hover:opacity-70"
                                    )}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={cn(
                                            "w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                                            activeSection === i ? feature.bgColor : "bg-gray-100",
                                            feature.color
                                        )}>
                                            <feature.icon className="w-5 h-5" strokeWidth={2.5} />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold mb-0.5">{feature.title}</h4>
                                            <div className={cn(
                                                "overflow-hidden transition-all duration-500",
                                                activeSection === i ? "max-h-20 opacity-100 mt-1" : "max-h-0 opacity-0"
                                            )}>
                                                <p className="text-gray-500 text-sm leading-relaxed">
                                                    {feature.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
