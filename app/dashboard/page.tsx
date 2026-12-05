"use client"

import { useState } from "react"
import { SentimentGraph } from "@/components/sentiment-graph"
import { CompanySelector } from "@/components/company-selector"
import { SentimentSummary } from "@/components/sentiment-summary"
import { RecentNews } from "@/components/recent-news"
import mockData from "@/data/mock.json"

export default function DashboardPage() {
  const [selectedCompany, setSelectedCompany] = useState("NVDA")

  // Get selected company data
  const company = mockData.companies.find((c) => c.id === selectedCompany)
  const sentimentData = mockData.sentimentTimeline[selectedCompany as keyof typeof mockData.sentimentTimeline] || []

  // Calculate summary metrics
  const avgSentiment = sentimentData.reduce((sum, point) => sum + point.sentiment, 0) / sentimentData.length || 0
  const positiveCount = sentimentData.filter((point) => point.sentiment > 0.3).length
  const negativeCount = sentimentData.filter((point) => point.sentiment < -0.3).length
  const trendDirection =
    sentimentData.length > 1
      ? sentimentData[sentimentData.length - 1].sentiment > sentimentData[sentimentData.length - 2].sentiment
        ? "up"
        : "down"
      : "neutral"

  if (!company) {
    return (
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <p className="text-primary-text/70">Company not found</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-6">
          {/* Left: Company Selector */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-4 sticky top-24">
              <CompanySelector
                companies={mockData.companies}
                selectedCompany={selectedCompany}
                onCompanySelect={setSelectedCompany}
              />
            </div>
          </div>

          {/* Right: Main Content */}
          <div className="flex-1 space-y-6">
            {/* Sentiment Graph */}
            <SentimentGraph data={sentimentData} ticker={company.ticker} companyName={company.name} />

            {/* Bottom Section: Sentiment Summary + Recent News */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SentimentSummary
                ticker={company.ticker}
                avgSentiment={avgSentiment}
                positiveCount={positiveCount}
                negativeCount={negativeCount}
                trendDirection={trendDirection as "up" | "down" | "neutral"}
                correlationScore={0.72} // Mock correlation score
              />

              <RecentNews news={mockData.news} ticker={company.ticker} />
            </div>
          </div>
        </div>

        {/* Chatbot Placeholder */}
        <div className="fixed bottom-6 right-6">
          <button className="bg-primary-accent hover:bg-primary-accent/80 text-primary-text p-4 rounded-full shadow-lg transition-colors">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
