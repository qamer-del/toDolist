'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useLanguage } from '@/providers/language-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface TaskFormProps {
    onAdd: (text: string) => void;
}

export function TaskForm({ onAdd }: TaskFormProps) {
    const [text, setText] = useState('');
    const { t, dir } = useLanguage();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;
        onAdd(text);
        setText('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-3">
            <Input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t.form.placeholder}
                className="h-14 flex-1 rounded-2xl border-border/40 bg-background/40 px-5 text-lg backdrop-blur-md transition-all duration-300 placeholder:text-muted-foreground/50 focus-visible:border-primary/50 focus-visible:ring-4 focus-visible:ring-primary/10 shadow-sm hover:bg-background/60"
            />
            <Button
                type="submit"
                size="lg"
                disabled={!text.trim()}
                className="h-14 rounded-2xl px-8 font-semibold shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:scale-105 active:scale-95 disabled:opacity-40"
            >
                <Plus className={dir === 'rtl' ? 'ml-2 h-5 w-5' : 'mr-2 h-5 w-5'} />
                {t.form.add}
            </Button>
        </form>
    );
}
