import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

type Theme = 'default' | 'vitx' | 'enerx' | 'focusx' | 'calmx';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>('default');

    useEffect(() => {
        const root = document.documentElement;

        // Define theme maps
        const themes = {
            default: {
                accent: '#000000',
                glow: 'rgba(0, 0, 0, 0.05)',
                bg: 'linear-gradient(180deg, #ffffff 0%, #f8f8f8 100%)'
            },
            vitx: { // Orange / Vitamin C
                accent: '#F97316',
                glow: 'rgba(249, 115, 22, 0.15)',
                bg: 'linear-gradient(180deg, #fff7ed 0%, #ffffff 100%)'
            },
            enerx: { // Lime / Energy
                accent: '#84CC16',
                glow: 'rgba(132, 204, 22, 0.15)',
                bg: 'linear-gradient(180deg, #f7fee7 0%, #ffffff 100%)'
            },
            focusx: { // Cyan / Focus
                accent: '#06B6D4',
                glow: 'rgba(6, 182, 212, 0.15)',
                bg: 'linear-gradient(180deg, #ecfeff 0%, #ffffff 100%)'
            },
            calmx: { // Purple / Sleep
                accent: '#8B5CF6',
                glow: 'rgba(139, 92, 246, 0.15)',
                bg: 'linear-gradient(180deg, #f5f3ff 0%, #1a1a2e 100%)' // Darker bottom for sleep
            }
        };

        const currentTheme = themes[theme] || themes.default;

        // Apply CSS Variables directly for performance
        root.style.setProperty('--theme-accent', currentTheme.accent);
        root.style.setProperty('--theme-glow', currentTheme.glow);
        root.style.setProperty('--theme-bg-gradient', currentTheme.bg);

    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
