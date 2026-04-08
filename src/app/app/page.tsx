import Link from 'next/link';
import { Zap, Target, Timer, Dumbbell, Moon, ArrowLeft } from 'lucide-react';

const tools = [
  { icon: Target, title: 'Habits', desc: 'Track daily habits and build streaks', href: '/app/habits/', color: 'text-teal-500', bg: 'bg-teal-500/10' },
  { icon: Timer, title: 'Focus Timer', desc: 'Pomodoro and custom focus sessions', href: '/app/focus/', color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { icon: Dumbbell, title: 'Workout Log', desc: 'Log exercises, sets, and progression', href: '/app/workout/', color: 'text-sky-500', bg: 'bg-sky-500/10' },
  { icon: Moon, title: 'Sleep Tracker', desc: 'Monitor sleep patterns and quality', href: '/app/sleep/', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
];

export default function AppDashboard() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100">
      <header className="border-b border-[#1e1e21]">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5"><Zap className="h-5 w-5 text-teal-500" /><span className="font-[family-name:var(--font-display)] text-lg font-bold">SuperMaxer</span></div>
          <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-300"><ArrowLeft className="inline h-4 w-4 mr-1" />Home</Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <h1 className="mb-2 font-[family-name:var(--font-display)] text-2xl font-bold">Dashboard</h1>
        <p className="mb-8 text-sm text-zinc-500">Choose a tool to start tracking your performance.</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="group flex items-start gap-4 rounded-2xl border border-[#1e1e21] bg-[#111113] p-5 transition-colors hover:border-teal-500/20">
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${t.bg}`}><t.icon className={`h-5 w-5 ${t.color}`} /></div>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-base font-semibold group-hover:text-teal-400 transition-colors">{t.title}</h2>
                <p className="mt-1 text-sm text-zinc-500">{t.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
