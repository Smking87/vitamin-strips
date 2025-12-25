import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Shield } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function CartDrawer() {
    const { items, removeItem, updateQuantity, total, isOpen, closeCart } = useCart();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; }
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-60"
                    />
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed top-0 left-0 bottom-0 w-full max-w-md bg-surface border-r border-white/10 z-70 flex flex-col shadow-2xl"
                    >
                        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-surface/95 backdrop-blur-xl">
                            <div className="flex items-center gap-2">
                                <ShoppingBag size={20} className="text-primary" />
                                <h2 className="text-xl font-bold">העגלה שלך</h2>
                                <span className="bg-white/10 text-xs px-2 py-1 rounded-full">{items.length} פריטים</span>
                            </div>
                            <button
                                onClick={closeCart}
                                className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
                                        <ShoppingBag size={40} className="text-gray-600" />
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-300">העגלה ריקה</h3>
                                    <p className="text-gray-500 max-w-xs">נראה שעדיין לא בחרתם דרך בריאה יותר לחיות. זה הזמן להתחיל!</p>
                                    <Button variant="outline" onClick={closeCart} className="mt-4">
                                        חזרה לחנות
                                    </Button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <motion.div
                                        layout
                                        key={item.id}
                                        className="flex gap-4 bg-white/5 p-4 rounded-2xl border border-white/5"
                                    >
                                        <div className={cn("w-20 h-20 rounded-xl flex items-center justify-center shrink-0", item.color || "bg-gray-800")}>
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} className="w-full h-full object-contain rounded-xl p-1" />
                                            ) : (
                                                <span className="text-2xl font-bold text-white/50">{item.name[0]}</span>
                                            )}
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-bold">{item.name}</h3>
                                                <button onClick={() => removeItem(item.id)} className="text-gray-500 hover:text-red-400 transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <div className="flex items-center justify-between mt-2">
                                                <div className="flex items-center gap-3 bg-black/40 rounded-lg p-1">
                                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:text-primary transition-colors disabled:opacity-50">
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:text-primary transition-colors">
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <span className="font-bold text-primary">₪{item.price * item.quantity}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className="p-6 border-t border-white/5 bg-surface/50 backdrop-blur-lg">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-gray-400">סה"כ לתשלום</span>
                                    <span className="text-2xl font-bold">₪{total}</span>
                                </div>
                                <Link to="/checkout" onClick={closeCart}>
                                    <Button variant="glow" className="w-full text-lg py-4">
                                        מעבר לתשלום
                                    </Button>
                                </Link>
                                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-500">
                                    <Shield size={12} />
                                    תשלום מאובטח ומוצפן 100%
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
