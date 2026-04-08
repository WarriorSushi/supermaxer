'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Moon, Plus, Clock, TrendingUp } from 'lucide-react';

interface SleepEntry { id: string; bedtime: string; wakeTime: string; date: string; quality: number; notes: string; }

const STORAGE_KEY = 'supermaxer-sleep';

function calcDuration(bed: string, wake: string): number {
  const [bh, bm] = bed.split(':').map(Number);
  const [wh, wm] = wake.split(':').map(Number);
  let bedMin = bh * 60 + bm;
  let wakeMin = wh * 60 + wm;
  if (wakeMin <= bedMin) wakeMin += 24 * 60;
  return (wakeMin - bedMin) / 60;
}

function formatHours(h: number): string {
  const hrs = Math.floor(h);
  const mins = Math.round((h - hrs) * 60);
  return `${hrs}h ${mins}m`;
}

export default function SleepPage() {
  const [entries, setEntries] = useState<SleepEntry[]>([]);
  const [bedtime, setBedtime] = useState('23:00');
  const [wakeTime, setWakeTime] = useState('07:00');
  const [quality, setQuality] = useState(3);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  const save = useCallback((e: SleepEntry[]) => { setEntries(e); localStorage.setItem(STORAGE_KEY, JSON.stringify(e)); }, []);

  const addEntry = () => {
    const entry: SleepEntry = { id: crypto.randomUUID(), bedtime, wakeTime, date: new Date().toISOString().split('T')[0], quality, notes };
    save([entry, ...entries]);
    setNotes('');
  };

  const duration = calcDuration(bedtime, wakeTime);
  const avgDuration = entries.length > 0 ? entries.reduce((acc, e) => acc + calcDuration(e.bedtime, e.wakeTime), 0) / entries.length : 0;
  const avgQuality = entries.length > 0 ? entries.reduce((acc, e) => acc + e.quality, 0) / entries.length : 0;
  const qualityLabels = ['', 'Terrible', 'Poor', 'Fair', 'Good', 'Excellent'];
  const qualityColors = ['', 'text-red-500', 'text-orange-400', 'text-amber-400', 'text-teal-500', 'text-emerald-400'];

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100">
      <header className="border-b border-[#1e1e21]">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/app/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300"><ArrowLeft className="h-4 w-4" /> Dashboard</Link>
          <div className="flex items-center gap-2"><Moon className="h-4 w-4 text-emerald-500" /><span className="font-[family-name:var(--font-display)] text-sm font-bold">Sleep Tracker</span></div>
          <div className="w-16" />
        </div>
      </header>
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-6 sm:px-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-4 text-center">
            <div className="font-[family-name:var(--font-mono)] text-xl font-bold text-zinc-100">{entries.length}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">Nights</div>
          </div>
          <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-4 text-center">
            <div className="font-[family-name:var(--font-mono)] text-xl font-bold text-emerald-500">{avgDuration > 0 ? formatHours(avgDuration) : '—'}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">Avg sleep</div>
          </div>
          <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-4 text-center">
            <div className={`font-[family-name:var(--font-mono)] text-xl font-bold ${qualityColors[Math.round(avgQuality)] || 'text-zinc-100'}`}>{avgQuality > 0 ? avgQuality.toFixed(1) : '—'}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">Avg quality</div>
          </div>
        </div>

        {/* Log entry */}
        <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-6">
          <h2 className="mb-4 font-[family-name:var(--font-display)] text-lg font-semibold">Log Sleep</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.18em] text-zinc-500">Bedtime</label>
              <input type="time" value={bedtime} onChange={(e) => setBedtime(e.target.value)} className="w-full rounded-xl border border-[#1e1e21] bg-[#0a0a0b] px-4 py-3 font-[family-name:var(--font-mono)] text-zinc-100 focus:border-teal-500/40 focus:outline-none [color-scheme:dark]" />
            </div>
            <div>
              <label className="mb-1 block text-xs uppercase tracking-[0.18em] text-zinc-500">Wake time</label>
              <input type="time" value={wakeTime} onChange={(e) => setWakeTime(e.target.value)} className="w-full rounded-xl border border-[#1e1e21] bg-[#0a0a0b] px-4 py-3 font-[family-name:var(--font-mono)] text-zinc-100 focus:border-teal-500/40 focus:outline-none [color-scheme:dark]" />
            </div>
          </div>
          <div className="mb-4 rounded-2xl border border-[#1e1e21] bg-[#0d0d0f] p-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <Clock className="h-4 w-4 text-zinc-500" />
              <span className="font-[family-name:var(--font-mono)] text-lg font-semibold text-emerald-500">{formatHours(duration)}</span>
            </div>
          </div>
          <div className="mb-4">
            <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-zinc-500">Quality</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((q) => (
                <button key={q} onClick={() => setQuality(q)} className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${quality === q ? `${qualityColors[q].replace('text-', 'bg-')}/20 ${qualityColors[q]} border border-current/20` : 'border border-[#1e1e21] text-zinc-500'}`}>{qualityLabels[q]}</button>
              ))}
            </div>
          </div>
          <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes (optional)..." className="mb-4 w-full rounded-xl border border-[#1e1e21] bg-[#0a0a0b] px-4 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-teal-500/40 focus:outline-none" />
          <button onClick={addEntry} className="w-full rounded-xl bg-teal-500 py-3 text-sm font-semibold text-[#0a0a0b] hover:bg-teal-400">Save Sleep Entry</button>
        </div>

        {/* History */}
        {entries.length > 0 && (
          <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-6">
            <h2 className="mb-4 font-[family-name:var(--font-display)] text-lg font-semibold">Sleep History</h2>
            <div className="space-y-3">
              {entries.slice(0, 7).map((e) => (
                <div key={e.id} className="flex items-center gap-4 rounded-2xl border border-[#1e1e21] bg-[#0d0d0f] p-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-[family-name:var(--font-mono)] text-xs text-zinc-500">{e.date}</span>
                      <span className={`text-xs font-medium ${qualityColors[e.quality]}`}>{qualityLabels[e.quality]}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-sm text-zinc-400">
                      <span>{e.bedtime} → {e.wakeTime}</span>
                      <span className="font-semibold text-emerald-500">{formatHours(calcDuration(e.bedtime, e.wakeTime))}</span>
                    </div>
                    {e.notes && <p className="mt-1 text-xs text-zinc-500">{e.notes}</p>}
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
