import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export function StickyCTA() {
    const { language } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling 400px
            setIsVisible(window.scrollY > 400);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg md:hidden"
                >
                    <Link
                        to="/products"
                        className="flex items-center justify-center gap-3 w-full bg-black text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-gray-900 transition-colors"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        {language === 'he' ? 'קנה עכשיו - משלוח חינם' : 'Shop Now - Free Shipping'}
                    </Link>
                    <p className="text-center text-xs text-gray-500 mt-2">
                        {language === 'he' ? 'משלוח תוך 3-5 ימי עסקים' : '3-5 business days delivery'}
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
