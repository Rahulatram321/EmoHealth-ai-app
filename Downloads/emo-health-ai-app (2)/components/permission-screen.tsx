"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Camera, Mic, Shield, Lock } from "lucide-react"

interface PermissionScreenProps {
  onAllow: () => void
}

export function PermissionScreen({ onAllow }: PermissionScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md border-0 shadow-2xl shadow-primary/10 bg-card/80 backdrop-blur-sm">
        <CardContent className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 animate-breathe">
              <Shield className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Permission Required</h2>
            <p className="text-muted-foreground">
              To scan your emotional state, we need access to your camera and microphone.
            </p>
          </div>

          {/* Permission Items */}
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Camera className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Camera Access</h3>
                <p className="text-sm text-muted-foreground">
                  Used to analyze facial expressions and micro-movements in real-time.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Mic className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Microphone Access</h3>
                <p className="text-sm text-muted-foreground">
                  Used to detect voice patterns and breathing rhythm for analysis.
                </p>
              </div>
            </div>
          </div>

          {/* Privacy Reassurance */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-accent/5 border border-accent/20 mb-8">
            <Lock className="w-5 h-5 text-accent shrink-0" />
            <p className="text-sm text-muted-foreground">
              Your scan is processed securely.{" "}
              <strong className="text-foreground">No raw video or audio is saved.</strong>
            </p>
          </div>

          {/* CTA */}
          <Button
            onClick={onAllow}
            size="lg"
            className="w-full py-6 text-base rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
          >
            Allow & Continue
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
