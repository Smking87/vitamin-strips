import { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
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

    const currentFeature = features[activeSection];

    return (
        <section ref={targetRef} className="relative h-[400vh] bg-surface">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">

                    {/* Left Side: Dynamic Image */}
                    <div className="hidden lg:flex justify-center items-center h-full relative p-8 order-2 lg:order-1">
                        <div className="relative w-full max-w-md aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border border-black/5 bg-black">
                            <motion.img
                                key={activeSection}
                                src={currentFeature.image}
                                alt="Science Visualization"
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6 }}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                        </div>
                    </div>

                    {/* Right Side: Vertical Stacked Cards */}
                    <div className="lg:col-span-1 z-10 flex flex-col justify-center h-full order-1 lg:order-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="mb-8"
                        >
                            <h3 className="text-4xl md:text-5xl font-black mb-4 leading-tight uppercase tracking-tight">
                                {t.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600">{t.titleHighlight}</span>
                            </h3>
                            <p className="text-lg text-gray-500 leading-relaxed font-medium max-w-lg">
                                {t.description}
                            </p>
                        </motion.div>

                        {/* Vertical Feature Cards */}
                        <div className="space-y-4">
                            {features.map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0.4, x: 20 }}
                                    animate={{
                                        opacity: activeSection === i ? 1 : 0.4,
                                        x: activeSection === i ? 0 : 20,
                                        scale: activeSection === i ? 1 : 0.95
                                    }}
                                    transition={{ duration: 0.4 }}
                                    className={cn(
                                        "p-6 rounded-2xl border transition-all cursor-pointer",
                                        activeSection === i
                                            ? "bg-white shadow-lg border-black/10"
                                            : "bg-white/50 border-transparent"
                                    )}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={cn(
                                            "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                                            activeSection === i ? feature.bgColor : "bg-gray-100",
                                            feature.color
                                        )}>
                                            <feature.icon className="w-6 h-6" strokeWidth={2} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold mb-1">{feature.title}</h4>
                                            <p className={cn(
                                                "text-gray-500 text-sm leading-relaxed transition-all",
                                                activeSection === i ? "opacity-100 max-h-20" : "opacity-0 max-h-0 overflow-hidden"
                                            )}>
                                                {feature.desc}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
