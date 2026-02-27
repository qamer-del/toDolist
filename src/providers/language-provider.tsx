'use client';

import {
    createContext,
    useContext,
    useEffect,
    useState,
    useCallback,
} from 'react';
import { dictionaries, Dictionary, Language } from '@/lib/dictionaries';

type LanguageContextType = {
    language: Language;
    setLanguage: (lang: Language) => void;
    dir: 'rtl' | 'ltr';
    t: Dictionary;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<Language>('ar');

    // Initialize from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('language') as Language;
        if (saved && ['ar', 'en', 'fr'].includes(saved)) {
            setLanguageState(saved);
        }
    }, []);

    const setLanguage = useCallback((lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('language', lang);
    }, []);

    const dir = language === 'ar' ? 'rtl' : 'ltr';
    const t = dictionaries[language];

    // Update document attributes
    useEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir = dir;
    }, [language, dir]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, dir, t }}>
            <div dir={dir} className={language === 'ar' ? 'font-arabic' : 'font-sans'}>
                {children}
            </div>
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
