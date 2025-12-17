"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"

interface ScanningScreenProps {
  onComplete: () => void
}

const SCAN_DURATION = 30

const prompts = [
  { text: "Relax your face...", subtext: "Let go of any tension" },
  { text: "Breathe in slowly...", subtext: "4 seconds in" },
  { text: "Hold gently...", subtext: "2 seconds" },
  { text: "Breathe out...", subtext: "6 seconds out" },
  { text: "Look at the screen...", subtext: "Stay centered" },
  { text: "Almost there...", subtext: "You're doing great" },
  { text: "Analyzing patterns...", subtext: "Processing signals" },
]

export function ScanningScreen({ onComplete }: ScanningScreenProps) {
  const [timeLeft, setTimeLeft] = useState(SCAN_DURATION)
  const [currentPrompt, setCurrentPrompt] = useState(0)

  useEffect(() => {
    if (timeLeft <= 0) {
      onComplete()
      return
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft, onComplete])

  useEffect(() => {
    const promptInterval = setInterval(() => {
      setCurrentPrompt((prev) => (prev + 1) % prompts.length)
    }, 4000)

    return () => clearInterval(promptInterval)
  }, [])

  const progress = ((SCAN_DURATION - timeLeft) / SCAN_DURATION) * 100

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md border-0 shadow-2xl shadow-primary/10 bg-card/80 backdrop-blur-sm">
        <CardContent className="p-8">
          <div className="text-center">
            {/* Scanning Animation */}
            <div className="relative w-48 h-48 mx-auto mb-8">
              {/* Outer pulsing rings */}
              <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-pulse-ring" />
              <div
                className="absolute inset-4 rounded-full border-4 border-primary/30 animate-pulse-ring"
                style={{ animationDelay: "-0.5s" }}
              />
              <div
                className="absolute inset-8 rounded-full border-4 border-primary/40 animate-pulse-ring"
                style={{ animationDelay: "-1s" }}
              />

              {/* Center circle with timer */}
              <div className="absolute inset-12 rounded-full bg-primary/10 flex items-center justify-center animate-breathe">
                <div className="text-center">
                  <span className="text-4xl font-bold text-primary">{timeLeft}</span>
                  <span className="block text-sm text-muted-foreground">seconds</span>
                </div>
              </div>

              {/* Progress ring */}
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="text-secondary"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${progress * 2.89} 289`}
                  className="text-primary transition-all duration-1000 ease-linear"
                />
              </svg>
            </div>

            {/* Prompt Text - Enhanced with subtext */}
            <h2 className="text-xl font-semibold text-foreground mb-1 transition-all duration-500">
              Scanning in Progress
            </h2>
            <div className="h-16 flex flex-col items-center justify-center">
              <p key={currentPrompt} className="text-primary font-medium text-lg animate-fade-in-up">
                {prompts[currentPrompt].text}
              </p>
              <p
                key={`sub-${currentPrompt}`}
                className="text-muted-foreground text-sm animate-fade-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                {prompts[currentPrompt].subtext}
              </p>
            </div>

            {/* Progress Bar - Enhanced with gradient animation */}
            <div className="mt-6 w-full h-3 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-linear progress-gradient"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Disclaimer */}
            <p className="mt-6 text-xs text-muted-foreground">Please remain still and face the camera directly</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
