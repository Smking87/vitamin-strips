import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Search, Globe } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../translations';

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { items, toggleCart } = useCart();
    const { language, setLanguage } = useLanguage();
    const t = translations[language].nav;

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            // Prevent scrolling on body and html
            document.body.style.overflow = 'hidden';
            document.body.style.position = 'fixed';
            document.body.style.width = '100%';
            document.body.style.top = `-${window.scrollY}px`;
            document.documentElement.style.overflow = 'hidden';
        } else {
            // Restore scroll position and remove locks
            const scrollY = document.body.style.top;
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.width = '';
            document.body.style.top = '';
            document.documentElement.style.overflow = '';
            // Restore scroll position
            if (scrollY) {
                window.scrollTo(0, parseInt(scrollY || '0') * -1);
            }
        }

        // Cleanup on unmount
        return () => {
            document.body.style.overflow = '';
            document.body.style.position = '';
            document.body.style.width = '';
            document.body.style.top = '';
            document.documentElement.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    const navLinks = [
        { name: t.products, href: '/products' },
        { name: t.science, href: '/science' },
        { name: t.about, href: '/about' },
        { name: t.blog, href: '/blog' },
        { name: t.faq, href: '/faq' },
        { name: t.contact, href: '/contact' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                isScrolled
                    ? 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm'
                    : 'bg-transparent border-transparent py-6'
            )}
        >
            <div className="container mx-auto px-6 h-full flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="relative z-50 group">
                    <div className="flex items-center gap-3">
                        <img src="/mrd-dna-logo.png" alt="MRD" className="w-10 h-10 object-contain" />
                        <span className="text-2xl font-black tracking-tighter text-black">VITAMIN<span className="text-gray-600">STRIPS</span></span>
                    </div>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.href}
                            className="relative text-sm font-bold uppercase tracking-widest text-gray-700 hover:text-black transition-colors group py-2"
                        >
                            {link.name}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6">
                    <div className="hidden md:flex items-center gap-4 border-l border-gray-200 pl-6">
                        {/* Language Switcher */}
                        <button
                            onClick={() => setLanguage(language === 'he' ? 'en' : 'he')}
                            className="flex items-center gap-1 text-sm font-bold text-gray-600 hover:text-black transition-colors uppercase"
                        >
                            <Globe size={16} />
                            {language === 'he' ? 'EN' : 'עב'}
                        </button>

                        <button className="text-gray-600 hover:text-black transition-colors">
                            <Search size={20} />
                        </button>
                        <div className="relative cursor-pointer" onClick={toggleCart}>
                            <ShoppingBag size={20} className="text-gray-600 hover:text-black transition-colors" />
                            {items.length > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black rounded-full text-[10px] flex items-center justify-center font-bold text-white animate-bounce-short">
                                    {items.length}
                                </span>
                            )}
                        </div>
                    </div>

                    <Button size="sm" magnetic className="hidden md:flex rounded-full bg-black text-white hover:bg-gray-800 shadow-none px-6">
                        {t.getStarted}
                    </Button>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-black relative z-50 p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 md:hidden"
                    >
                        {/* Mobile Language Switch */}
                        <button
                            onClick={() => {
                                setLanguage(language === 'he' ? 'en' : 'he');
                                setIsMobileMenuOpen(false);
                            }}
                            className="text-sm font-bold text-gray-400 flex items-center gap-2"
                        >
                            <Globe size={20} />
                            {language === 'he' ? 'ENGLISH VERSION' : 'גרסה בעברית'}
                        </button>

                        {navLinks.map((link, i) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.1 }}
                            >
                                <Link
                                    to={link.href}
                                    className="text-3xl font-black text-black hover:text-gray-600 transition-colors uppercase tracking-tight"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 }}
                            className="mt-4"
                        >
                            <Button className="rounded-full px-10 py-6 text-lg bg-black text-white" onClick={() => setIsMobileMenuOpen(false)}>
                                {t.shopNow}
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
