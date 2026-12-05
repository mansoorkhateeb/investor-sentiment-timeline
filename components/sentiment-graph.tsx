"use client"

import { useState } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, TrendingDown } from "lucide-react"
import { cn, formatDate } from "@/lib/utils"

interface SentimentDataPoint {
  timestamp: string
  sentiment: number
  volume: number
}

interface SentimentGraphProps {
  data: SentimentDataPoint[]
  ticker: string
  companyName: string
}

const timeframes = [
  { label: "1D", value: "1d" },
  { label: "1W", value: "1w" },
  { label: "1M", value: "1m" },
  { label: "6M", value: "6m" },
  { label: "All", value: "all" },
]

export function SentimentGraph({ data, ticker, companyName }: SentimentGraphProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1w")

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-primary-panel border border-primary-accent/30 rounded-lg p-3 shadow-lg">
          <p className="text-sm text-primary-text/70 mb-1">{formatDate(label)}</p>
          <div className="flex items-center space-x-2">
            <div
              className={cn(
                "w-3 h-3 rounded-full",
                data.sentiment > 0.3
                  ? "bg-sentiment-positive"
                  : data.sentiment < -0.3
                    ? "bg-sentiment-negative"
                    : "bg-sentiment-neutral",
              )}
            />
            <span className="text-primary-text font-medium">Sentiment: {(data.sentiment * 100).toFixed(1)}%</span>
          </div>
          <p className="text-sm text-primary-text/70 mt-1">Volume: {data.volume.toLocaleString()}</p>
        </div>
      )
    }
    return null
  }

  // Calculate trend
  const currentSentiment = data[data.length - 1]?.sentiment || 0
  const previousSentiment = data[data.length - 2]?.sentiment || 0
  const trend = currentSentiment - previousSentiment
  const isPositiveTrend = trend > 0

  return (
    <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6 h-96">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div>
            <h2 className="text-xl font-semibold text-primary-text">{ticker}</h2>
            <p className="text-sm text-primary-text/70">{companyName}</p>
          </div>
          <div className="flex items-center space-x-1">
            {isPositiveTrend ? (
              <TrendingUp className="h-4 w-4 text-sentiment-positive" />
            ) : (
              <TrendingDown className="h-4 w-4 text-sentiment-negative" />
            )}
            <span
              className={cn(
                "text-sm font-medium",
                isPositiveTrend ? "text-sentiment-positive" : "text-sentiment-negative",
              )}
            >
              {isPositiveTrend ? "+" : ""}
              {(trend * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Timeframe Controls */}
        <div className="flex items-center space-x-1 bg-primary-dark rounded-lg p-1">
          {timeframes.map((timeframe) => (
            <button
              key={timeframe.value}
              onClick={() => setSelectedTimeframe(timeframe.value)}
              className={cn(
                "px-3 py-1 text-sm font-medium rounded-md transition-colors",
                selectedTimeframe === timeframe.value
                  ? "bg-primary-accent text-primary-text"
                  : "text-primary-text/70 hover:text-primary-text hover:bg-primary-accent/20",
              )}
            >
              {timeframe.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#715A5A" opacity={0.3} />
            <XAxis
              dataKey="timestamp"
              tickFormatter={(value) => new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              stroke="#D3DAD9"
              fontSize={12}
              opacity={0.7}
            />
            <YAxis
              domain={[-1, 1]}
              tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
              stroke="#D3DAD9"
              fontSize={12}
              opacity={0.7}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="sentiment"
              stroke="#00A86B"
              strokeWidth={2}
              dot={{ fill: "#00A86B", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: "#00A86B", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
