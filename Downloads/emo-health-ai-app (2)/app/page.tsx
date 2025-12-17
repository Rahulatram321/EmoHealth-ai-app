"use client"

import { useState } from "react"
import { HeroScreen } from "@/components/hero-screen"
import { PermissionScreen } from "@/components/permission-screen"
import { ScanningScreen } from "@/components/scanning-screen"
import { LoadingScreen } from "@/components/loading-screen"
import { ResultsDashboard } from "@/components/results-dashboard"

export type AppScreen = "hero" | "permission" | "scanning" | "loading" | "results"

export interface ScanResults {
  stressIndex: number
  energyScore: number
  burnoutLevel: "Low" | "Moderate" | "High"
}

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("hero")
  const [scanResults, setScanResults] = useState<ScanResults | null>(null)

  const handleStartScan = () => {
    setCurrentScreen("permission")
  }

  const handlePermissionGranted = () => {
    setCurrentScreen("scanning")
  }

  const handleScanComplete = () => {
    setCurrentScreen("loading")
    // Generate mock results after loading
    setTimeout(() => {
      const results: ScanResults = {
        stressIndex: Math.floor(Math.random() * 40) + 35, // 35-75 range
        energyScore: Math.floor(Math.random() * 30) + 45, // 45-75 range
        burnoutLevel: Math.random() > 0.6 ? "Moderate" : Math.random() > 0.3 ? "Low" : "High",
      }
      setScanResults(results)
      setCurrentScreen("results")
    }, 2000)
  }

  const handleNewScan = () => {
    setScanResults(null)
    setCurrentScreen("scanning")
  }

  const handleHowItWorks = () => {
    const element = document.getElementById("how-it-works")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl animate-float" />
        <div
          className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl animate-float"
          style={{ animationDelay: "-3s" }}
        />
        <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl animate-breathe" />
      </div>

      {currentScreen === "hero" && <HeroScreen onStartScan={handleStartScan} onHowItWorks={handleHowItWorks} />}
      {currentScreen === "permission" && <PermissionScreen onAllow={handlePermissionGranted} />}
      {currentScreen === "scanning" && <ScanningScreen onComplete={handleScanComplete} />}
      {currentScreen === "loading" && <LoadingScreen />}
      {currentScreen === "results" && scanResults && (
        <ResultsDashboard results={scanResults} onNewScan={handleNewScan} />
      )}
    </main>
  )
}
