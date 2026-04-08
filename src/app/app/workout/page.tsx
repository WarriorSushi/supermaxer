'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Dumbbell, Plus, Trash2, TrendingUp } from 'lucide-react';

interface WorkoutSet { reps: number; weight: number; }
interface Exercise { id: string; name: string; sets: WorkoutSet[]; }
interface Workout { id: string; date: string; exercises: Exercise[]; }

const STORAGE_KEY = 'supermaxer-workouts';

export default function WorkoutPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [currentExercises, setCurrentExercises] = useState<Exercise[]>([]);
  const [exerciseName, setExerciseName] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setWorkouts(JSON.parse(saved));
  }, []);

  const saveWorkouts = useCallback((w: Workout[]) => { setWorkouts(w); localStorage.setItem(STORAGE_KEY, JSON.stringify(w)); }, []);

  const addExercise = () => {
    if (!exerciseName.trim()) return;
    setCurrentExercises([...currentExercises, { id: crypto.randomUUID(), name: exerciseName.trim(), sets: [{ reps: 0, weight: 0 }] }]);
    setExerciseName('');
  };

  const addSet = (exId: string) => {
    setCurrentExercises(currentExercises.map((e) => e.id === exId ? { ...e, sets: [...e.sets, { reps: 0, weight: 0 }] } : e));
  };

  const updateSet = (exId: string, setIdx: number, field: 'reps' | 'weight', value: number) => {
    setCurrentExercises(currentExercises.map((e) => e.id === exId ? { ...e, sets: e.sets.map((s, i) => i === setIdx ? { ...s, [field]: value } : s) } : e));
  };

  const removeExercise = (exId: string) => setCurrentExercises(currentExercises.filter((e) => e.id !== exId));

  const saveWorkout = () => {
    if (currentExercises.length === 0) return;
    const workout: Workout = { id: crypto.randomUUID(), date: new Date().toISOString().split('T')[0], exercises: currentExercises };
    saveWorkouts([workout, ...workouts]);
    setCurrentExercises([]);
  };

  const totalVolume = currentExercises.reduce((acc, e) => acc + e.sets.reduce((a, s) => a + s.reps * s.weight, 0), 0);

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100">
      <header className="border-b border-[#1e1e21]">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/app/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300"><ArrowLeft className="h-4 w-4" /> Dashboard</Link>
          <div className="flex items-center gap-2"><Dumbbell className="h-4 w-4 text-sky-500" /><span className="font-[family-name:var(--font-display)] text-sm font-bold">Workout Log</span></div>
          <div className="w-16" />
        </div>
      </header>
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-6 sm:px-6">
        {/* Current workout */}
        <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold">Current Workout</h2>
            {totalVolume > 0 && <span className="flex items-center gap-1 text-sm text-sky-500"><TrendingUp className="h-4 w-4" />{totalVolume.toLocaleString()} kg vol</span>}
          </div>
          <div className="flex gap-2 mb-4">
            <input value={exerciseName} onChange={(e) => setExerciseName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addExercise()} placeholder="Exercise name..." className="flex-1 rounded-xl border border-[#1e1e21] bg-[#0a0a0b] px-4 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-teal-500/40 focus:outline-none" />
            <button onClick={addExercise} className="rounded-xl bg-teal-500 px-3 py-2.5 text-sm font-semibold text-[#0a0a0b] hover:bg-teal-400"><Plus className="h-4 w-4" /></button>
          </div>

          {currentExercises.length === 0 ? (
            <p className="py-6 text-center text-sm text-zinc-600">Add an exercise to start logging your workout.</p>
          ) : (
            <div className="space-y-4">
              {currentExercises.map((ex) => (
                <div key={ex.id} className="rounded-2xl border border-[#1e1e21] bg-[#0d0d0f] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-semibold text-zinc-200">{ex.name}</span>
                    <button onClick={() => removeExercise(ex.id)} className="text-zinc-600 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  <div className="space-y-2">
                    <div className="grid grid-cols-[1fr_2fr_2fr] gap-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
                      <span>Set</span><span>Weight (kg)</span><span>Reps</span>
                    </div>
                    {ex.sets.map((s, i) => (
                      <div key={i} className="grid grid-cols-[1fr_2fr_2fr] gap-2 items-center">
                        <span className="font-[family-name:var(--font-mono)] text-sm text-zinc-400">{i + 1}</span>
                        <input type="number" value={s.weight || ''} onChange={(e) => updateSet(ex.id, i, 'weight', parseInt(e.target.value) || 0)} placeholder="0" className="rounded-lg border border-[#1e1e21] bg-[#0a0a0b] px-3 py-1.5 text-center font-[family-name:var(--font-mono)] text-sm text-zinc-100 focus:border-teal-500/40 focus:outline-none" />
                        <input type="number" value={s.reps || ''} onChange={(e) => updateSet(ex.id, i, 'reps', parseInt(e.target.value) || 0)} placeholder="0" className="rounded-lg border border-[#1e1e21] bg-[#0a0a0b] px-3 py-1.5 text-center font-[family-name:var(--font-mono)] text-sm text-zinc-100 focus:border-teal-500/40 focus:outline-none" />
                      </div>
                    ))}
                  </div>
                  <button onClick={() => addSet(ex.id)} className="mt-2 w-full rounded-lg border border-dashed border-[#1e1e21] py-1.5 text-xs text-zinc-500 hover:border-teal-500/30 hover:text-teal-500">+ Add Set</button>
                </div>
              ))}
              <button onClick={saveWorkout} className="w-full rounded-xl bg-teal-500 py-3 text-sm font-semibold text-[#0a0a0b] hover:bg-teal-400">Save Workout</button>
            </div>
          )}
        </div>

        {/* History */}
        {workouts.length > 0 && (
          <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-6">
            <h2 className="mb-4 font-[family-name:var(--font-display)] text-lg font-semibold">History ({workouts.length})</h2>
            <div className="space-y-3">
              {workouts.slice(0, 5).map((w) => (
                <div key={w.id} className="rounded-2xl border border-[#1e1e21] bg-[#0d0d0f] p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-[family-name:var(--font-mono)] text-xs text-zinc-500">{w.date}</span>
                    <span className="text-xs text-zinc-500">{w.exercises.length} exercise{w.exercises.length > 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {w.exercises.map((e) => (
                      <span key={e.id} className="rounded-lg border border-[#1e1e21] px-2 py-1 text-xs text-zinc-300">{e.name} ({e.sets.length} sets)</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
