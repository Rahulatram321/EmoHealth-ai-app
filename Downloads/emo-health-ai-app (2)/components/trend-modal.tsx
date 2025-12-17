"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface TrendModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Mock 7-day trend data
const mockTrendData = [
  { day: "Mon", stress: 45, energy: 65 },
  { day: "Tue", stress: 52, energy: 58 },
  { day: "Wed", stress: 48, energy: 62 },
  { day: "Thu", stress: 55, energy: 55 },
  { day: "Fri", stress: 60, energy: 50 },
  { day: "Sat", stress: 35, energy: 72 },
  { day: "Sun", stress: 42, energy: 68 },
]

export function TrendModal({ open, onOpenChange }: TrendModalProps) {
  const avgStress = Math.round(mockTrendData.reduce((acc, d) => acc + d.stress, 0) / 7)
  const avgEnergy = Math.round(mockTrendData.reduce((acc, d) => acc + d.energy, 0) / 7)

  const stressTrend = mockTrendData[6].stress - mockTrendData[0].stress
  const energyTrend = mockTrendData[6].energy - mockTrendData[0].energy

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg border-0 shadow-2xl">
        <DialogHeader>
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
          <DialogTitle className="text-center text-xl">7-Day Emotional Trends</DialogTitle>
          <DialogDescription className="text-center">
            Here's how your emotional vitals have changed over the past week.
          </DialogDescription>
        </DialogHeader>

        {/* Chart Area */}
        <div className="my-6">
          <div className="h-48 relative bg-secondary/30 rounded-xl p-4">
            {/* Y-axis labels */}
            <div className="absolute left-2 top-4 bottom-4 flex flex-col justify-between text-xs text-muted-foreground">
              <span>100</span>
              <span>50</span>
              <span>0</span>
            </div>

            {/* Chart bars */}
            <div className="ml-8 h-full flex items-end justify-between gap-2">
              {mockTrendData.map((data, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex gap-1 items-end" style={{ height: "140px" }}>
                    {/* Stress bar */}
                    <div
                      className="flex-1 bg-red-400/60 rounded-t-sm transition-all duration-500"
                      style={{ height: `${data.stress * 1.4}px` }}
                    />
                    {/* Energy bar */}
                    <div
                      className="flex-1 bg-green-400/60 rounded-t-sm transition-all duration-500"
                      style={{ height: `${data.energy * 1.4}px` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{data.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-red-400/60" />
              <span className="text-sm text-muted-foreground">Stress</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-green-400/60" />
              <span className="text-sm text-muted-foreground">Energy</span>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-secondary/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Avg. Stress</span>
              {stressTrend > 0 ? (
                <TrendingUp className="w-4 h-4 text-red-500" />
              ) : stressTrend < 0 ? (
                <TrendingDown className="w-4 h-4 text-green-500" />
              ) : (
                <Minus className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
            <span className="text-2xl font-bold text-foreground">{avgStress}</span>
            <span className="text-sm text-muted-foreground ml-1">/ 100</span>
          </div>
          <div className="p-4 rounded-xl bg-secondary/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Avg. Energy</span>
              {energyTrend > 0 ? (
                <TrendingUp className="w-4 h-4 text-green-500" />
              ) : energyTrend < 0 ? (
                <TrendingDown className="w-4 h-4 text-red-500" />
              ) : (
                <Minus className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
            <span className="text-2xl font-bold text-foreground">{avgEnergy}</span>
            <span className="text-sm text-muted-foreground ml-1">%</span>
          </div>
        </div>

        <Button onClick={() => onOpenChange(false)} className="w-full py-6 rounded-xl">
          Got It
        </Button>
      </DialogContent>
    </Dialog>
  )
}
