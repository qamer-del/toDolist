'use client';

import { useLanguage } from '@/providers/language-provider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';
import { Language } from '@/lib/dictionaries';

export function LanguageSwitcher() {
    const { language, setLanguage, t } = useLanguage();

    const languages: { code: Language; label: string }[] = [
        { code: 'ar', label: 'العربية' },
        { code: 'en', label: 'English' },
        { code: 'fr', label: 'Français' },
    ];

    return (
        <div className="flex items-center gap-1 rounded-full border border-border/40 bg-background/50 p-1 backdrop-blur-md">
            <div className="flex px-2 text-muted-foreground">
                <Globe className="h-4 w-4" />
            </div>
            {languages.map(({ code, label }) => (
                <Button
                    key={code}
                    variant="ghost"
                    size="sm"
                    onClick={() => setLanguage(code)}
                    className={cn(
                        'h-7 rounded-full px-3 text-[10px] font-medium transition-all duration-300 hover:bg-primary/20 cursor-pointer',
                        language === code
                            ? 'bg-primary text-primary-foreground shadow-sm hover:bg-primary'
                            : 'text-muted-foreground hover:text-foreground'
                    )}
                >
                    {label}
                </Button>
            ))}
        </div>
    );
}
