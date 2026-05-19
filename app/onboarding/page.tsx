"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { TrendingUp, ArrowRight, ArrowLeft, Check, BarChart3, Wallet, Target, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const steps = [
  {
    id: 1,
    title: "Welcome to NexTrade",
    description: "Your journey to becoming a confident crypto trader starts here. Let's set up your account.",
    icon: TrendingUp,
  },
  {
    id: 2,
    title: "What's your experience level?",
    description: "Help us personalize your trading experience.",
    icon: BarChart3,
    options: [
      { id: "beginner", label: "Beginner", description: "New to crypto trading" },
      { id: "intermediate", label: "Intermediate", description: "Some trading experience" },
      { id: "advanced", label: "Advanced", description: "Experienced trader" },
    ]
  },
  {
    id: 3,
    title: "What interests you most?",
    description: "Select all that apply to customize your dashboard.",
    icon: Target,
    options: [
      { id: "day-trading", label: "Day Trading", description: "Short-term trades" },
      { id: "swing-trading", label: "Swing Trading", description: "Multi-day positions" },
      { id: "long-term", label: "Long-term Investing", description: "HODL strategy" },
      { id: "portfolio", label: "Portfolio Management", description: "Track and diversify" },
    ],
    multi: true
  },
  {
    id: 4,
    title: "Your Virtual Portfolio",
    description: "You're starting with $100,000 in virtual funds. Ready to begin?",
    icon: Wallet,
    summary: true
  },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [selections, setSelections] = useState<Record<number, string | string[]>>({})

  const step = steps[currentStep]
  const isLastStep = currentStep === steps.length - 1

  const handleSelect = (optionId: string) => {
    if (step.multi) {
      const current = (selections[currentStep] as string[]) || []
      if (current.includes(optionId)) {
        setSelections({ ...selections, [currentStep]: current.filter(id => id !== optionId) })
      } else {
        setSelections({ ...selections, [currentStep]: [...current, optionId] })
      }
    } else {
      setSelections({ ...selections, [currentStep]: optionId })
    }
  }

  const isSelected = (optionId: string) => {
    const current = selections[currentStep]
    if (Array.isArray(current)) {
      return current.includes(optionId)
    }
    return current === optionId
  }

  const canContinue = () => {
    if (currentStep === 0) return true
    if (step.summary) return true
    const current = selections[currentStep]
    if (Array.isArray(current)) return current.length > 0
    return !!current
  }

  const handleNext = () => {
    if (isLastStep) {
      window.location.href = "/dashboard"
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[150px] -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[128px]" />

      <div className="relative w-full max-w-2xl px-4 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {steps.map((s, index) => (
              <div key={s.id} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                    index < currentStep
                      ? "bg-primary text-primary-foreground"
                      : index === currentStep
                      ? "bg-primary text-primary-foreground glow-sm-purple"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {index < currentStep ? <Check className="w-5 h-5" /> : s.id}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 w-16 sm:w-24 mx-2 rounded-full transition-all ${
                      index < currentStep ? "bg-primary" : "bg-secondary"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-2xl p-8"
          >
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 glow-sm-purple">
              <step.icon className="w-8 h-8 text-primary" />
            </div>

            {/* Title & Description */}
            <h1 className="text-2xl sm:text-3xl font-bold mb-3">{step.title}</h1>
            <p className="text-muted-foreground mb-8">{step.description}</p>

            {/* Options */}
            {step.options && (
              <div className="grid gap-3 mb-8">
                {step.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleSelect(option.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      isSelected(option.id)
                        ? "border-primary bg-primary/10 glow-sm-purple"
                        : "border-border bg-secondary/50 hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{option.label}</p>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected(option.id)
                            ? "border-primary bg-primary"
                            : "border-border"
                        }`}
                      >
                        {isSelected(option.id) && <Check className="w-4 h-4 text-primary-foreground" />}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Summary */}
            {step.summary && (
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <Wallet className="w-6 h-6 text-primary mb-2" />
                  <p className="text-sm text-muted-foreground">Starting Balance</p>
                  <p className="text-2xl font-bold font-trading">$100,000</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <Zap className="w-6 h-6 text-accent mb-2" />
                  <p className="text-sm text-muted-foreground">Available Assets</p>
                  <p className="text-2xl font-bold">150+</p>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={handleBack}
                className={currentStep === 0 ? "invisible" : ""}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canContinue()}
                className="bg-primary hover:bg-primary/90 text-primary-foreground glow-sm-purple"
              >
                {isLastStep ? "Start Trading" : "Continue"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
