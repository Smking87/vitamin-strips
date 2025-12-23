import { motion } from 'framer-motion';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEOHead } from '../components/seo/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, Sparkles, Zap, Brain } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Blog() {
    const { language } = useLanguage();
    // Simplified specific translations for blog (could be moved to key files later)
    const t = {
        title: language === 'he' ? 'בלוג ומדע' : 'Blog & Science',
        subtitle: language === 'he' ? 'גלו את הטכנולוגיה שמאחורי הסטריפים' : 'Discover the technology behind the strips',
        readMore: language === 'he' ? 'קרא עוד' : 'Read More',
    };

    const posts = [
        {
            id: 1,
            title: language === 'he' ? 'למה ספיגה בפה יעילה יותר?' : 'Why Oral Absorption is Superior?',
            category: 'SCIENCE',
            desc: language === 'he' ? 'ההבדל המדעי בין כדורים שעוברים בקיבה לבין סטריפים שמגיעים ישירות לדם.' : 'The scientific difference between pills passing through the stomach versus strips entering the bloodstream directly.',
            color: 'bg-blue-500',
            icon: Zap
        },
        {
            id: 2,
            title: language === 'he' ? 'נוטרופיקה: הדלק של המוח' : 'Nootropics: Fuel for the Brain',
            category: 'INGREDIENTS',
            desc: language === 'he' ? 'מהם נוטרופיים ואיך הם משפרים את הזיכרון והריכוז לטווח ארוך.' : 'What are nootropics and how do they improve long-term memory and focus.',
            color: 'bg-purple-500',
            icon: Brain
        },
        {
            id: 3,
            title: language === 'he' ? 'עתיד תוספי התזונה' : 'The Future of Supplements',
            category: 'LIFESTYLE',
            desc: language === 'he' ? 'איך טכנולוגיה ננו-מולקולרית משנה את הדרך שבה אנחנו צורכים ויטמינים.' : 'How nano-molecular technology is changing the way we consume vitamins.',
            color: 'bg-green-500',
            icon: Sparkles
        }
    ];

    return (
        <PageWrapper>
            <SEOHead
                title={t.title}
                description={t.subtitle}
                type="article"
            />
            <div className="min-h-screen pt-24 pb-20 bg-background grain">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16 max-w-3xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">{t.title}</h1>
                        <p className="text-xl text-gray-500 font-medium">{t.subtitle}</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post, i) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative bg-white/50 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-black/5 transition-all duration-300"
                            >
                                <div className={`h-48 ${post.color} opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center`}>
                                    <post.icon size={48} className="text-white opacity-80 group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="p-8">
                                    <div className="text-xs font-bold tracking-widest opacity-40 mb-3">{post.category}</div>
                                    <h2 className="text-2xl font-bold mb-4 leading-tight group-hover:text-blue-600 transition-colors">{post.title}</h2>
                                    <p className="text-gray-500 mb-6 leading-relaxed text-sm h-16 line-clamp-3">
                                        {post.desc}
                                    </p>
                                    <Link to="#" className="inline-flex items-center text-sm font-bold uppercase tracking-wide group-hover:gap-2 transition-all">
                                        {t.readMore} <ArrowRight size={14} className="ml-1 rtl:rotate-180" />
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
}
