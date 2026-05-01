import { Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Database, KeyRound, ShieldCheck, Code2, Zap, BookOpen } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const features = [
  { icon: KeyRound, title: "Secure Access", desc: "Private accounts with encrypted passwords and safe sessions." },
  { icon: ShieldCheck, title: "Team Roles", desc: "Easily manage what different team members can see and do." },
  { icon: Database, title: "Reliable Storage", desc: "All your data is saved safely and available whenever you need it." },
  { icon: Code2, title: "Professional API", desc: "Connect your own tools with our clear and simple API system." },
  { icon: Zap, title: "Safety First", desc: "Built-in protection against attacks to keep your data private." },
  { icon: BookOpen, title: "Easy Setup", desc: "Detailed guides and collections to help you get started quickly." },
];

export default function Index() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="container relative py-24 sm:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-success" />
              Everything you need in one place
            </div>
            <h1 className="mt-6 text-balance text-5xl font-bold tracking-tight sm:text-6xl">
              Track your work, <span className="text-gradient">manage your team</span>,
              <br className="hidden sm:inline" /> and stay organized.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              A simple but powerful workspace for your company. We've handled the technical stuff like security and user roles, so you can focus on getting things done.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {user ? (
                <Link to="/dashboard">
                  <Button variant="hero" size="lg" className="gap-2">
                    Open dashboard <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/register">
                    <Button variant="hero" size="lg" className="gap-2">
                      Create account <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button variant="outline" size="lg">Sign in</Button>
                  </Link>
                </>
              )}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Backend runs locally — start it with <code className="rounded bg-muted px-1.5 py-0.5">npm run dev</code> in <code className="rounded bg-muted px-1.5 py-0.5">/backend</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card
              key={f.title}
              className="group bg-gradient-card p-6 transition-all hover:shadow-elegant hover:-translate-y-0.5"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Quickstart */}
      <section className="container pb-24">
        <Card className="overflow-hidden border-border/80 bg-gradient-card p-8 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Run it in 60 seconds</h2>
              <p className="mt-3 text-muted-foreground">
                The frontend you're using talks to a real Express + MongoDB API. Spin it up locally
                and the dashboard becomes live.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex gap-3"><span className="text-primary">1.</span> <code className="rounded bg-muted px-1.5 py-0.5">cd backend &amp;&amp; cp .env.example .env</code></li>
                <li className="flex gap-3"><span className="text-primary">2.</span> Set <code className="rounded bg-muted px-1.5 py-0.5">MONGO_URI</code> + <code className="rounded bg-muted px-1.5 py-0.5">JWT_SECRET</code></li>
                <li className="flex gap-3"><span className="text-primary">3.</span> <code className="rounded bg-muted px-1.5 py-0.5">npm install &amp;&amp; npm run dev</code></li>
                <li className="flex gap-3"><span className="text-primary">4.</span> Visit <code className="rounded bg-muted px-1.5 py-0.5">/api/docs</code> for Swagger</li>
              </ul>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-border bg-card/80 p-5 text-xs leading-relaxed">
{`POST /api/v1/auth/register
POST /api/v1/auth/login
GET  /api/v1/auth/me

GET    /api/v1/tasks          # own (admin: all)
POST   /api/v1/tasks
GET    /api/v1/tasks/:id
PUT    /api/v1/tasks/:id
DELETE /api/v1/tasks/:id

GET    /api/v1/users          # admin only
PUT    /api/v1/users/:id/role
DELETE /api/v1/users/:id`}
            </pre>
          </div>
        </Card>
      </section>

      <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Primetrade AI. All rights reserved.
      </footer>
    </div>
  );
}
