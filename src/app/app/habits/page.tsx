'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Target, Plus, Flame, Check, X, Trash2 } from 'lucide-react';

interface Habit { id: string; name: string; streak: number; completedDates: string[]; createdAt: number; }

const STORAGE_KEY = 'supermaxer-habits';
const today = () => new Date().toISOString().split('T')[0];

export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabit, setNewHabit] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setHabits(JSON.parse(saved));
  }, []);

  const save = useCallback((h: Habit[]) => { setHabits(h); localStorage.setItem(STORAGE_KEY, JSON.stringify(h)); }, []);

  const addHabit = () => {
    if (!newHabit.trim()) return;
    save([...habits, { id: crypto.randomUUID(), name: newHabit.trim(), streak: 0, completedDates: [], createdAt: Date.now() }]);
    setNewHabit('');
  };

  const toggleToday = (id: string) => {
    save(habits.map((h) => {
      if (h.id !== id) return h;
      const d = today();
      const done = h.completedDates.includes(d);
      const dates = done ? h.completedDates.filter((x) => x !== d) : [...h.completedDates, d];
      // Calculate streak
      let streak = 0;
      const sorted = [...dates].sort().reverse();
      const t = new Date(); t.setHours(0, 0, 0, 0);
      for (let i = 0; i < sorted.length; i++) {
        const check = new Date(t); check.setDate(check.getDate() - i);
        if (sorted.includes(check.toISOString().split('T')[0])) streak++; else break;
      }
      return { ...h, completedDates: dates, streak };
    }));
  };

  const deleteHabit = (id: string) => save(habits.filter((h) => h.id !== id));
  const completedToday = habits.filter((h) => h.completedDates.includes(today())).length;
  const totalStreak = habits.length > 0 ? Math.max(...habits.map((h) => h.streak)) : 0;

  // Last 7 days for heatmap
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100">
      <header className="border-b border-[#1e1e21]">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/app/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300"><ArrowLeft className="h-4 w-4" /> Dashboard</Link>
          <div className="flex items-center gap-2"><Target className="h-4 w-4 text-teal-500" /><span className="font-[family-name:var(--font-display)] text-sm font-bold">Habits</span></div>
          <div className="w-16" />
        </div>
      </header>
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-6 sm:px-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-4 text-center">
            <div className="font-[family-name:var(--font-mono)] text-2xl font-bold text-zinc-100">{habits.length}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">Habits</div>
          </div>
          <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-4 text-center">
            <div className="font-[family-name:var(--font-mono)] text-2xl font-bold text-teal-500">{completedToday}/{habits.length}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">Today</div>
          </div>
          <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-4 text-center">
            <div className="flex items-center justify-center gap-1"><Flame className="h-5 w-5 text-amber-500" /><span className="font-[family-name:var(--font-mono)] text-2xl font-bold text-amber-500">{totalStreak}</span></div>
            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">Best streak</div>
          </div>
        </div>

        {/* Add habit */}
        <div className="flex gap-2">
          <input value={newHabit} onChange={(e) => setNewHabit(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addHabit()} placeholder="Add a new habit..." className="flex-1 rounded-xl border border-[#1e1e21] bg-[#0a0a0b] px-4 py-3 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-teal-500/40 focus:outline-none" />
          <button onClick={addHabit} className="flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-3 text-sm font-semibold text-[#0a0a0b] hover:bg-teal-400"><Plus className="h-4 w-4" /></button>
        </div>

        {/* Habits list */}
        {habits.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#1e1e21] bg-[#111113] px-5 py-12 text-center">
            <Target className="mx-auto mb-3 h-8 w-8 text-zinc-700" />
            <p className="font-medium text-zinc-300">No habits yet</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-zinc-500">Add your first habit above and start building consistency.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {habits.map((habit) => {
              const doneToday = habit.completedDates.includes(today());
              return (
                <div key={habit.id} className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-4">
                  <div className="flex items-center gap-3">
                    <button onClick={() => toggleToday(habit.id)} className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${doneToday ? 'bg-teal-500 text-[#0a0a0b]' : 'border border-[#1e1e21] text-zinc-600 hover:border-teal-500/30'}`}>
                      {doneToday ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className={`text-sm font-medium ${doneToday ? 'text-teal-400 line-through' : 'text-zinc-200'}`}>{habit.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        {habit.streak > 0 && <span className="flex items-center gap-1 text-xs text-amber-500"><Flame className="h-3 w-3" />{habit.streak} day streak</span>}
                      </div>
                    </div>
                    <button onClick={() => deleteHabit(habit.id)} className="rounded-lg p-1.5 text-zinc-600 hover:text-red-400 hover:bg-red-500/10"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  {/* Mini heatmap */}
                  <div className="mt-3 flex gap-1">
                    {last7.map((d) => (
                      <div key={d} className={`h-5 flex-1 rounded-sm ${habit.completedDates.includes(d) ? 'bg-teal-500' : 'bg-[#1e1e21]'}`} title={d} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
