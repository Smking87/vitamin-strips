import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Truck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function ShippingBanner() {
    const { language } = useLanguage();
    const [isVisible, setIsVisible] = useState(true);
    const [isDismissed, setIsDismissed] = useState(false);

    useEffect(() => {
        const dismissed = sessionStorage.getItem('shipping-banner-dismissed');
        if (dismissed) {
            setIsDismissed(true);
            setIsVisible(false);
        }
    }, []);

    const handleDismiss = () => {
        setIsVisible(false);
        setIsDismissed(true);
        sessionStorage.setItem('shipping-banner-dismissed', 'true');
    };

    if (isDismissed) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-gradient-to-r from-emerald-600 to-green-500 text-white relative overflow-hidden"
                >
                    <div className="container mx-auto px-6 py-2.5 flex items-center justify-center gap-3">
                        <Truck className="w-5 h-5 flex-shrink-0" />
                        <p className="text-sm md:text-base font-medium text-center">
                            {language === 'he'
                                ? '🎉 משלוח חינם לכל ישראל בהזמנות מעל ₪299 • משלוח תוך 3-5 ימי עסקים'
                                : '🎉 Free Shipping in Israel on orders over ₪299 • Delivery in 3-5 business days'
                            }
                        </p>
                        <button
                            onClick={handleDismiss}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/20 rounded-full transition-colors"
                            aria-label="Dismiss"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
