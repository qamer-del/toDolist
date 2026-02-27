'use client';

import { useState, useRef, useEffect } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { Task } from '@/types/todo';

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onEdit: (id: string, text: string) => void;
    onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const handleSave = () => {
        const trimmed = editText.trim();
        if (trimmed && trimmed !== task.text) {
            onEdit(task.id, trimmed);
        } else {
            setEditText(task.text);
        }
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditText(task.text);
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSave();
        if (e.key === 'Escape') handleCancel();
    };

    return (
        <div
            className={cn(
                'group flex items-center gap-3 rounded-xl border border-border/40 bg-card/50 px-4 py-3 backdrop-blur-sm transition-all duration-300',
                'hover:border-border/60 hover:bg-card/80 hover:shadow-sm',
                task.completed && 'opacity-60'
            )}
        >
            {/* Checkbox */}
            <Checkbox
                checked={task.completed}
                onCheckedChange={() => onToggle(task.id)}
                className="h-5 w-5 rounded-md border-2 transition-all duration-200 data-[state=checked]:bg-primary data-[state=checked]:border-primary cursor-pointer"
            />

            {/* Task text or edit input */}
            {isEditing ? (
                <div className="flex flex-1 items-center gap-2">
                    <Input
                        ref={inputRef}
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="h-8 flex-1 rounded-lg text-sm"
                    />
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-emerald-500 hover:text-emerald-600 hover:bg-emerald-500/10 cursor-pointer"
                        onClick={handleSave}
                    >
                        <Check className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer"
                        onClick={handleCancel}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            ) : (
                <>
                    <span
                        className={cn(
                            'flex-1 text-sm transition-all duration-200 select-none',
                            task.completed &&
                            'line-through text-muted-foreground decoration-primary/40'
                        )}
                        onDoubleClick={() => {
                            if (!task.completed) setIsEditing(true);
                        }}
                    >
                        {task.text}
                    </span>

                    {/* Action buttons — visible on hover */}
                    <div className="flex items-center gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        {!task.completed && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-muted-foreground hover:text-primary hover:bg-primary/10 cursor-pointer"
                                onClick={() => setIsEditing(true)}
                            >
                                <Pencil className="h-3.5 w-3.5" />
                            </Button>
                        )}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                            onClick={() => onDelete(task.id)}
                        >
                            <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                    </div>
                </>
            )}
        </div>
    );
}
