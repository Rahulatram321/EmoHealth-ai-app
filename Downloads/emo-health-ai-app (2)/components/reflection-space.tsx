"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { PenLine, Heart, Lightbulb, Leaf, Shield } from "lucide-react"

const helperExamples = [
  "Work or studies",
  "Overthinking about the future",
  "Something personal",
  "Low energy, not sure why",
]

const validationMessages = [
  "Thank you for sharing this.",
  "It's okay to feel this way sometimes.",
  "Acknowledging your feelings is a meaningful step.",
]

const reframingMessages = [
  "Ongoing mental load can quietly increase stress signals.",
  "When thoughts loop, emotional energy can drop.",
  "Unresolved worries often show up as subtle tension.",
  "Pressure from expectations can accumulate quietly.",
]

const suggestionMessages = [
  "Try writing down one thought and leaving it there for now.",
  "A short pause can help your system reset.",
  "Consider a 5-minute break to step away from the loop.",
  "Breathe slowly for a few moments — just to pause, not to fix.",
]

export function ReflectionSpace() {
  const [reflection, setReflection] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [response, setResponse] = useState({
    validation: "",
    reframing: "",
    suggestion: "",
  })

  const handleSubmit = () => {
    if (reflection.trim().length < 3) return

    // Generate random supportive responses
    const validation = validationMessages[Math.floor(Math.random() * validationMessages.length)]
    const reframing = reframingMessages[Math.floor(Math.random() * reframingMessages.length)]
    const suggestion = suggestionMessages[Math.floor(Math.random() * suggestionMessages.length)]

    setResponse({ validation, reframing, suggestion })
    setSubmitted(true)
  }

  const handleHelperClick = (example: string) => {
    setReflection((prev) => (prev ? `${prev} ${example}` : example))
  }

  if (submitted) {
    return (
      <Card className="border-0 shadow-lg shadow-primary/5 bg-gradient-to-br from-primary/5 via-card to-accent/5 backdrop-blur-sm mb-6">
        <CardContent className="p-6">
          <div className="flex items-start gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Thank you for reflecting</h3>
              <p className="text-xs text-muted-foreground">Here's some gentle perspective</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Validation */}
            <div className="p-4 bg-green-500/5 rounded-xl border border-green-500/10">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-4 h-4 text-green-600" />
                <span className="text-xs font-medium text-green-700">Validation</span>
              </div>
              <p className="text-sm text-foreground">{response.validation}</p>
            </div>

            {/* Gentle Reframing */}
            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="w-4 h-4 text-primary" />
                <span className="text-xs font-medium text-primary">Gentle perspective</span>
              </div>
              <p className="text-sm text-foreground mb-2">{response.reframing}</p>
              <p className="text-xs text-muted-foreground italic">This is not a diagnosis — just a possible pattern.</p>
            </div>

            {/* Suggestion */}
            <div className="p-4 bg-accent/5 rounded-xl border border-accent/10">
              <div className="flex items-center gap-2 mb-2">
                <Leaf className="w-4 h-4 text-accent" />
                <span className="text-xs font-medium text-accent">One small step</span>
              </div>
              <p className="text-sm text-foreground">{response.suggestion}</p>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="mt-5 pt-4 border-t border-border/50 flex items-start gap-2">
            <Shield className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground">
              Your reflections are used only to help you notice patterns over time. They are not shared.
            </p>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSubmitted(false)
              setReflection("")
            }}
            className="mt-4 text-muted-foreground hover:text-foreground"
          >
            Write another reflection
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-0 shadow-lg shadow-primary/5 bg-card/80 backdrop-blur-sm mb-6">
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <PenLine className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Reflection Space</h3>
            <p className="text-xs text-muted-foreground">Optional — only if you feel like it</p>
          </div>
        </div>

        <Textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="If you feel like it, you can write what's been weighing on you today..."
          className="min-h-[100px] bg-secondary/30 border-border/50 focus:border-primary/50 resize-none mb-4"
        />

        {/* Helper Examples */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2">Quick prompts:</p>
          <div className="flex flex-wrap gap-2">
            {helperExamples.map((example) => (
              <button
                key={example}
                onClick={() => handleHelperClick(example)}
                className="px-3 py-1.5 text-xs rounded-full bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground transition-all duration-200 active:scale-95"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={reflection.trim().length < 3}
          className="w-full btn-premium py-5 rounded-xl"
        >
          Submit Reflection
        </Button>

        <p className="text-[11px] text-muted-foreground text-center mt-3">
          Your reflection stays private and is only used to show you patterns over time.
        </p>
      </CardContent>
    </Card>
  )
}
