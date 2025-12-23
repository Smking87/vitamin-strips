import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../../context/LanguageContext';

interface SEOHeadProps {
    title: string;
    description: string;
    image?: string;
    type?: 'website' | 'product' | 'article';
}

export function SEOHead({ title, description, image = '/og-image.jpg', type = 'website' }: SEOHeadProps) {
    const { language } = useLanguage();
    const siteName = 'Vitamin Strips';
    const fullTitle = `${title} | ${siteName}`;

    return (
        <Helmet>
            {/* Standard Types */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <html lang={language} dir={language === 'he' ? 'rtl' : 'ltr'} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:site_name" content={siteName} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Helmet>
    );
}
