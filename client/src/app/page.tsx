import Link from "next/link";
import { Code2, Sparkles, Trophy, Rocket, FileBadge } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: FileBadge,
    title: "AI Resume Studio",
    text: "Upload, score, and optimize resumes with ATS-focused feedback and role-specific keyword guidance.",
  },
  {
    icon: Rocket,
    title: "Career Velocity Dashboard",
    text: "Track applications, interview readiness, skill gaps, and momentum from one command center.",
  },
  {
    icon: Code2,
    title: "Portfolio Project Engine",
    text: "Get AI project ideas mapped to your current stack and target role to stand out in interviews.",
  },
  {
    icon: Trophy,
    title: "Interview Coach",
    text: "Generate technical, behavioral, and HR question sets with structured preparation plans.",
  },
];

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/70">AI Career Platform</p>
            <h1 className="text-xl font-bold">DevElevate AI</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login"><Button variant="ghost">Login</Button></Link>
            <Link href="/signup"><Button>Start Free</Button></Link>
          </div>
        </header>

        <section className="fade-up mt-14 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200">
              <Sparkles size={14} /> Built for ambitious developers
            </p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Build your career like a
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent"> production system</span>
            </h2>
            <p className="mt-5 max-w-xl text-slate-300">
              DevElevate AI helps you optimize resumes, track applications, identify skill gaps, and practice interviews with AI guidance that feels like a personal career strategist.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup"><Button size="lg">Get Started</Button></Link>
              <Link href="/dashboard/resume"><Button size="lg" variant="secondary">Analyze Resume</Button></Link>
            </div>
          </div>

          <Card className="relative overflow-hidden p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-blue-500/10" />
            <div className="relative space-y-4">
              <div className="rounded-xl border border-white/10 bg-slate-900/50 p-4">
                <p className="text-sm text-slate-400">Resume ATS score</p>
                <p className="text-3xl font-bold text-cyan-300">84%</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-slate-900/50 p-4">
                  <p className="text-xs text-slate-400">Applications</p>
                  <p className="text-xl font-semibold">26</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-slate-900/50 p-4">
                  <p className="text-xs text-slate-400">Interview Readiness</p>
                  <p className="text-xl font-semibold">72%</p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={feature.title} className="fade-up p-5" style={{ animationDelay: `${index * 80}ms` }}>
              <feature.icon className="mb-3 text-cyan-300" size={20} />
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{feature.text}</p>
            </Card>
          ))}
        </section>

        <section className="mt-20 grid gap-6 lg:grid-cols-3">
          <Card className="p-6 lg:col-span-2">
            <h3 className="text-2xl font-semibold">Resume Analysis Demo</h3>
            <p className="mt-2 text-slate-300">AI identifies missing keywords, weak bullets, and role alignment issues in seconds.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-emerald-300/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">Strength: Strong backend impact metrics</div>
              <div className="rounded-lg border border-amber-300/30 bg-amber-500/10 p-3 text-sm text-amber-200">Missing: Kubernetes, System Design</div>
              <div className="rounded-lg border border-rose-300/30 bg-rose-500/10 p-3 text-sm text-rose-200">Improve: Add quantified outcomes</div>
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="text-xl font-semibold">Start Free</h3>
            <p className="mt-2 text-sm text-slate-300">Create your account and access all career growth modules in one platform.</p>
            <Link href="/signup" className="mt-5 block"><Button className="w-full">Create Account</Button></Link>
          </Card>
        </section>

        <footer className="mt-16 border-t border-white/10 pt-8 text-sm text-slate-400">
          <p>DevElevate AI - AI career acceleration platform for developers.</p>
        </footer>
      </div>
    </div>
  );
}
