import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEOHead } from '../components/seo/SEOHead';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { ArrowLeft, Clock, User, Share2, Bookmark } from 'lucide-react';

export function BlogPost() {
    const { id } = useParams();
    const { language } = useLanguage();
    const t = translations[language].blog;

    // Find the post by ID (assuming ID is index + 1)
    const postIndex = parseInt(id || '1') - 1;
    const post = t.posts[postIndex];

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    return (
        <PageWrapper>
            <SEOHead
                title={post.title}
                description={post.excerpt}
                type="article"
            />

            <div className="min-h-screen pt-32 pb-20 bg-white">
                <article className="container mx-auto px-6 max-w-4xl">
                    {/* Back Link */}
                    <Link to="/blog" className="inline-flex items-center text-sm font-bold text-gray-400 hover:text-black transition-colors mb-12 uppercase tracking-widest group">
                        <ArrowLeft size={16} className="mx-2 transition-transform group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" />
                        {language === 'he' ? 'חזרה לבלוג' : 'Back to Blog'}
                    </Link>

                    {/* Header */}
                    <header className="mb-16">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="px-4 py-1.5 rounded-full bg-black text-white text-[10px] font-black uppercase tracking-widest">
                                {post.category}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black leading-tight mb-8 tracking-tighter">
                            {post.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 font-medium pb-8 border-b border-gray-100">
                            <div className="flex items-center gap-2">
                                <User size={16} />
                                <span>{post.author}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={16} />
                                <span>{post.date}</span>
                            </div>
                            <div className="flex items-center gap-2 ml-auto">
                                <button className="p-2 hover:bg-gray-50 rounded-full transition-colors"><Share2 size={18} /></button>
                                <button className="p-2 hover:bg-gray-50 rounded-full transition-colors"><Bookmark size={18} /></button>
                            </div>
                        </div>
                    </header>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="prose prose-lg prose-gray max-w-none"
                    >
                        {/* Summary/Intro */}
                        <div className="bg-gray-50/50 border-l-4 border-black p-8 rounded-r-3xl mb-12">
                            <p className="text-xl font-medium text-gray-800 leading-relaxed italic m-0">
                                {post.excerpt}
                            </p>
                        </div>

                        {/* Full Content Container - To be populated from translations */}
                        <div className="space-y-8 text-gray-700 leading-relaxed text-lg"
                            dangerouslySetInnerHTML={{ __html: post.content || '' }}
                        />

                        {/* If no content yet, show a placeholder */}
                        {!post.content && (
                            <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-3xl">
                                <p className="text-gray-400">Content expansion in progress...</p>
                            </div>
                        )}
                    </motion.div>
                </article>
            </div>
        </PageWrapper>
    );
}
