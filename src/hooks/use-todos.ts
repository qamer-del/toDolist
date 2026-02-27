'use client';

import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from './use-local-storage';
import { Task, FilterType } from '@/types/todo';

export function useTodos() {
    const [tasks, setTasks, isHydrated] = useLocalStorage<Task[]>(
        'todo-tasks',
        []
    );
    const [filter, setFilter] = useState<FilterType>('all');

    const addTask = useCallback(
        (text: string) => {
            const trimmed = text.trim();
            if (!trimmed) return;

            const newTask: Task = {
                id: crypto.randomUUID(),
                text: trimmed,
                completed: false,
                createdAt: Date.now(),
            };
            setTasks((prev) => [newTask, ...prev]);
        },
        [setTasks]
    );

    const editTask = useCallback(
        (id: string, newText: string) => {
            const trimmed = newText.trim();
            if (!trimmed) return;

            setTasks((prev) =>
                prev.map((task) => (task.id === id ? { ...task, text: trimmed } : task))
            );
        },
        [setTasks]
    );

    const deleteTask = useCallback(
        (id: string) => {
            setTasks((prev) => prev.filter((task) => task.id !== id));
        },
        [setTasks]
    );

    const toggleTask = useCallback(
        (id: string) => {
            setTasks((prev) =>
                prev.map((task) =>
                    task.id === id ? { ...task, completed: !task.completed } : task
                )
            );
        },
        [setTasks]
    );

    const clearCompleted = useCallback(() => {
        setTasks((prev) => prev.filter((task) => !task.completed));
    }, [setTasks]);

    const filteredTasks = useMemo(() => {
        switch (filter) {
            case 'active':
                return tasks.filter((t) => !t.completed);
            case 'completed':
                return tasks.filter((t) => t.completed);
            default:
                return tasks;
        }
    }, [tasks, filter]);

    const stats = useMemo(
        () => ({
            total: tasks.length,
            active: tasks.filter((t) => !t.completed).length,
            completed: tasks.filter((t) => t.completed).length,
        }),
        [tasks]
    );

    return {
        tasks: filteredTasks,
        allTasks: tasks,
        filter,
        setFilter,
        addTask,
        editTask,
        deleteTask,
        toggleTask,
        clearCompleted,
        stats,
        isHydrated,
    };
}
