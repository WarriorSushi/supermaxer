import Link from 'next/link';
import { Zap, Target, Timer, Dumbbell, Moon, BarChart3, ArrowRight, Shield, Flame } from 'lucide-react';

const features = [
  { icon: Target, title: 'Habit Tracker', desc: 'Build streaks, set daily targets, and track consistency across unlimited habits with visual progress.' },
  { icon: Timer, title: 'Focus Timer', desc: 'Pomodoro and custom timers with session logging, break reminders, and daily focus stats.' },
  { icon: Dumbbell, title: 'Workout Logger', desc: 'Log exercises, sets, reps, and weights. Track personal records and volume progression.' },
  { icon: Moon, title: 'Sleep Tracker', desc: 'Log sleep and wake times. See patterns, calculate averages, and improve your rest quality.' },
  { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Visualize your performance across all metrics with charts, trends, and weekly summaries.' },
  { icon: Flame, title: 'Streak System', desc: 'Never break the chain. Global streak counter tracks your longest consistent runs across all habits.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100">
      <nav className="border-b border-[#1e1e21]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Zap className="h-5 w-5 text-teal-500" />
            <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">SuperMaxer</span>
          </div>
          <Link href="/app/" className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-2 text-sm font-semibold text-[#0a0a0b] hover:bg-teal-400 transition-colors">
            Start optimizing <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </nav>
      <section className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1e1e21] bg-[#111113] px-4 py-1.5 text-xs text-zinc-400">
            <Flame className="h-3.5 w-3.5 text-teal-500" /> Maximize your daily output
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            Your personal
            <span className="bg-gradient-to-r from-teal-400 to-sky-400 bg-clip-text text-transparent"> performance OS</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
            Track habits, time-box your focus, log workouts, monitor sleep — all in one dashboard. See what works, kill what doesn&apos;t, and level up every day.
          </p>
          <div className="mt-8">
            <Link href="/app/" className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-semibold text-[#0a0a0b] hover:bg-teal-400 transition-colors">
              <Zap className="h-4 w-4" /> Open dashboard
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-teal-500">Features</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl">Everything to optimize your day</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-6 transition-colors hover:border-teal-500/20">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10">
                <f.icon className="h-5 w-5 text-teal-500" />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-8 text-center sm:p-12">
          <Shield className="mx-auto mb-4 h-8 w-8 text-teal-500" />
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl">Your data stays on your device</h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-400 leading-relaxed">
            All data is stored locally in IndexedDB. No accounts, no cloud sync, no tracking. Your habits, workouts, and sleep data never leave your browser.
          </p>
        </div>
      </section>
      <footer className="border-t border-[#1e1e21]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-teal-500" /><span className="font-[family-name:var(--font-display)] text-sm font-bold">SuperMaxer</span></div>
          <p className="text-xs text-zinc-600">Free. Private. No tracking.</p>
        </div>
      </footer>
    </div>
  );
}
