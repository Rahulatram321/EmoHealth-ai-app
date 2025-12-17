"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Smile, Meh, Frown, Zap, Coffee, Moon } from "lucide-react"

interface FeelingSelectorProps {
  selectedFeeling: string | null
  onSelect: (feeling: string) => void
}

const feelings = [
  { id: "energized", label: "Energized", icon: Zap, color: "text-green-500 bg-green-500/10 hover:bg-green-500/20" },
  { id: "calm", label: "Calm", icon: Smile, color: "text-primary bg-primary/10 hover:bg-primary/20" },
  { id: "neutral", label: "Neutral", icon: Meh, color: "text-yellow-500 bg-yellow-500/10 hover:bg-yellow-500/20" },
  { id: "tired", label: "Tired", icon: Coffee, color: "text-orange-500 bg-orange-500/10 hover:bg-orange-500/20" },
  { id: "stressed", label: "Stressed", icon: Frown, color: "text-red-500 bg-red-500/10 hover:bg-red-500/20" },
  { id: "sleepy", label: "Sleepy", icon: Moon, color: "text-indigo-500 bg-indigo-500/10 hover:bg-indigo-500/20" },
]

const supportiveCopy: Record<string, string> = {
  energized: "That's wonderful! Channel that energy into something meaningful today.",
  calm: "A peaceful mind is a powerful asset. Enjoy this moment of tranquility.",
  neutral: "A balanced state is perfectly okay. Small moments of joy can shift your day.",
  tired: "Rest is productive too. Consider a short break or power nap.",
  stressed: "Your awareness is the first step. Take a deep breath — you've got this.",
  sleepy: "Listen to your body. Quality rest tonight will help you thrive tomorrow.",
}

export function FeelingSelector({ selectedFeeling, onSelect }: FeelingSelectorProps) {
  return (
    <Card className="border-0 shadow-lg shadow-primary/5 bg-card/80 backdrop-blur-sm mb-6">
      <CardContent className="p-6">
        <h3 className="font-semibold text-foreground mb-1">How are you likely feeling today?</h3>
        <p className="text-sm text-muted-foreground mb-4">Select what resonates with you</p>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-4">
          {feelings.map((feeling) => {
            const Icon = feeling.icon
            const isSelected = selectedFeeling === feeling.id
            return (
              <button
                key={feeling.id}
                onClick={() => onSelect(feeling.id)}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 ${
                  isSelected
                    ? `${feeling.color} ring-2 ring-offset-2 ring-current scale-105`
                    : `${feeling.color} opacity-70 hover:opacity-100`
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-medium">{feeling.label}</span>
              </button>
            )
          })}
        </div>

        {selectedFeeling && (
          <div className="p-4 bg-secondary/50 rounded-xl animate-fade-in-up">
            <p className="text-sm text-foreground">{supportiveCopy[selectedFeeling]}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
