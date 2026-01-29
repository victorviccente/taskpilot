'use client';

import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Task, FilterStatus } from '@/types/task';
import { TaskCard } from './TaskCard';

interface TaskListProps {
    tasks: Task[];
    filter: FilterStatus;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TaskList = ({ tasks, filter, onToggle, onDelete }: TaskListProps) => {
    const filteredTasks = tasks.filter((task) => {
        if (filter === 'all') return true;
        return task.status === filter;
    });

    if (filteredTasks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 border border-dashed border-[var(--border)]">
                <p className="text-[var(--muted)] font-medium">NÃO HÁ TAREFAS POR AQUI</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            <AnimatePresence mode="popLayout">
                {filteredTasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};
