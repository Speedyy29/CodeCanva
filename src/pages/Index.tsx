import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Code2, Sparkles, GitBranch, Activity, Zap, ArrowRight, CheckCircle } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: GitBranch,
      title: "Interactive Visualizations",
      description: "Explore your codebase through beautiful, interactive architecture diagrams with zoom, pan, and drill-down capabilities.",
    },
    {
      icon: Sparkles,
      title: "AI-Powered Insights",
      description: "Get intelligent suggestions for code improvements, complexity reduction, and architectural enhancements.",
    },
    {
      icon: Activity,
      title: "Code Analysis",
      description: "Detect tech debt, performance bottlenecks, and architectural smells automatically.",
    },
    {
      icon: Zap,
      title: "Real-time Collaboration",
      description: "Work together with your team on architecture reviews and documentation.",
    },
  ];

  const benefits = [
    "Understand legacy code faster",
    "Onboard new developers quickly",
    "Identify refactoring opportunities",
    "Document architecture automatically",
    "Improve code quality metrics",
  ];

  return (
    <div className="min-h-screen gradient-hero">
      <header className="border-b border-border bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Code2 className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-info bg-clip-text text-transparent">
                CodeCanvas
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={() => navigate("/auth")}>
                Sign In
              </Button>
              <Button onClick={() => navigate("/auth")} className="shadow-glow">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-6">
              <Code2 className="h-12 w-12 text-primary" />
              <Sparkles className="h-8 w-8 text-primary animate-pulse" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-primary via-info to-primary bg-clip-text text-transparent">
                Visualize Your Code.
              </span>
              <br />
              <span className="text-foreground">Understand Your Architecture.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              AI-powered platform that automatically maps your codebase, generates architecture diagrams, 
              and provides intelligent insights to improve your code quality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => navigate("/auth")} className="text-lg shadow-glow">
                Start Analyzing
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/auth")}>
                View Demo
              </Button>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 gradient-card shadow-elevated hover:shadow-glow transition-smooth">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <Card className="p-12 gradient-card shadow-elevated">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Why Choose CodeCanvas?
                </h2>
                <p className="text-lg text-muted-foreground">
                  Save hours of manual documentation and code review time
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <p className="text-foreground">{benefit}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <Card className="p-12 text-center gradient-accent shadow-elevated">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-accent-foreground">
              Ready to Transform Your Codebase?
            </h2>
            <p className="text-lg mb-8 text-accent-foreground/90 max-w-2xl mx-auto">
              Join developers who are already using CodeCanvas to understand and improve their code architecture
            </p>
            <Button size="lg" variant="secondary" onClick={() => navigate("/auth")} className="text-lg shadow-glow">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Card>
        </section>
      </main>

      <footer className="border-t border-border bg-card/30 backdrop-blur-sm mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 className="h-6 w-6 text-primary" />
              <span className="font-bold">CodeCanvas</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 CodeCanvas. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
