"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Calendar, Bell, Check } from "lucide-react"

interface TrackingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TrackingModal({ open, onOpenChange }: TrackingModalProps) {
  const { toast } = useToast()

  const handleEnableTracking = () => {
    toast({
      title: "Daily Tracking Enabled ✓",
      description: "You'll receive a reminder to scan your emotional health each day.",
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md border-0 shadow-2xl">
        <DialogHeader>
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-accent" />
          </div>
          <DialogTitle className="text-center text-xl">Track Your Emotional Health Daily</DialogTitle>
          <DialogDescription className="text-center">
            Building awareness of your emotional patterns over time can help you understand and improve your well-being.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 my-6">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50">
            <Check className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <p className="font-medium text-foreground text-sm">Daily reminders</p>
              <p className="text-xs text-muted-foreground">Get notified at your preferred time</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50">
            <Check className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <p className="font-medium text-foreground text-sm">Trend insights</p>
              <p className="text-xs text-muted-foreground">See how your emotions change over time</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50">
            <Check className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <p className="font-medium text-foreground text-sm">Privacy protected</p>
              <p className="text-xs text-muted-foreground">All data stays on your device</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button onClick={handleEnableTracking} className="w-full py-6 rounded-xl">
            <Bell className="w-5 h-5 mr-2" />
            Enable Daily Tracking
          </Button>
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="w-full">
            Maybe Later
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
