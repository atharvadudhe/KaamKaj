import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight, Users, ListTodo, BarChart3 } from "lucide-react";

export default function Landing() {
  const steps = [
    {
      number: "01",
      title: "Create Tasks",
      description: "Define work with clear titles, descriptions, and assignees.",
      icon: ListTodo,
    },
    {
      number: "02",
      title: "Track Progress",
      description: "Move tasks through stages as work gets done.",
      icon: Users,
    },
    {
      number: "03",
      title: "Gain Insights",
      description: "Understand where work flows and where it stalls.",
      icon: BarChart3,
    },
  ];

  const benefits = [
    "Role-based access for admins, managers, and employees",
    "Clear task lifecycle from creation to completion",
    "Built-in audit trail for every change",
    "Analytics to spot bottlenecks early",
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center">
              <img src="logo.png" />
            </div>
            <span className="font-semibold text-xl">KaamKaj</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/login">Log in</Link>
            </Button>
            <Button variant="hero" asChild>
              <Link to="/dashboard">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="py-24 md:py-32">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
              Work that flows,
              <br />
              <span className="text-muted-foreground">teams that grow.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              KaamKaj helps teams track work from start to finish. Simple roles, clear status, complete visibility.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/dashboard">
                  Get Started <ArrowRight className="w-5 h-5 ml-1" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="#how-it-works">See How It Works</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold">How it works</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Three simple steps to organized work.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative p-8 bg-card rounded-xl border border-border shadow-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl font-semibold text-muted-foreground/30">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-medium mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-semibold">
                  Built for real teams
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Every feature designed to reduce friction, not add complexity.
                </p>
              </div>
              <div className="space-y-4">
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-status-completed-text shrink-0 mt-0.5" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-primary-foreground">
              Ready to organize your work?
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Start managing tasks with clarity today.
            </p>
            <Button
              variant="hero"
              size="xl"
              className="mt-8"
              asChild
            >
              <Link to="/dashboard">
                Get Started Free <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="py-8 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center">
                <span className="text-xs font-bold text-white">
                  <img src="/logo.png" alt="" />
                </span>
              </div>
              <span className="font-medium">KaamKaj</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 KaamKaj. Built for focused teams.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
