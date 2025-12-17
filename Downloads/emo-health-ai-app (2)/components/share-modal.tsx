"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Copy, Download, Heart, Shield } from "lucide-react"
import type { ScanResults } from "@/app/page"

interface ShareModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  results: ScanResults
}

export function ShareModal({ open, onOpenChange, results }: ShareModalProps) {
  const { toast } = useToast()

  const getWellnessMessage = () => {
    if (results.stressIndex < 40 && results.energyScore > 60) {
      return "Feeling balanced and energized today!"
    } else if (results.stressIndex > 60) {
      return "Taking a moment to check in with myself."
    } else {
      return "Prioritizing emotional wellness today."
    }
  }

  const handleCopyLink = () => {
    const shareText = `${getWellnessMessage()} — Checked in with EmoHealth AI`
    navigator.clipboard.writeText(shareText)
    toast({
      title: "Copied to clipboard",
      description: "Share text has been copied.",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Emotional Snapshot</DialogTitle>
          <DialogDescription>Share your wellness check-in (no personal data included)</DialogDescription>
        </DialogHeader>

        {/* Preview Card */}
        <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/10 to-accent/10">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">EmoHealth AI</p>
                <p className="text-xs text-muted-foreground">Wellness Check-in</p>
              </div>
            </div>

            <p className="text-foreground font-medium mb-4">{getWellnessMessage()}</p>

            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <div
                  className={`w-2 h-2 rounded-full ${results.stressIndex < 50 ? "bg-green-500" : "bg-yellow-500"}`}
                />
                <span>Stress: {results.stressIndex < 40 ? "Low" : results.stressIndex < 60 ? "Moderate" : "High"}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <div
                  className={`w-2 h-2 rounded-full ${results.energyScore > 50 ? "bg-green-500" : "bg-yellow-500"}`}
                />
                <span>Energy: {results.energyScore > 60 ? "Good" : results.energyScore > 40 ? "Moderate" : "Low"}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Notice */}
        <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-lg">
          <Shield className="w-4 h-4 text-accent shrink-0" />
          <p className="text-xs text-muted-foreground">
            No raw scores or personal data shared. Only a general wellness message.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 btn-premium bg-transparent" onClick={handleCopyLink}>
            <Copy className="w-4 h-4 mr-2" />
            Copy Text
          </Button>
          <Button className="flex-1 btn-premium" onClick={() => onOpenChange(false)}>
            <Download className="w-4 h-4 mr-2" />
            Save Image
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
