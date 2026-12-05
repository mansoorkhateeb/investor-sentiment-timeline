"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import mockData from "@/data/mock.json"

export default function OnboardingPage() {
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([])
  const [currentStep, setCurrentStep] = useState(1)
  const router = useRouter()

  const toggleIndustry = (industryId: string) => {
    setSelectedIndustries((prev) =>
      prev.includes(industryId) ? prev.filter((id) => id !== industryId) : [...prev, industryId],
    )
  }

  const handleContinue = () => {
    if (currentStep === 1) {
      setCurrentStep(2)
    } else {
      // Save preferences and redirect to dashboard
      console.log("Selected industries:", selectedIndustries)
      router.push("/dashboard")
    }
  }

  const canContinue = currentStep === 1 || selectedIndustries.length > 0

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 mb-6 text-primary-text/70 hover:text-primary-text transition-colors"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-sentiment-positive to-primary-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">IST</span>
            </div>
            <span className="font-semibold">Investor Sentiment Timeline</span>
          </Link>

          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="flex items-center space-x-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                  currentStep >= 1 ? "bg-primary-accent text-primary-text" : "bg-primary-panel text-primary-text/50",
                )}
              >
                {currentStep > 1 ? <Check className="h-4 w-4" /> : "1"}
              </div>
              <span className={cn("text-sm", currentStep >= 1 ? "text-primary-text" : "text-primary-text/50")}>
                Welcome
              </span>
            </div>

            <div className="w-12 h-0.5 bg-primary-accent/30" />

            <div className="flex items-center space-x-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                  currentStep >= 2 ? "bg-primary-accent text-primary-text" : "bg-primary-panel text-primary-text/50",
                )}
              >
                2
              </div>
              <span className={cn("text-sm", currentStep >= 2 ? "text-primary-text" : "text-primary-text/50")}>
                Preferences
              </span>
            </div>
          </div>
        </div>

        {/* Step 1: Welcome */}
        {currentStep === 1 && (
          <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-8 text-center">
            <h1 className="text-3xl font-bold text-primary-text mb-4">Welcome to Investor Sentiment Timeline</h1>
            <p className="text-lg text-primary-text/70 mb-8 leading-relaxed">
              Get ready to make smarter investment decisions with real-time sentiment analysis, comprehensive market
              insights, and personalized news feeds tailored to your interests.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-accent/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="font-semibold text-primary-text mb-2">Real-Time Analytics</h3>
                <p className="text-sm text-primary-text/70">Track sentiment changes as they happen</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary-accent/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📰</span>
                </div>
                <h3 className="font-semibold text-primary-text mb-2">Curated News</h3>
                <p className="text-sm text-primary-text/70">Stay updated with relevant market news</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary-accent/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="font-semibold text-primary-text mb-2">Personalized Insights</h3>
                <p className="text-sm text-primary-text/70">Get insights tailored to your portfolio</p>
              </div>
            </div>

            <button
              onClick={handleContinue}
              className="inline-flex items-center space-x-2 px-8 py-3 bg-primary-accent text-primary-text rounded-lg hover:bg-primary-accent/80 transition-colors font-medium"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Step 2: Industry Selection */}
        {currentStep === 2 && (
          <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-primary-text mb-4">Choose Your Industry Interests</h2>
              <p className="text-primary-text/70">
                Select the industries you're most interested in to personalize your news feed and sentiment analysis.
                You can always change these later.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {mockData.industries.map((industry) => {
                const isSelected = selectedIndustries.includes(industry.id)
                return (
                  <button
                    key={industry.id}
                    onClick={() => toggleIndustry(industry.id)}
                    className={cn(
                      "flex items-center space-x-4 p-4 rounded-lg border transition-all duration-200",
                      isSelected
                        ? "bg-primary-accent/20 border-primary-accent text-primary-text shadow-sm"
                        : "bg-primary-dark border-primary-accent/30 text-primary-text/70 hover:text-primary-text hover:border-primary-accent/50 hover:bg-primary-accent/10",
                    )}
                  >
                    <div className="text-2xl">{industry.icon}</div>
                    <div className="flex-1 text-left">
                      <h3 className="font-medium">{industry.name}</h3>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 bg-primary-accent rounded-full flex items-center justify-center">
                        <Check className="h-3 w-3 text-primary-text" />
                      </div>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-6 py-2 text-primary-text/70 hover:text-primary-text transition-colors"
              >
                Back
              </button>

              <div className="flex items-center space-x-4">
                <span className="text-sm text-primary-text/70">
                  {selectedIndustries.length} of {mockData.industries.length} selected
                </span>
                <button
                  onClick={handleContinue}
                  disabled={!canContinue}
                  className={cn(
                    "inline-flex items-center space-x-2 px-8 py-3 rounded-lg font-medium transition-colors",
                    canContinue
                      ? "bg-primary-accent text-primary-text hover:bg-primary-accent/80"
                      : "bg-primary-panel border border-primary-accent/30 text-primary-text/50 cursor-not-allowed",
                  )}
                >
                  <span>Continue to Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Skip Option */}
        <div className="text-center mt-6">
          <Link href="/dashboard" className="text-sm text-primary-text/70 hover:text-primary-text transition-colors">
            Skip setup and go to dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
