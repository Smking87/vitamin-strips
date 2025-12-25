import { motion } from 'framer-motion';
import { Check, X, Minus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

type ComparisonValue = 'yes' | 'no' | 'partial' | string;

interface ComparisonRow {
    feature: { he: string; en: string };
    strips: ComparisonValue;
    pills: ComparisonValue;
    gummies: ComparisonValue;
}

const comparisonData: ComparisonRow[] = [
    {
        feature: { he: 'קצב ספיגה', en: 'Absorption Rate' },
        strips: '95%',
        pills: '20-30%',
        gummies: '25-35%',
    },
    {
        feature: { he: 'זמן עד לפעולה', en: 'Time to Effect' },
        strips: '30-60 שניות',
        pills: '30-60 דקות',
        gummies: '20-45 דקות',
    },
    {
        feature: { he: 'ללא סוכר', en: 'Sugar Free' },
        strips: 'yes',
        pills: 'yes',
        gummies: 'no',
    },
    {
        feature: { he: 'ללא חומרי מילוי', en: 'No Fillers' },
        strips: 'yes',
        pills: 'no',
        gummies: 'no',
    },
    {
        feature: { he: 'קל לבליעה', en: 'Easy to Take' },
        strips: 'yes',
        pills: 'partial',
        gummies: 'yes',
    },
    {
        feature: { he: 'נוח לנשיאה', en: 'Portable' },
        strips: 'yes',
        pills: 'partial',
        gummies: 'no',
    },
    {
        feature: { he: 'מינון מדויק', en: 'Precise Dosing' },
        strips: 'yes',
        pills: 'yes',
        gummies: 'no',
    },
];

function ValueCell({ value }: { value: ComparisonValue }) {
    if (value === 'yes') {
        return <Check className="w-5 h-5 text-green-600 mx-auto" />;
    }
    if (value === 'no') {
        return <X className="w-5 h-5 text-red-500 mx-auto" />;
    }
    if (value === 'partial') {
        return <Minus className="w-5 h-5 text-amber-500 mx-auto" />;
    }
    return <span className="text-sm font-medium">{value}</span>;
}

export function ComparisonTable() {
    const { language } = useLanguage();

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-sm font-bold tracking-widest text-gray-600 uppercase block mb-2">
                        {language === 'he' ? 'השוואה' : 'Comparison'}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                        {language === 'he' ? 'למה סטריפים?' : 'Why Strips?'}
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        {language === 'he'
                            ? 'ראו כיצד הסטריפים שלנו עולים על כדורים וסוכריות גומי בכל פרמטר חשוב'
                            : 'See how our strips outperform pills and gummies in every key parameter'
                        }
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="max-w-4xl mx-auto overflow-x-auto"
                >
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="border-b-2 border-gray-200">
                                <th className="py-4 px-4 text-right font-semibold text-gray-700">
                                    {language === 'he' ? 'תכונה' : 'Feature'}
                                </th>
                                <th className="py-4 px-4 text-center">
                                    <div className="bg-black text-white rounded-full py-2 px-4 font-bold text-sm inline-block">
                                        {language === 'he' ? 'סטריפים' : 'Strips'}
                                    </div>
                                </th>
                                <th className="py-4 px-4 text-center font-semibold text-gray-500">
                                    {language === 'he' ? 'כדורים' : 'Pills'}
                                </th>
                                <th className="py-4 px-4 text-center font-semibold text-gray-500">
                                    {language === 'he' ? 'גומיז' : 'Gummies'}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparisonData.map((row, index) => (
                                <tr
                                    key={index}
                                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                                >
                                    <td className="py-4 px-4 font-medium text-gray-800">
                                        {language === 'he' ? row.feature.he : row.feature.en}
                                    </td>
                                    <td className="py-4 px-4 text-center bg-green-50/50">
                                        <ValueCell value={row.strips} />
                                    </td>
                                    <td className="py-4 px-4 text-center text-gray-600">
                                        <ValueCell value={row.pills} />
                                    </td>
                                    <td className="py-4 px-4 text-center text-gray-600">
                                        <ValueCell value={row.gummies} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            </div>
        </section>
    );
}
