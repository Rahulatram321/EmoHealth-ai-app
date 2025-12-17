"use client"

import { Button } from "@/components/ui/button"
import { Shield, Camera, Activity, Heart, Lock, Brain, Eye } from "lucide-react"

interface HeroScreenProps {
  onStartScan: () => void
  onHowItWorks: () => void
}

export function HeroScreen({ onStartScan, onHowItWorks }: HeroScreenProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="w-full px-4 py-4 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary" />
            </div>
            <span className="text-lg font-semibold text-foreground">EmoHealth AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={onHowItWorks}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              How it Works
            </button>
            <a href="#privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <Activity className="w-4 h-4" />
            AI-Powered Emotional Wellness
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
            Scan Your Emotional Health in <span className="text-primary">30 Seconds</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
            AI-powered emotional vitals for early wellness awareness. Not a medical diagnosis — just meaningful insights
            about your mental state.
          </p>

          {/* CTAs - Enhanced button animations */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              size="lg"
              onClick={onStartScan}
              className="btn-premium animate-glow-pulse text-base px-8 py-6 rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
            >
              <Camera className="w-5 h-5 mr-2" />
              Start Emotional Scan
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onHowItWorks}
              className="btn-premium text-base px-8 py-6 rounded-xl hover:bg-secondary bg-transparent"
            >
              How it Works
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Shield className="w-5 h-5 text-accent" />
              <span className="text-sm">Privacy-first</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Camera className="w-5 h-5 text-accent" />
              <span className="text-sm">Camera data not stored</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Activity className="w-5 h-5 text-accent" />
              <span className="text-sm">Early wellness signals only</span>
            </div>
          </div>
        </div>
      </div>

      <section className="w-full px-4 py-8 bg-card/50 backdrop-blur-sm border-y border-border">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground text-sm">Privacy-First Design</h4>
                <p className="text-xs text-muted-foreground">Your data stays on your device</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Lock className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground text-sm">No Raw Video Stored</h4>
                <p className="text-xs text-muted-foreground">Only processed insights saved</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground text-sm">Early Wellness Signals</h4>
                <p className="text-xs text-muted-foreground">Beta - Not medical advice</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="w-full px-4 py-16 md:py-24 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">How EmoHealth AI Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">1. Quick Scan</h3>
              <p className="text-muted-foreground text-sm">
                A brief 30-second camera scan analyzes subtle facial cues and micro-expressions.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
                <Eye className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">2. AI Analysis</h3>
              <p className="text-muted-foreground text-sm">
                Our AI processes patterns to detect stress, energy levels, and burnout indicators.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">3. Get Insights</h3>
              <p className="text-muted-foreground text-sm">
                Receive personalized emotional vitals and actionable wellness insights instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full px-4 py-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2025 EmoHealth AI. For wellness awareness only.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
