import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { CreditCard, Wallet, Lock, CheckCircle, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';

export function Checkout() {
    const { items, total } = useCart();
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'bit'>('card');
    const [isSuccess, setIsSuccess] = useState(false);
    const { language } = useLanguage();
    const t = translations[language].checkout;

    if (items.length === 0 && !isSuccess) {
        return (
            <PageWrapper>
                <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
                    <h2 className="text-3xl font-bold mb-4">{t.empty}</h2>
                    <Link to="/products">
                        <Button variant="outline">{t.backToShop}</Button>
                    </Link>
                </div>
            </PageWrapper>
        );
    }

    if (isSuccess) {
        return (
            <PageWrapper>
                <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6"
                    >
                        <CheckCircle size={48} />
                    </motion.div>
                    <h1 className="text-4xl font-bold mb-4">{t.successTitle}</h1>
                    <p className="text-xl text-gray-500 mb-8">{t.successDesc}</p>
                    <Link to="/">
                        <Button size="lg">{t.backHome}</Button>
                    </Link>
                </div>
            </PageWrapper>
        );
    }

    return (
        <PageWrapper>
            <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
                <h1 className="text-4xl font-bold mb-10 text-center">{t.title}</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Right Column: Order Summary */}
                    <div className="order-2 lg:order-1">
                        <div className="bg-surface p-8 rounded-3xl border border-white/10 sticky top-32">
                            <h2 className="text-2xl font-bold mb-6 border-b border-gray-100 pb-4">{t.orderSummary}</h2>
                            <div className="space-y-4 mb-6">
                                {items.map((item) => (
                                    <div key={item.id} className="flex justify-between items-center">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                                {item.image ? (
                                                    <img src={item.image} className="w-full h-full object-cover rounded-lg" />
                                                ) : (
                                                    <img
                                                        src={`/${item.id}-logo.png`}
                                                        className="w-8 h-8 object-contain"
                                                        onError={(e) => e.currentTarget.style.display = 'none'}
                                                    />
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-bold">{item.name}</p>
                                                <p className="text-sm text-gray-500">x{item.quantity}</p>
                                            </div>
                                        </div>
                                        <span className="font-mono">₪{item.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-gray-100 pt-4 space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-500">{t.shipping}</span>
                                    <span className="font-bold text-green-500">{t.free}</span>
                                </div>
                                <div className="flex justify-between text-xl font-bold pt-2">
                                    <span>{t.total}</span>
                                    <span>₪{total}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Left Column: Payment & Shipping */}
                    <div className="order-1 lg:order-2 space-y-8">
                        {/* Shipping Form */}
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                {t.personalDetails}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder={t.firstName} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                <input type="text" placeholder={t.lastName} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                <input type="email" placeholder={t.email} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0 md:col-span-2" />
                                <input type="tel" placeholder={t.phone} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0 md:col-span-2" />
                                <input type="text" placeholder={t.address} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0 md:col-span-2" />
                                <input type="text" placeholder={t.city} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                <input type="text" placeholder={t.zipCode} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                {t.paymentMethod}
                            </h2>

                            <div className="grid grid-cols-3 gap-4 mb-8">
                                <button
                                    onClick={() => setPaymentMethod('card')}
                                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${paymentMethod === 'card' ? 'border-black bg-black text-white' : 'border-gray-100 hover:border-gray-300'}`}
                                >
                                    <CreditCard />
                                    <span className="font-bold">{t.creditCard}</span>
                                </button>
                                <button
                                    onClick={() => setPaymentMethod('bit')}
                                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${paymentMethod === 'bit' ? 'border-[#3DD4C5] bg-[#3DD4C5] text-white' : 'border-gray-100 hover:border-gray-300'}`}
                                >
                                    <Smartphone />
                                    <span className="font-bold">{t.bit}</span>
                                </button>
                                <button
                                    onClick={() => setPaymentMethod('paypal')}
                                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${paymentMethod === 'paypal' ? 'border-[#0070BA] bg-[#0070BA] text-white' : 'border-gray-100 hover:border-gray-300'}`}
                                >
                                    <Wallet />
                                    <span className="font-bold">{t.paypal}</span>
                                </button>
                            </div>

                            {paymentMethod === 'card' && (
                                <div className="space-y-4">
                                    <div className="relative">
                                        <CreditCard className="absolute top-4 right-4 text-gray-400" size={20} />
                                        <input type="text" placeholder={t.cardNumber} className="w-full p-4 pr-12 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder={t.expiry} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                        <input type="text" placeholder={t.cvv} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                    </div>
                                    <input type="text" placeholder={t.cardHolder} className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:border-black focus:ring-0" />
                                </div>
                            )}

                            {paymentMethod === 'bit' && (
                                <div className="text-center p-8 bg-[#E8FAF8] rounded-xl border border-[#3DD4C5]/30">
                                    <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-xl flex items-center justify-center border-2 border-dashed border-[#3DD4C5]">
                                        <div className="text-center">
                                            <Smartphone className="mx-auto text-[#3DD4C5] mb-2" size={32} />
                                            <span className="text-xs text-gray-500">QR Code</span>
                                        </div>
                                    </div>
                                    <p className="text-[#1a8a7d] font-medium mb-4">{t.bitRedirect}</p>
                                    <input
                                        type="tel"
                                        placeholder={t.bitPhone}
                                        className="w-full max-w-xs mx-auto p-4 bg-white rounded-xl border border-[#3DD4C5]/30 focus:border-[#3DD4C5] focus:ring-0 text-center"
                                    />
                                </div>
                            )}

                            {paymentMethod === 'paypal' && (
                                <div className="text-center p-8 bg-blue-50 rounded-xl border border-blue-100 text-blue-800">
                                    <p className="mb-4">{t.paypalRedirect}</p>
                                    <Wallet className="mx-auto opacity-50" size={48} />
                                </div>
                            )}

                            <Button size="lg" className="w-full mt-8 h-16 text-lg" onClick={() => setIsSuccess(true)}>
                                <Lock size={18} className="ml-2" />
                                {t.securePay} ₪{total}
                            </Button>

                            <div className="flex justify-center items-center gap-2 mt-4 text-xs text-gray-400">
                                <Lock size={12} />
                                <span>{t.sslSecure}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
}
