'use client';

import { useLanguage } from '@/providers/language-provider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FilterType } from '@/types/todo';

interface FilterBarProps {
    currentFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
    stats: {
        total: number;
        active: number;
        completed: number;
    };
    onClearCompleted: () => void;
}

export function FilterBar({
    currentFilter,
    onFilterChange,
    stats,
    onClearCompleted,
}: FilterBarProps) {
    const { t, dir } = useLanguage();

    const filters: { value: FilterType; label: string }[] = [
        { value: 'all', label: t.filter.all },
        { value: 'active', label: t.filter.active },
        { value: 'completed', label: t.filter.completed },
    ];

    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Filter buttons */}
            <div className="flex items-center gap-1 rounded-xl bg-muted/40 p-1.5 backdrop-blur-sm">
                {filters.map(({ value, label }) => {
                    const count =
                        value === 'all'
                            ? stats.total
                            : value === 'active'
                                ? stats.active
                                : stats.completed;

                    return (
                        <Button
                            key={value}
                            variant="ghost"
                            size="sm"
                            onClick={() => onFilterChange(value)}
                            className={cn(
                                'h-9 rounded-lg px-4 text-xs font-semibold transition-all duration-300 cursor-pointer',
                                currentFilter === value
                                    ? 'bg-background text-foreground shadow-sm scale-105'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                            )}
                        >
                            {label}
                            <span
                                className={cn(
                                    'rounded-full px-1.5 py-0.5 text-[10px] font-bold opacity-80',
                                    dir === 'rtl' ? 'mr-2' : 'ml-2',
                                    currentFilter === value
                                        ? 'bg-primary/10 text-primary'
                                        : 'bg-muted text-muted-foreground'
                                )}
                            >
                                {count}
                            </span>
                        </Button>
                    );
                })}
            </div>

            {/* Stats & Clear */}
            <div className="flex items-center gap-4 text-sm font-medium">
                <span className="text-muted-foreground">
                    {stats.active} {t.stats.itemsLeft}
                </span>
                {stats.completed > 0 && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onClearCompleted}
                        className="h-8 px-3 text-xs text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 transition-colors duration-300 rounded-lg cursor-pointer"
                    >
                        {t.stats.clear}
                    </Button>
                )}
            </div>
        </div>
    );
}
