import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-primary/10 via-background to-accent/20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.08),transparent_50%)]" />
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight" data-testid="text-hero-title">
            Community Health Initiative
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-hero-description">
            A comprehensive semester project exploring community health needs, assets, and actionable 
            strategies for improving health outcomes through collaborative engagement and evidence-based programs.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/needs-assets">
              <Button size="lg" data-testid="button-explore">
                Explore the Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/policy">
              <Button variant="outline" size="lg" data-testid="button-policy">
                View Policy Recommendations
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
