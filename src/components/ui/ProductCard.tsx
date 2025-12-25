import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus, Info, RotateCw } from 'lucide-react';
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
        features?: string[];
    };
    index?: number;
}

export function ProductCard({ product, translations, index = 0 }: ProductCardProps) {
    const { addItem } = useCart();
    const [isFlipped, setIsFlipped] = useState(false);

    const handleFlip = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsFlipped(!isFlipped);
    };

    return (
        <div
            className={cn(
                "group relative h-[450px] w-full [perspective:1000px]",
                index % 2 === 0 ? "animate-in fade-in slide-in-from-bottom-4 duration-500" : ""
            )}
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className={cn(
                "relative h-full w-full transition-all duration-700 [transform-style:preserve-3d]",
                isFlipped && "[transform:rotateY(180deg)]"
            )}>
                {/* Front Side */}
                <div className="absolute inset-0 [backface-visibility:hidden]">
                    <div className="relative h-full flex flex-col">
                        <Link to={`/products/${product.id}`} className="block h-full flex flex-col">
                            {/* Image Container */}
                            <div className="relative aspect-4/5 overflow-hidden rounded-3xl mb-6 transition-all duration-500 group-hover:shadow-xl border border-black/5 bg-gray-50 group-hover:bg-white group-hover:border-black/10">

                                {/* Dynamic Background Glow */}
                                <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-linear-to-tr from-transparent to-current", product.color)}></div>

                                {/* Abstract Shape Background */}
                                <div className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full blur-[60px] opacity-10 transition-all duration-700 group-hover:opacity-30", product.accent)}></div>

                                {/* Product Image */}
                                <div className="absolute inset-0 flex items-center justify-center p-8 z-10 transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-2">
                                    <img
                                        src={`/${product.id}-logo.png`}
                                        alt={translations.name}
                                        className="w-full h-full object-contain filter drop-shadow-lg"
                                        loading="lazy"
                                        onError={(e) => {
                                            e.currentTarget.style.display = 'none';
                                        }}
                                    />
                                </div>

                                {/* Top Tags */}
                                <div className="absolute top-4 left-4 z-20">
                                    <span className="px-3 py-1 text-[10px] font-bold tracking-widest uppercase border border-black/5 bg-white/80 rounded-full text-black/70">
                                        {translations.title}
                                    </span>
                                </div>

                                {/* Flip Info Button */}
                                <button
                                    onClick={handleFlip}
                                    className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-white/50 backdrop-blur-sm border border-black/5 flex items-center justify-center text-black/40 hover:text-black hover:bg-white transition-all shadow-sm"
                                    title="View Ingredients"
                                >
                                    <Info size={16} />
                                </button>

                                {/* Quick Add Overlay Button (Bottom Right) */}
                                <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            addItem({
                                                id: product.id,
                                                name: translations.name,
                                                price: product.price,
                                                image: `/${product.id}-logo.png`,
                                                color: product.accent
                                            });
                                        }}
                                        className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-900 transition-transform active:scale-95"
                                    >
                                        <Plus size={24} />
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="grow flex flex-col px-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-3xl font-black tracking-tight leading-none group-hover:text-black transition-colors">
                                        {translations.name}
                                    </h3>
                                    <ArrowUpRight size={24} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                                </div>

                                <div className="flex items-end justify-between mt-auto border-t border-black/5 pt-4">
                                    <div className="flex flex-col">
                                        <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Price</span>
                                        <span className="text-xl font-bold font-mono">₪{product.price}</span>
                                    </div>
                                    <span className="text-xs text-gray-500 font-medium">30 Easy-Peel Strips</span>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Back Side (Ingredients) */}
                <div className="absolute inset-0 h-full w-full rounded-3xl bg-white border border-black/5 p-8 [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-xl overflow-hidden">
                    <div className="h-full flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <h4 className="text-xl font-black tracking-tight uppercase">{translations.name}</h4>
                            <button onClick={handleFlip} className="text-gray-400 hover:text-black transition-colors">
                                <RotateCw size={18} />
                            </button>
                        </div>

                        <div className="space-y-4 grow overflow-y-auto pr-2 custom-scrollbar">
                            <p className="text-sm text-gray-600 leading-relaxed italic border-l-2 border-black/10 pl-4 py-1">
                                {translations.subtitle}
                            </p>

                            <div className="space-y-3">
                                <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400">Key Ingredients</span>
                                <div className="flex flex-wrap gap-2">
                                    {translations.features?.map((f, i) => (
                                        <div key={i} className="px-3 py-1.5 rounded-xl bg-gray-50 border border-black/5 text-[11px] font-medium text-gray-700">
                                            {f}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-black/5">
                                <Link
                                    to={`/products/${product.id}`}
                                    className="w-full py-3 rounded-2xl bg-black text-white text-[10px] font-bold tracking-widest uppercase flex items-center justify-center hover:bg-gray-800 transition-colors"
                                >
                                    Full Product Details <ArrowUpRight size={14} className="ml-2" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
