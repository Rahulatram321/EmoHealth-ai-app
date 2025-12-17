"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Activity } from "lucide-react"

export function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md border-0 shadow-2xl shadow-primary/10 bg-card/80 backdrop-blur-sm">
        <CardContent className="p-8">
          <div className="text-center">
            {/* Loading Animation */}
            <div className="relative w-32 h-32 mx-auto mb-8">
              <div className="absolute inset-0 rounded-full border-4 border-secondary" />
              <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Activity className="w-12 h-12 text-primary animate-pulse" />
              </div>
            </div>

            {/* Text */}
            <h2 className="text-xl font-semibold text-foreground mb-2">Analyzing Emotional Patterns</h2>
            <p className="text-muted-foreground animate-pulse">Generating your emotional vitals...</p>

            {/* Loading Dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
