"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import {
  Activity,
  Battery,
  Flame,
  ChevronDown,
  ChevronUp,
  Save,
  Calendar,
  TrendingUp,
  RefreshCw,
  AlertCircle,
  Heart,
  HelpCircle,
  Share2,
  Zap,
  Target,
  Sunrise,
  Brain,
  Search,
  Sparkles,
  Layers,
  Check,
} from "lucide-react"
import { TrackingModal } from "@/components/tracking-modal"
import { TrendModal } from "@/components/trend-modal"
import { ShareModal } from "@/components/share-modal"
import { FeelingSelector } from "@/components/feeling-selector"
import { ReflectionSpace } from "@/components/reflection-space"
import type { ScanResults } from "@/app/page"

interface ResultsDashboardProps {
  results: ScanResults
  onNewScan: () => void
}

const explainability = {
  stress: {
    low: [
      "Relaxed facial muscle patterns detected",
      "Steady breathing rhythm observed",
      "Minimal micro-tension indicators",
    ],
    moderate: [
      "Some facial tension detected around eyes/jaw",
      "Slightly elevated blink rate observed",
      "Mild signs of mental load present",
    ],
    high: [
      "Elevated tension in facial muscles",
      "Rapid micro-expressions detected",
      "Signs of cognitive strain observed",
    ],
  },
  energy: {
    high: ["Alert eye movement patterns", "Strong facial engagement signals", "Positive posture indicators detected"],
    moderate: [
      "Moderate alertness levels observed",
      "Some signs of fatigue present",
      "Energy fluctuation patterns detected",
    ],
    low: [
      "Reduced facial animation observed",
      "Slower response patterns detected",
      "Signs of physical fatigue present",
    ],
  },
  burnout: {
    Low: ["Healthy emotional variance detected", "Good recovery patterns observed", "Balanced stress-energy ratio"],
    Moderate: [
      "Some emotional flatness detected",
      "Recovery patterns slightly delayed",
      "Accumulating stress indicators",
    ],
    High: ["Persistent stress markers present", "Reduced emotional responsiveness", "Extended recovery time needed"],
  },
}

const gentleActions = [
  "Try 3 minutes of slow breathing",
  "Write down one thought that's looping",
  "Reduce stimulation for 20 minutes",
  "Drink water and take a short walk",
  "Step outside for fresh air briefly",
  "Listen to calm music for 5 minutes",
]

const possibleContributors = [
  { id: "sleep", label: "Sleep-emotion imbalance" },
  { id: "cognitive", label: "Cognitive overload (thinking fatigue)" },
  { id: "emotional", label: "Emotional suppression signals" },
  { id: "routine", label: "Routine disruption" },
]

const reflectionAreas = [
  { id: "work", label: "Work / studies" },
  { id: "relationships", label: "Personal relationships" },
  { id: "health", label: "Health / sleep" },
  { id: "overthinking", label: "General overthinking" },
  { id: "unsure", label: "Not sure" },
]

