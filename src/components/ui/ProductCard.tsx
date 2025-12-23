import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
    product: {
        id: string;
        price: number;
        color?: string; // Tailwind text color class e.g. text-vitx
        accent?: string; // Tailwind bg color class e.g. bg-vitx
    };
    translations: {
        name: string;
        title: string;
        subtitle?: string;
    };
    index?: number;
}

export function ProductCard({ product, translations, index = 0 }: ProductCardProps) {
    const { addItem } = useCart();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative"
        >
            <Link to={`/products/${product.id}`} className="block h-full">
                <div className="relative h-full flex flex-col">
                    {/* Image Container with Glass Effect */}
                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-6 transition-all duration-500 group-hover:shadow-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm group-hover:border-white/40">

                        {/* Dynamic Background Glow */}
                        <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 bg-gradient-to-tr from-transparent via-transparent to-current", product.color?.replace('text-', 'text-'))}></div>

                        {/* Abstract Shape Background */}
                        <div className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full blur-[80px] opacity-20 transition-all duration-700 group-hover:opacity-50 group-hover:scale-125", product.accent)}></div>

                        {/* Product Image */}
                        <div className="absolute inset-0 flex items-center justify-center p-8 z-10">
                            <motion.img
                                whileHover={{ scale: 1.1, translateY: -10 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                src={`/${product.id}-logo.png`}
                                alt={translations.name}
                                className="w-full h-full object-contain filter drop-shadow-xl"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                }}
                            />
                        </div>

                        {/* Top Tags */}
                        <div className="absolute top-4 left-4 z-20">
                            <span className="px-3 py-1 text-[10px] font-bold tracking-widest uppercase border border-black/5 bg-white/50 backdrop-blur-md rounded-full text-black/70">
                                {translations.title}
                            </span>
                        </div>

                        {/* Quick Add Overlay Button (Bottom Right) */}
                        <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    addItem({ id: product.id, name: translations.name, price: product.price });
                                }}
                                className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-900 transition-transform active:scale-95"
                            >
                                <Plus size={24} />
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-grow flex flex-col">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-3xl font-black tracking-tight leading-none group-hover:text-gray-600 transition-colors">
                                {translations.name}
                            </h3>
                            <ArrowUpRight size={24} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                        </div>

                        <div className="flex items-end justify-between mt-auto border-t border-black/5 pt-4">
                            <div className="flex flex-col">
                                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Price</span>
                                <span className="text-xl font-bold font-mono">₪{product.price}</span>
                            </div>
                            <span className="text-xs text-gray-400 font-medium">30 Easy-Peel Strips</span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
