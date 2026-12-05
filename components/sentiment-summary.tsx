"use client"

import { TrendingUp, TrendingDown, BarChart3, Activity } from "lucide-react"
import { cn } from "@/lib/utils"

interface SentimentSummaryProps {
  ticker: string
  avgSentiment: number
  positiveCount: number
  negativeCount: number
  trendDirection: "up" | "down" | "neutral"
  correlationScore: number
}

export function SentimentSummary({
  ticker,
  avgSentiment,
  positiveCount,
  negativeCount,
  trendDirection,
  correlationScore,
}: SentimentSummaryProps) {
  const totalMentions = positiveCount + negativeCount
  const positivePercentage = totalMentions > 0 ? (positiveCount / totalMentions) * 100 : 0

  return (
    <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-primary-text">Sentiment Analysis</h3>
        <div className="flex items-center space-x-1">
          {trendDirection === "up" ? (
            <TrendingUp className="h-4 w-4 text-sentiment-positive" />
          ) : trendDirection === "down" ? (
            <TrendingDown className="h-4 w-4 text-sentiment-negative" />
          ) : (
            <Activity className="h-4 w-4 text-sentiment-neutral" />
          )}
          <span className="text-sm text-primary-text/70 capitalize">{trendDirection} trend</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Average Sentiment */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4 text-primary-text/50" />
            <span className="text-sm text-primary-text/70">Avg Sentiment</span>
          </div>
          <div className="flex items-baseline space-x-1">
            <span
              className={cn(
                "text-2xl font-bold",
                avgSentiment > 0.3
                  ? "text-sentiment-positive"
                  : avgSentiment < -0.3
                    ? "text-sentiment-negative"
                    : "text-sentiment-neutral",
              )}
            >
              {(avgSentiment * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Positive/Negative Ratio */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Activity className="h-4 w-4 text-primary-text/50" />
            <span className="text-sm text-primary-text/70">Positive Ratio</span>
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold text-sentiment-positive">{positivePercentage.toFixed(1)}%</span>
          </div>
        </div>

        {/* Mention Counts */}
        <div className="space-y-2">
          <span className="text-sm text-primary-text/70">Mentions</span>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-sentiment-positive rounded-full" />
              <span className="text-sm text-primary-text">{positiveCount}</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-sentiment-negative rounded-full" />
              <span className="text-sm text-primary-text">{negativeCount}</span>
            </div>
          </div>
        </div>

        {/* Correlation Score */}
        <div className="space-y-2">
          <span className="text-sm text-primary-text/70">Correlation</span>
          <div className="flex items-baseline space-x-1">
            <span
              className={cn(
                "text-lg font-semibold",
                correlationScore > 0.5
                  ? "text-sentiment-positive"
                  : correlationScore < -0.5
                    ? "text-sentiment-negative"
                    : "text-sentiment-neutral",
              )}
            >
              {correlationScore > 0 ? "+" : ""}
              {correlationScore.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Sentiment Sparkline Placeholder */}
      <div className="mt-4 pt-4 border-t border-primary-accent/20">
        <div className="flex items-center justify-between">
          <span className="text-sm text-primary-text/70">7-day trend</span>
          <div className="flex items-center space-x-1">
            {/* Simple sparkline representation */}
            {[0.2, 0.4, 0.3, 0.6, 0.5, 0.7, 0.8].map((value, index) => (
              <div
                key={index}
                className="w-1 bg-sentiment-positive rounded-full"
                style={{ height: `${Math.max(value * 20, 4)}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
