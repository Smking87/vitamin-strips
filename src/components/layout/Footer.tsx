import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-surface border-t border-white/5 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <img src="/mrd-dna-logo.png" alt="MRD Wellness" className="w-14 h-14 rounded-xl object-contain" />
                            <span className="text-xl font-bold tracking-tight text-white">MRD Innovations</span>
                        </div>
                        <p className="text-gray-300 text-base leading-relaxed mb-6">
                            חוויית בריאות באמצעות רצועות תת-לשוניות.
                            תזונה מדעית מהירת פעולה שנמסה מתחת ללשון לספיגה מעולה.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white/70 hover:text-white">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white/70 hover:text-white">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white/70 hover:text-white">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-white text-lg mb-6">מוצרים</h4>
                        <ul className="space-y-3">
                            <li><Link to="/products/vitx" className="text-gray-300 hover:text-primary transition-colors text-base">VitX - מולטי ויטמין</Link></li>
                            <li><Link to="/products/enerx" className="text-gray-300 hover:text-enerx transition-colors text-base">EnerX - אנרגיה</Link></li>
                            <li><Link to="/products/focusx" className="text-gray-300 hover:text-focusx transition-colors text-base">FocusX - ריכוז</Link></li>
                            <li><Link to="/products/calmx" className="text-gray-300 hover:text-purple-400 transition-colors text-base">CalmX - רוגע</Link></li>
                            <li><Link to="/products/longivitix" className="text-gray-300 hover:text-emerald-400 transition-colors text-base font-semibold">LongivitiX - חיים ארוכים</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">חברה</h4>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">הסיפור שלנו</Link></li>
                            <li><Link to="/science" className="text-gray-400 hover:text-white transition-colors text-sm">המדע</Link></li>
                            <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">בלוג</Link></li>
                            <li><Link to="/faq" className="text-gray-400 hover:text-white transition-colors text-sm">שאלות נפוצות</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">צור קשר</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">ניוזלטר</h4>
                        <p className="text-gray-400 text-sm mb-4">הירשמו לקבלת עדכונים ומבצעים בלעדיים.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="האימייל שלך"
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-primary flex-1"
                            />
                            <button className="bg-primary hover:bg-primary/80 text-white rounded-lg px-4 py-2 transition-colors">
                                Grow
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-right">
                    <p className="text-gray-500 text-sm">© 2025 MRD Innovations. כל הזכויות שמורות.</p>
                    <div className="flex gap-6">
                        <Link to="/terms" className="text-gray-500 hover:text-white transition-colors text-xs">מדיניות פרטיות</Link>
                        <Link to="/terms" className="text-gray-500 hover:text-white transition-colors text-xs">תנאי שימוש</Link>
                        <Link to="/faq" className="text-gray-500 hover:text-white transition-colors text-xs">שאלות נפוצות</Link>
                        <p className="text-gray-600 text-xs text-left" dir="ltr">Made with Love</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
