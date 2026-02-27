'use client';

import { useTodos } from '@/hooks/use-todos';
import { useLanguage } from '@/providers/language-provider';
import { TaskForm } from '@/components/todo/task-form';
import { TaskList } from '@/components/todo/task-list';
import { FilterBar } from '@/components/todo/filter-bar';
import { ThemeToggle } from '@/components/todo/theme-toggle';
import { LanguageSwitcher } from '@/components/todo/language-switcher';
import { CheckCircle2 } from 'lucide-react';

export default function Home() {
  const {
    tasks,
    filter,
    setFilter,
    addTask,
    editTask,
    deleteTask,
    toggleTask,
    clearCompleted,
    stats,
    isHydrated,
  } = useTodos();

  const { t } = useLanguage();

  return (
    <main className="relative min-h-screen bg-background transition-colors duration-300 overflow-hidden font-sans">
      {/* Decorative background gradients */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/5 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-primary/5 blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative mx-auto max-w-2xl px-4 py-8 sm:py-16">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/20 transition-transform hover:scale-105">
              <CheckCircle2 className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                {t.app.title}
              </h1>
              <p className="text-sm text-muted-foreground font-medium">
                {t.app.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>

        {/* Main card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8">
          {/* Add task form */}
          <div className="mb-8">
            <TaskForm onAdd={addTask} />
          </div>

          {/* Filter bar */}
          {stats.total > 0 && (
            <div className="mb-6">
              <FilterBar
                currentFilter={filter}
                onFilterChange={setFilter}
                stats={stats}
                onClearCompleted={clearCompleted}
              />
            </div>
          )}

          {/* Divider */}
          {stats.total > 0 && (
            <div className="mb-6 border-t border-border/30" />
          )}

          {/* Task list */}
          {!isHydrated ? (
            <div className="flex items-center justify-center py-16">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              onToggle={toggleTask}
              onEdit={editTask}
              onDelete={deleteTask}
            />
          )}
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-xs font-medium text-muted-foreground/60">
          <p>{t.footer.hint} · Built with Next.js & shadcn/ui</p>
        </footer>
      </div>
    </main>
  );
}
