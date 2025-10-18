"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronRight, Sparkles, BarChart3, FileText } from "lucide-react"

interface OnboardingProps {
  onComplete: () => void
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0)

  const steps = [
    {
      icon: Sparkles,
      title: "Manage All Your Brand Deals",
      description: "Keep track of every opportunity from first contact to payment in one beautiful pipeline.",
    },
    {
      icon: BarChart3,
      title: "Never Miss a Deadline",
      description: "Stay organized with checklists, timelines, and reminders for each partnership.",
    },
    {
      icon: FileText,
      title: "Professional Proposals in Seconds",
      description: "Generate polished proposals that help you close deals faster and look more professional.",
    },
  ]

  const currentStep = steps[step]
  const Icon = currentStep.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
      <Card className="max-w-lg w-full p-8 md:p-12 shadow-xl">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-8 h-8 text-primary" />
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-bold text-balance">{currentStep.title}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">{currentStep.description}</p>
          </div>

          <div className="flex gap-2 pt-4">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all ${index === step ? "w-8 bg-primary" : "w-1.5 bg-muted"}`}
              />
            ))}
          </div>

          <div className="flex gap-3 pt-4 w-full">
            {step < steps.length - 1 ? (
              <>
                <Button variant="outline" onClick={onComplete} className="flex-1 bg-transparent">
                  Skip
                </Button>
                <Button onClick={() => setStep(step + 1)} className="flex-1">
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </>
            ) : (
              <Button onClick={onComplete} className="w-full" size="lg">
                Get Started
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