export function ResultsDashboard({ results, onNewScan }: ResultsDashboardProps) {
  const [expandedCard, setExpandedCard] = useState<string | null>(null)
  const [expandedExplain, setExpandedExplain] = useState<string | null>(null)
  const [trackingModalOpen, setTrackingModalOpen] = useState(false)
  const [trendModalOpen, setTrendModalOpen] = useState(false)
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const [selectedFeeling, setSelectedFeeling] = useState<string | null>(null)
  const [selectedContributors, setSelectedContributors] = useState<string[]>([])
  const [selectedReflection, setSelectedReflection] = useState<string | null>(null)
  const [todayAction, setTodayAction] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    const randomAction = gentleActions[Math.floor(Math.random() * gentleActions.length)]
    setTodayAction(randomAction)
  }, [])

  const getStressColor = (value: number) => {
    if (value < 40) return "text-green-500"
    if (value < 60) return "text-yellow-500"
    return "text-red-500"
  }

  const getStressBarColor = (value: number) => {
    if (value < 40) return "bg-green-500"
    if (value < 60) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getEnergyColor = (value: number) => {
    if (value > 60) return "text-green-500"
    if (value > 40) return "text-yellow-500"
    return "text-red-500"
  }

  const getBurnoutColor = (level: string) => {
    if (level === "Low") return "text-green-500 bg-green-500/10"
    if (level === "Moderate") return "text-yellow-500 bg-yellow-500/10"
    return "text-red-500 bg-red-500/10"
  }

  const getStressExplain = (value: number) => {
    if (value < 40) return explainability.stress.low
    if (value < 60) return explainability.stress.moderate
    return explainability.stress.high
  }

  const getEnergyExplain = (value: number) => {
    if (value > 60) return explainability.energy.high
    if (value > 40) return explainability.energy.moderate
    return explainability.energy.low
  }

  const handleSaveEmotion = () => {
    toast({
      title: "Emotion Saved",
      description: "Today's emotional state has been saved successfully.",
    })
  }

  const toggleCard = (cardId: string) => {
    setExpandedCard(expandedCard === cardId ? null : cardId)
  }

  const toggleExplain = (cardId: string) => {
    setExpandedExplain(expandedExplain === cardId ? null : cardId)
  }

  const handleFeelingSelect = (feeling: string) => {
    setSelectedFeeling(feeling)
  }

  const toggleContributor = (id: string) => {
    setSelectedContributors((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]))
  }

  const handleReflectionSelect = (id: string) => {
    setSelectedReflection(id)
  }

  return (
    <div className="min-h-screen px-4 py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Heart className="w-4 h-4" />
            Scan Complete
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-balance">Your Emotional Vitals</h1>
          <p className="text-muted-foreground">Based on your 30-second wellness scan</p>
        </div>

        {/* Streak & Goals Card */}
        <Card className="border-0 shadow-lg shadow-primary/5 bg-gradient-to-r from-primary/5 to-accent/5 backdrop-blur-sm mb-6">
          <CardContent className="p-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">1-Day Streak</p>
                  <p className="text-xs text-muted-foreground">Building emotional awareness</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Sunrise className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Tomorrow: Morning</p>
                  <p className="text-xs text-muted-foreground">Suggested next scan</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Goal: Stress {"<"} 60</p>
                  <p className="text-xs text-muted-foreground">Your micro-goal</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Stress Index Card */}
          <Card className="border-0 shadow-lg shadow-primary/5 bg-card/80 backdrop-blur-sm overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-base">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-primary" />
                  </div>
                  <span>Stress Index</span>
                </div>
                <button
                  onClick={() => toggleCard("stress")}
                  className="p-2 hover:bg-secondary rounded-lg transition-all duration-200 active:scale-95"
                >
                  {expandedCard === "stress" ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 mb-3">
                <span className={`text-4xl font-bold ${getStressColor(results.stressIndex)}`}>
                  {results.stressIndex}
                </span>
                <span className="text-muted-foreground text-sm mb-1">/100</span>
              </div>
              <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${getStressBarColor(results.stressIndex)}`}
                  style={{ width: `${results.stressIndex}%` }}
                />
              </div>
              {expandedCard === "stress" && (
                <div className="mt-4 pt-4 border-t border-border animate-spring-expand">
                  <h4 className="font-semibold text-sm text-foreground mb-2">What this means</h4>
                  <p className="text-sm text-muted-foreground">
                    {results.stressIndex < 40
                      ? "Your stress levels appear calm and manageable. Keep up the good work with your wellness routine."
                      : results.stressIndex < 60
                        ? "You're showing moderate stress indicators. Consider taking short breaks and practicing deep breathing."
                        : "Elevated stress detected. It might be helpful to step away, meditate, or engage in relaxing activities."}
                  </p>
                </div>
              )}
              <button
                onClick={() => toggleExplain("stress")}
                className="mt-3 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <HelpCircle className="w-3 h-3" />
                <span>Why this score?</span>
              </button>
              {expandedExplain === "stress" && (
                <div className="mt-2 p-3 bg-secondary/50 rounded-lg animate-spring-expand">
                  <ul className="space-y-1">
                    {getStressExplain(results.stressIndex).map((point, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Energy Score Card */}
          <Card className="border-0 shadow-lg shadow-primary/5 bg-card/80 backdrop-blur-sm overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-base">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Battery className="w-5 h-5 text-accent" />
                  </div>
                  <span>Energy Score</span>
                </div>
                <button
                  onClick={() => toggleCard("energy")}
                  className="p-2 hover:bg-secondary rounded-lg transition-all duration-200 active:scale-95"
                >
                  {expandedCard === "energy" ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 mb-3">
                <span className={`text-4xl font-bold ${getEnergyColor(results.energyScore)}`}>
                  {results.energyScore}
                </span>
                <span className="text-muted-foreground text-sm mb-1">%</span>
              </div>
              <p className="text-sm text-muted-foreground">Mental energy today</p>
              {expandedCard === "energy" && (
                <div className="mt-4 pt-4 border-t border-border animate-spring-expand">
                  <h4 className="font-semibold text-sm text-foreground mb-2">What this means</h4>
                  <p className="text-sm text-muted-foreground">
                    {results.energyScore > 60
                      ? "Your energy levels are strong! You're likely feeling alert and ready to tackle challenges."
                      : results.energyScore > 40
                        ? "Moderate energy detected. Consider a short walk or healthy snack to boost your vitality."
                        : "Lower energy levels observed. Rest, hydration, and proper nutrition may help restore balance."}
                  </p>
                </div>
              )}
              <button
                onClick={() => toggleExplain("energy")}
                className="mt-3 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <HelpCircle className="w-3 h-3" />
                <span>Why this score?</span>
              </button>
              {expandedExplain === "energy" && (
                <div className="mt-2 p-3 bg-secondary/50 rounded-lg animate-spring-expand">
                  <ul className="space-y-1">
                    {getEnergyExplain(results.energyScore).map((point, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Burnout Meter Card */}
          <Card className="border-0 shadow-lg shadow-primary/5 bg-card/80 backdrop-blur-sm overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-base">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                    <Flame className="w-5 h-5 text-orange-500" />
                  </div>
                  <span>Burnout Meter</span>
                </div>
                <button
                  onClick={() => toggleCard("burnout")}
                  className="p-2 hover:bg-secondary rounded-lg transition-all duration-200 active:scale-95"
                >
                  {expandedCard === "burnout" ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-3">
                <span
                  className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${getBurnoutColor(results.burnoutLevel)}`}
                >
                  {results.burnoutLevel} Risk
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Burnout risk level</p>
              {expandedCard === "burnout" && (
                <div className="mt-4 pt-4 border-t border-border animate-spring-expand">
                  <h4 className="font-semibold text-sm text-foreground mb-2">What this means</h4>
                  <p className="text-sm text-muted-foreground">
                    {results.burnoutLevel === "Low"
                      ? "Your burnout indicators are minimal. You appear to be maintaining a healthy work-life balance."
                      : results.burnoutLevel === "Moderate"
                        ? "Some burnout indicators detected. Consider setting boundaries and scheduling time for self-care."
                        : "Significant burnout risk detected. Prioritize rest, seek support, and consider consulting a wellness professional."}
                  </p>
                </div>
              )}
              <button
                onClick={() => toggleExplain("burnout")}
                className="mt-3 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <HelpCircle className="w-3 h-3" />
                <span>Why this score?</span>
              </button>
              {expandedExplain === "burnout" && (
                <div className="mt-2 p-3 bg-secondary/50 rounded-lg animate-spring-expand">
                  <ul className="space-y-1">
                    {explainability.burnout[results.burnoutLevel].map((point, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="border-0 shadow-lg shadow-primary/5 bg-gradient-to-br from-primary/5 via-card to-accent/5 backdrop-blur-sm mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-foreground">What this could mean for you</h3>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    Beta
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">Personalized context based on your scan</p>
              </div>
            </div>
            <div className="space-y-3">
              {results.stressIndex > 50 && (
                <p className="text-sm text-muted-foreground pl-4 border-l-2 border-primary/30">
                  Your stress signals today are higher than your recent baseline.
                </p>
              )}
              {results.energyScore < 60 && (
                <p className="text-sm text-muted-foreground pl-4 border-l-2 border-accent/30">
                  This pattern is commonly associated with mental load or reduced recovery.
                </p>
              )}
              <p className="text-sm text-muted-foreground pl-4 border-l-2 border-muted-foreground/20">
                This is an early wellness signal and does not indicate a medical condition.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-primary/5 bg-card/80 backdrop-blur-sm mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Search className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Possible contributors today</h3>
                <p className="text-xs text-muted-foreground">Select any that may apply (optional)</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {possibleContributors.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleContributor(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 active:scale-95 ${
                    selectedContributors.includes(item.id)
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {selectedContributors.includes(item.id) && <Check className="w-3 h-3 inline mr-1" />}
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground italic">
              These are not causes — they may have influenced today's signals.
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-primary/5 bg-card/80 backdrop-blur-sm mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Brain className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Which area feels most relevant today?</h3>
                <p className="text-xs text-muted-foreground mb-4">Your reflection helps patterns emerge over time</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {reflectionAreas.map((area) => (
                <button
                  key={area.id}
                  onClick={() => handleReflectionSelect(area.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 active:scale-95 ${
                    selectedReflection === area.id
                      ? "bg-accent text-accent-foreground shadow-md"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {selectedReflection === area.id && <Check className="w-3 h-3 inline mr-1" />}
                  {area.label}
                </button>
              ))}
            </div>
            {selectedReflection && (
              <div className="p-3 bg-accent/10 rounded-lg border border-accent/20 animate-spring-expand">
                <p className="text-sm text-accent">Thank you for sharing. Awareness helps patterns emerge over time.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <FeelingSelector selectedFeeling={selectedFeeling} onSelect={handleFeelingSelect} />

        <ReflectionSpace />

        <Card className="border-0 shadow-lg shadow-primary/5 bg-gradient-to-r from-green-500/5 to-accent/5 backdrop-blur-sm mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">One gentle thing you can try today</h3>
                <p className="text-base text-foreground font-medium mb-3">"{todayAction}"</p>
                <p className="text-xs text-muted-foreground italic">
                  This is not treatment — just a small supportive action.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-primary/5 bg-card/80 backdrop-blur-sm mb-6">
          <CardContent className="p-6">
            <div className="text-center">
              <p className="text-muted-foreground mb-4 text-balance leading-relaxed">
                "Overthinking often feels obvious in the moment,
                <br />
                but patterns over days reveal when and why it peaks."
              </p>
              <div className="inline-block p-3 bg-secondary/50 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">You're not fixing anything today.</p>
                <p className="text-sm font-medium text-foreground">You're simply observing.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Insight Box */}
        <Card className="border-0 shadow-lg shadow-primary/5 bg-card/80 backdrop-blur-sm mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <AlertCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Today's Insight</h3>
                <p className="text-muted-foreground">
                  {results.stressIndex > 50 && results.energyScore < 60
                    ? "Elevated stress combined with reduced energy detected. Consider taking a break and practicing relaxation techniques."
                    : results.burnoutLevel === "High"
                      ? "Your burnout indicators are elevated. Prioritize self-care and consider speaking with a wellness professional."
                      : "Your emotional vitals look balanced today. Maintain your current wellness routine for continued well-being."}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg shadow-primary/5 bg-gradient-to-r from-primary/5 to-card backdrop-blur-sm mb-6">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm mb-0.5">Your emotional memory is starting</h3>
                <p className="text-xs text-muted-foreground">
                  As you scan regularly, EmoHealth begins to understand your patterns — not averages.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Disclaimer */}
        <div className="text-center mb-8">
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            This is an early wellness signal, not a medical diagnosis. For health concerns, please consult a qualified
            healthcare professional.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
          <Button
            onClick={handleSaveEmotion}
            variant="outline"
            className="btn-premium flex items-center justify-center gap-2 py-6 rounded-xl hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            <Save className="w-5 h-5" />
            <span className="hidden sm:inline">Save</span>
          </Button>
          <Button
            onClick={() => setTrackingModalOpen(true)}
            variant="outline"
            className="btn-premium flex items-center justify-center gap-2 py-6 rounded-xl hover:bg-accent hover:text-accent-foreground"
          >
            <Calendar className="w-5 h-5" />
            <span className="hidden sm:inline">Track</span>
          </Button>
          <Button
            onClick={() => setTrendModalOpen(true)}
            variant="outline"
            className="btn-premium flex items-center justify-center gap-2 py-6 rounded-xl hover:bg-primary hover:text-primary-foreground"
          >
            <TrendingUp className="w-5 h-5" />
            <span className="hidden sm:inline">Trends</span>
          </Button>
          <Button
            onClick={() => setShareModalOpen(true)}
            variant="outline"
            className="btn-premium flex items-center justify-center gap-2 py-6 rounded-xl hover:bg-accent hover:text-accent-foreground"
          >
            <Share2 className="w-5 h-5" />
            <span className="hidden sm:inline">Share</span>
          </Button>
          <Button
            onClick={onNewScan}
            className="btn-premium col-span-2 md:col-span-1 flex items-center justify-center gap-2 py-6 rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Rescan</span>
          </Button>
        </div>

        <div className="text-center pt-6 border-t border-border/50">
          <p className="text-[11px] text-muted-foreground/70 max-w-sm mx-auto leading-relaxed">
            EmoHealth AI is not a therapist or doctor.
            <br />
            It is an awareness tool designed to help you notice early emotional signals.
          </p>
        </div>
      </div>

      {/* Modals */}
      <TrackingModal open={trackingModalOpen} onOpenChange={setTrackingModalOpen} />
      <TrendModal open={trendModalOpen} onOpenChange={setTrendModalOpen} />
      <ShareModal open={shareModalOpen} onOpenChange={setShareModalOpen} results={results} />
    </div>
  )
}
