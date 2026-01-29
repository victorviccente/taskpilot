'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Trash2, Calendar, GripVertical } from 'lucide-react';
import { Task } from '@/types/task';
import { Button } from './ui/Button';

interface TaskCardProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TaskCard = ({ task, onToggle, onDelete }: TaskCardProps) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="card-task flex items-center justify-between group bg-white"
        >
            <div className="flex items-center gap-4 flex-1">
                <div className="text-slate-300 group-hover:text-slate-400 transition-colors cursor-grab active:cursor-grabbing">
                    <GripVertical size={20} />
                </div>

                <button
                    onClick={() => onToggle(task.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${task.status === 'done'
                            ? 'bg-green-500 border-green-500 shadow-sm shadow-green-200'
                            : 'border-slate-200 hover:border-blue-400 bg-white'
                        }`}
                >
                    {task.status === 'done' && <Check size={14} className="text-white stroke-[3px]" />}
                </button>

                <div className="flex flex-col min-w-0 pr-4">
                    <span
                        className={`text-[15px] font-semibold truncate transition-all ${task.status === 'done' ? 'line-through text-slate-400' : 'text-slate-700'
                            }`}
                    >
                        {task.title}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                        <Calendar size={12} />
                        <span>Criado em {new Date(task.createdAt).toLocaleDateString('pt-BR')}</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <div className={`badge ${task.status === 'done' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                    {task.status === 'done' ? 'Concluído' : 'Ativo'}
                </div>

                <Button
                    variant="ghost"
                    onClick={() => onDelete(task.id)}
                    className="p-2 hover:bg-red-50 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                >
                    <Trash2 size={18} />
                </Button>
            </div>
        </motion.div>
    );
};
