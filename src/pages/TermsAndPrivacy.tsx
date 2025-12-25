import { motion } from 'framer-motion';
import { Shield, FileText, Lock } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SEOHead } from '../components/seo/SEOHead';
import { useLanguage } from '../context/LanguageContext';

export function TermsAndPrivacy() {
    const { language } = useLanguage();

    const t = {
        title: language === 'he' ? 'תנאי שימוש ומדיניות פרטיות' : 'Terms & Privacy Policy',
        lastUpdated: language === 'he' ? 'עדכון אחרון: דצמבר 2024' : 'Last updated: December 2024',

        terms: {
            title: language === 'he' ? 'תנאי שימוש' : 'Terms of Service',
            sections: language === 'he' ? [
                {
                    title: 'קבלת התנאים',
                    content: 'בעצם השימוש באתר VStrips, אתה מסכים לתנאי שימוש אלה. אם אינך מסכים לתנאים, אנא הימנע משימוש באתר.'
                },
                {
                    title: 'הזמנות ותשלומים',
                    content: 'כל המחירים באתר כוללים מע"מ. התשלום מתבצע באופן מאובטח דרך ספקי התשלום המורשים שלנו. אנו שומרים את הזכות לשנות מחירים ללא הודעה מוקדמת.'
                },
                {
                    title: 'משלוחים',
                    content: 'זמני המשלוח המוצגים הם הערכות בלבד. איננו אחראים לעיכובים שנגרמים על ידי חברות השילוח או גורמים שאינם בשליטתנו.'
                },
                {
                    title: 'החזרות והחזרים',
                    content: 'אנו מציעים החזר כספי מלא תוך 30 יום מקבלת המוצר, בתנאי שהמוצר לא נפתח ובאריזתו המקורית.'
                },
                {
                    title: 'הגבלת אחריות',
                    content: 'המוצרים שלנו הם תוספי תזונה ואינם מיועדים לאבחן, לטפל, לרפא או למנוע מחלות. יש להתייעץ עם רופא לפני השימוש.'
                }
            ] : [
                {
                    title: 'Acceptance of Terms',
                    content: 'By using the VStrips website, you agree to these terms of use. If you do not agree to the terms, please refrain from using the site.'
                },
                {
                    title: 'Orders and Payments',
                    content: 'All prices on the site include VAT. Payment is made securely through our authorized payment providers. We reserve the right to change prices without prior notice.'
                },
                {
                    title: 'Shipping',
                    content: 'Shipping times displayed are estimates only. We are not responsible for delays caused by shipping companies or factors beyond our control.'
                },
                {
                    title: 'Returns and Refunds',
                    content: 'We offer a full refund within 30 days of receiving the product, provided the product is unopened and in its original packaging.'
                },
                {
                    title: 'Limitation of Liability',
                    content: 'Our products are dietary supplements and are not intended to diagnose, treat, cure or prevent disease. Consult a doctor before use.'
                }
            ]
        },

        privacy: {
            title: language === 'he' ? 'מדיניות פרטיות' : 'Privacy Policy',
            sections: language === 'he' ? [
                {
                    title: 'מידע שאנו אוספים',
                    content: 'אנו אוספים מידע שאתה מספק לנו ישירות: שם, כתובת אימייל, מספר טלפון, כתובת למשלוח, ופרטי תשלום.'
                },
                {
                    title: 'שימוש במידע',
                    content: 'אנו משתמשים במידע לעיבוד הזמנות, שליחת עדכונים, שיפור השירות, ושליחת חומרים שיווקיים (באישורך בלבד).'
                },
                {
                    title: 'אבטחת מידע',
                    content: 'אנו משתמשים בהצפנת SSL וטכנולוגיות אבטחה מתקדמות להגנה על המידע שלך. פרטי התשלום מעובדים ישירות דרך ספקי תשלום מאובטחים.'
                },
                {
                    title: 'שיתוף מידע',
                    content: 'איננו מוכרים או משתפים את המידע האישי שלך עם צדדים שלישיים, למעט ספקי שירות הנחוצים לביצוע ההזמנה.'
                },
                {
                    title: 'עוגיות (Cookies)',
                    content: 'האתר משתמש בעוגיות לשיפור חווית המשתמש. ניתן לנהל את הגדרות העוגיות דרך הדפדפן שלך.'
                },
                {
                    title: 'זכויותיך',
                    content: 'יש לך זכות לגשת למידע שלך, לתקן אותו, או לבקש את מחיקתו. צור קשר בכתובת privacy@vstrips.com.'
                }
            ] : [
                {
                    title: 'Information We Collect',
                    content: 'We collect information you provide directly to us: name, email address, phone number, shipping address, and payment details.'
                },
                {
                    title: 'Use of Information',
                    content: 'We use information to process orders, send updates, improve service, and send marketing materials (with your consent only).'
                },
                {
                    title: 'Information Security',
                    content: 'We use SSL encryption and advanced security technologies to protect your information. Payment details are processed directly through secure payment providers.'
                },
                {
                    title: 'Information Sharing',
                    content: 'We do not sell or share your personal information with third parties, except for service providers necessary to fulfill your order.'
                },
                {
                    title: 'Cookies',
                    content: 'The site uses cookies to improve user experience. You can manage cookie settings through your browser.'
                },
                {
                    title: 'Your Rights',
                    content: 'You have the right to access your information, correct it, or request its deletion. Contact us at privacy@vstrips.com.'
                }
            ]
        }
    };

    return (
        <PageWrapper>
            <SEOHead
                title={t.title}
                description={language === 'he' ? 'תנאי שימוש ומדיניות פרטיות של VStrips' : 'VStrips Terms of Service and Privacy Policy'}
            />
            <div className="min-h-screen pt-28 pb-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-6 max-w-4xl">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-4xl md:text-5xl font-black mb-4">{t.title}</h1>
                        <p className="text-gray-500">{t.lastUpdated}</p>
                    </motion.div>

                    {/* Terms of Service */}
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-16"
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center">
                                <FileText size={24} />
                            </div>
                            <h2 className="text-3xl font-bold">{t.terms.title}</h2>
                        </div>

                        <div className="space-y-6">
                            {t.terms.sections.map((section, i) => (
                                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100">
                                    <h3 className="font-bold text-lg mb-2">{section.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{section.content}</p>
                                </div>
                            ))}
                        </div>
                    </motion.section>

                    {/* Privacy Policy */}
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center">
                                <Lock size={24} />
                            </div>
                            <h2 className="text-3xl font-bold">{t.privacy.title}</h2>
                        </div>

                        <div className="space-y-6">
                            {t.privacy.sections.map((section, i) => (
                                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100">
                                    <h3 className="font-bold text-lg mb-2">{section.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{section.content}</p>
                                </div>
                            ))}
                        </div>
                    </motion.section>

                    {/* Contact */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="mt-16 p-8 bg-gray-100 rounded-3xl text-center"
                    >
                        <Shield className="mx-auto mb-4 text-gray-400" size={32} />
                        <p className="text-gray-600 mb-2">
                            {language === 'he' ? 'שאלות? צור קשר:' : 'Questions? Contact us:'}
                        </p>
                        <a href="mailto:legal@vstrips.com" className="font-bold text-black hover:underline">
                            legal@vstrips.com
                        </a>
                    </motion.div>
                </div>
            </div>
        </PageWrapper>
    );
}
