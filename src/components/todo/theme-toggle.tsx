'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useLanguage } from '@/providers/language-provider';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const { t } = useLanguage();
    const [mounted, setMounted] = useState(false);

    // Avoid hydration mismatch — render nothing until client-side
    useEffect(() => setMounted(true), []);

    if (!mounted) {
        return (
            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full" disabled>
                <span className="h-5 w-5" />
            </Button>
        );
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-full cursor-pointer transition-transform duration-300 hover:rotate-45 hover:bg-background/80"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={t.theme.toggle}
            title={t.theme.toggle}
        >
            {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)] transition-all duration-300" />
            ) : (
                <Moon className="h-5 w-5 text-slate-700 dark:text-slate-200 transition-all duration-300" />
            )}
        </Button>
    );
}
