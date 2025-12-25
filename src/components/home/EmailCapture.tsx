import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Gift, CheckCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function EmailCapture() {
    const { language } = useLanguage();
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSubmitted(true);
        setIsLoading(false);
    };

    if (isSubmitted) {
        return (
            <section className="py-16 bg-gradient-to-r from-emerald-600 to-green-500">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center text-white"
                    >
                        <CheckCircle className="w-16 h-16 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold mb-2">
                            {language === 'he' ? 'תודה שנרשמת!' : 'Thanks for subscribing!'}
                        </h3>
                        <p className="text-lg opacity-90">
                            {language === 'he'
                                ? 'קוד הנחה של 10% נשלח לאימייל שלך'
                                : 'A 10% discount code has been sent to your email'
                            }
                        </p>
                    </motion.div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16 bg-gradient-to-r from-violet-600 to-purple-600 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-2xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                            <Gift className="w-5 h-5 text-white" />
                            <span className="text-white font-medium">
                                {language === 'he' ? 'הצטרף וקבל 10% הנחה' : 'Join & Get 10% Off'}
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                            {language === 'he'
                                ? 'קבל הנחה על ההזמנה הראשונה'
                                : 'Get a Discount on Your First Order'
                            }
                        </h2>

                        <p className="text-lg text-white/80 mb-8">
                            {language === 'he'
                                ? 'הירשם לניוזלטר שלנו וקבל קוד הנחה של 10% + מדריך בריאות חינם'
                                : 'Subscribe to our newsletter and get 10% off + a free health guide'
                            }
                        </p>

                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder={language === 'he' ? 'הכנס את האימייל שלך' : 'Enter your email'}
                                required
                                className="flex-1 px-5 py-4 rounded-full text-gray-900 placeholder-gray-500 font-medium focus:outline-none focus:ring-2 focus:ring-white/50"
                                dir={language === 'he' ? 'rtl' : 'ltr'}
                            />
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex items-center justify-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors disabled:opacity-70"
                            >
                                {isLoading ? (
                                    <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        {language === 'he' ? 'שלח' : 'Subscribe'}
                                    </>
                                )}
                            </button>
                        </form>

                        <p className="text-white/60 text-sm mt-4">
                            {language === 'he'
                                ? 'לא נשלח ספאם. ניתן לבטל בכל עת.'
                                : 'No spam. Unsubscribe anytime.'
                            }
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
