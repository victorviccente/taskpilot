'use client';

import React, { useState } from 'react';
import { TaskForm } from '@/components/TaskForm';
import { TaskList } from '@/components/TaskList';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Task, FilterStatus } from '@/types/task';
import { Button } from '@/components/ui/Button';
import { LayoutDashboard, CheckCircle2, Circle, ListTodo, Calendar as CalendarIcon, PieChart } from 'lucide-react';

export default function Home() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [filter, setFilter] = useState<FilterStatus>('all');

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'status'>) => {
    const newTask: Task = {
      ...taskData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
      status: 'todo',
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, status: t.status === 'todo' ? 'done' : 'todo' } : t
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const counts = {
    all: tasks.length,
    todo: tasks.filter((t) => t.status === 'todo').length,
    done: tasks.filter((t) => t.status === 'done').length,
  };

  const completionRate = tasks.length > 0 ? Math.round((counts.done / tasks.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[var(--background)] flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-[var(--border)] flex-col p-6 gap-8">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <LayoutDashboard size={18} />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">TaskPilot</span>
        </div>

        <nav className="flex flex-col gap-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">Visão Geral</p>
          <button
            onClick={() => setFilter('all')}
            className={`flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${filter === 'all' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <div className="flex items-center gap-3">
              <ListTodo size={18} />
              <span className="font-medium">Todas</span>
            </div>
            <span className="text-xs font-bold opacity-60">{counts.all}</span>
          </button>
          <button
            onClick={() => setFilter('todo')}
            className={`flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${filter === 'todo' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <div className="flex items-center gap-3">
              <Circle size={18} />
              <span className="font-medium">Pendentes</span>
            </div>
            <span className="text-xs font-bold opacity-60">{counts.todo}</span>
          </button>
          <button
            onClick={() => setFilter('done')}
            className={`flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${filter === 'done' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} />
              <span className="font-medium">Concluídas</span>
            </div>
            <span className="text-xs font-bold opacity-60">{counts.done}</span>
          </button>
        </nav>

        <div className="mt-auto p-4 bg-slate-50 rounded-xl border border-slate-100">
          <div className="flex items-center gap-2 mb-3">
            <PieChart size={16} className="text-blue-600" />
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Produtividade</span>
          </div>
          <div className="relative h-2 bg-slate-200 rounded-full overflow-hidden mb-2">
            <div
              className="absolute inset-y-0 left-0 bg-blue-600 rounded-full transition-all duration-700"
              style={{ width: `${completionRate}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500 font-medium">{completionRate}% das tarefas finalizadas</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-[var(--border)] px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <span className="text-slate-400 font-medium">Dashboard</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-800 font-semibold">Minhas Tarefas</span>
          </div>
          <div className="flex items-center gap-3 text-slate-500">
            <CalendarIcon size={16} />
            <span className="text-sm font-medium">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Gerenciador de Projetos</h1>
              <p className="text-slate-500 font-medium">Gerencie suas entregas e acompanhe seu progresso diário.</p>
            </div>

            <section className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
              <div className="mb-6">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-4">Novo Item</h3>
                <TaskForm onAdd={addTask} />
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Atividades Recentes</h3>
                  <div className="flex bg-slate-100 p-1 rounded-lg">
                    {(['all', 'todo', 'done'] as FilterStatus[]).map((f) => (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${filter === f ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {f.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                <TaskList
                  tasks={tasks}
                  filter={filter}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="h-10 bg-white border-t border-[var(--border)] px-8 flex items-center justify-between shrink-0">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">TaskPilot v2.0 Enterprise</span>
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sistemas Operacionais</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
