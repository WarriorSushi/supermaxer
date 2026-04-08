'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Timer, Play, Pause, RotateCcw, Coffee } from 'lucide-react';

type Mode = 'focus' | 'break';

export default function FocusPage() {
  const [mode, setMode] = useState<Mode>('focus');
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [totalFocusSeconds, setTotalFocusSeconds] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) { if (intervalRef.current) clearInterval(intervalRef.current); return; }
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (mode === 'focus') {
            setSessions((s) => s + 1);
            setTotalFocusSeconds((s) => s + focusMinutes * 60);
            setMode('break');
            return breakMinutes * 60;
          } else {
            setMode('focus');
            return focusMinutes * 60;
          }
        }
        if (mode === 'focus') setTotalFocusSeconds((s) => s + 1);
        return t - 1;
      });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, mode, focusMinutes, breakMinutes]);

  const reset = useCallback(() => {
    setRunning(false);
    setMode('focus');
    setTimeLeft(focusMinutes * 60);
  }, [focusMinutes]);

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
  const progress = mode === 'focus' ? 1 - timeLeft / (focusMinutes * 60) : 1 - timeLeft / (breakMinutes * 60);
  const circumference = 2 * Math.PI * 90;

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100">
      <header className="border-b border-[#1e1e21]">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/app/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300"><ArrowLeft className="h-4 w-4" /> Dashboard</Link>
          <div className="flex items-center gap-2"><Timer className="h-4 w-4 text-amber-500" /><span className="font-[family-name:var(--font-display)] text-sm font-bold">Focus Timer</span></div>
          <div className="w-16" />
        </div>
      </header>
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-6 sm:px-6">
        {/* Timer */}
        <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-8">
          <div className="flex flex-col items-center">
            <div className={`mb-2 rounded-full px-3 py-1 text-xs font-medium ${mode === 'focus' ? 'bg-teal-500/10 text-teal-500' : 'bg-amber-500/10 text-amber-500'}`}>
              {mode === 'focus' ? 'Focus Time' : 'Break Time'}
            </div>
            <div className="relative mb-6 h-56 w-56">
              <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                <circle cx="100" cy="100" r="90" fill="none" stroke="#1e1e21" strokeWidth="6" />
                <circle cx="100" cy="100" r="90" fill="none" stroke={mode === 'focus' ? '#14b8a6' : '#f59e0b'} strokeWidth="6" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - progress)} strokeLinecap="round" className="transition-all duration-1000" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-[family-name:var(--font-mono)] text-5xl font-bold text-zinc-100">{formatTime(timeLeft)}</span>
                {mode === 'break' && <Coffee className="mt-2 h-5 w-5 text-amber-500" />}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setRunning(!running)} className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-colors ${running ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20' : 'bg-teal-500 text-[#0a0a0b] hover:bg-teal-400'}`}>
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? 'Pause' : 'Start'}
              </button>
              <button onClick={reset} className="rounded-xl border border-[#1e1e21] p-3 text-zinc-400 hover:bg-[#18181b]"><RotateCcw className="h-4 w-4" /></button>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-6">
          <h3 className="mb-4 font-[family-name:var(--font-display)] text-base font-semibold">Timer Settings</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.18em] text-zinc-500">Focus (min)</label>
              <div className="flex gap-2">
                {[15, 25, 45, 60].map((m) => (
                  <button key={m} onClick={() => { setFocusMinutes(m); if (!running && mode === 'focus') setTimeLeft(m * 60); }} className={`flex-1 rounded-lg py-2 text-sm font-medium ${focusMinutes === m ? 'bg-teal-500 text-[#0a0a0b]' : 'border border-[#1e1e21] text-zinc-400'}`}>{m}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.18em] text-zinc-500">Break (min)</label>
              <div className="flex gap-2">
                {[5, 10, 15].map((m) => (
                  <button key={m} onClick={() => { setBreakMinutes(m); if (!running && mode === 'break') setTimeLeft(m * 60); }} className={`flex-1 rounded-lg py-2 text-sm font-medium ${breakMinutes === m ? 'bg-amber-500 text-[#0a0a0b]' : 'border border-[#1e1e21] text-zinc-400'}`}>{m}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-4 text-center">
            <div className="font-[family-name:var(--font-mono)] text-2xl font-bold text-teal-500">{sessions}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">Sessions</div>
          </div>
          <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-4 text-center">
            <div className="font-[family-name:var(--font-mono)] text-2xl font-bold text-amber-500">{formatTime(totalFocusSeconds)}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">Total focus</div>
          </div>
        </div>
      </main>
    </div>
  );
}
