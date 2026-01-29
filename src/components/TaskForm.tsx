'use client';

import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Plus } from 'lucide-react';
import { Task } from '@/types/task';

interface TaskFormProps {
    onAdd: (task: Omit<Task, 'id' | 'createdAt' | 'status'>) => void;
}

export const TaskForm = ({ onAdd }: TaskFormProps) => {
    const [title, setTitle] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd({ title });
        setTitle('');
    };

    return (
        <form onSubmit={handleSubmit} className="w-full">
            <div className="flex gap-2">
                <Input
                    placeholder="Ex: Finalizar relatório trimestral..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="flex-1"
                />
                <Button type="submit" className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
                    <Plus size={18} />
                    <span className="hidden sm:inline">Criar Tarefa</span>
                </Button>
            </div>
        </form>
    );
};
