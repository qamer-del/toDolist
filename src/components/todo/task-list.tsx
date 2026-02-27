'use client';

import { ClipboardList } from 'lucide-react';
import { useLanguage } from '@/providers/language-provider';
import { TaskItem } from './task-item';
import { Task } from '@/types/todo';

interface TaskListProps {
    tasks: Task[];
    onToggle: (id: string) => void;
    onEdit: (id: string, text: string) => void;
    onDelete: (id: string) => void;
}

export function TaskList({ tasks, onToggle, onEdit, onDelete }: TaskListProps) {
    const { t } = useLanguage();

    if (tasks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground animate-appear-zoom">
                <div className="mb-4 rounded-full bg-muted/50 p-6 backdrop-blur-sm">
                    <ClipboardList className="h-12 w-12 opacity-40 text-primary" />
                </div>
                <p className="text-xl font-semibold opacity-80 mb-2 text-foreground">
                    {t.empty.title}
                </p>
                <p className="text-sm opacity-60 text-center max-w-xs">
                    {t.empty.subtitle}
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            {tasks.map((task, index) => (
                <div
                    key={task.id}
                    className="animate-appear-up"
                    style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
                >
                    <TaskItem
                        task={task}
                        onToggle={onToggle}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                </div>
            ))}
        </div>
    );
}
