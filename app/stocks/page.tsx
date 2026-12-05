"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, TrendingUp, TrendingDown, BarChart3 } from "lucide-react"
import { cn, getSentimentColor, getSentimentLabel } from "@/lib/utils"
import mockData from "@/data/mock.json"

export default function StocksPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCompanies = mockData.companies.filter(
    (company) =>
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.ticker.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-primary-text">Stocks</h1>
            <p className="text-primary-text/70 mt-1">Monitor sentiment across all tracked companies</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary-text/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stocks..."
              className="w-full pl-10 pr-4 py-2 bg-primary-panel border border-primary-accent/30 rounded-md text-sm text-primary-text placeholder-primary-text/50 focus:outline-none focus:ring-2 focus:ring-primary-accent focus:border-transparent"
            />
          </div>
        </div>

        {/* Stocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => {
            const sentimentColor = getSentimentColor(company.sentimentScore)
            const sentimentLabel = getSentimentLabel(company.sentimentScore)

            return (
              <Link
                key={company.id}
                href={`/stock/${company.ticker}`}
                className="block bg-primary-panel rounded-lg border border-primary-accent/20 p-6 hover:border-primary-accent/40 transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-primary-text group-hover:text-primary-accent transition-colors">
                      {company.ticker}
                    </h3>
                    <p className="text-sm text-primary-text/70 line-clamp-1">{company.name}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {company.sentimentScore > 0 ? (
                      <TrendingUp className="h-4 w-4 text-sentiment-positive" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-sentiment-negative" />
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-primary-text/70">Sentiment</span>
                    <div className="flex items-center space-x-2">
                      <span className={cn("text-sm font-medium", sentimentColor)}>
                        {(company.sentimentScore * 100).toFixed(1)}%
                      </span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded-full text-xs font-medium",
                          company.sentimentScore > 0.3
                            ? "bg-sentiment-positive/20 text-sentiment-positive"
                            : company.sentimentScore < -0.3
                              ? "bg-sentiment-negative/20 text-sentiment-negative"
                              : "bg-sentiment-neutral/20 text-sentiment-neutral",
                        )}
                      >
                        {sentimentLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-primary-text/70">Market Cap</span>
                    <span className="text-sm text-primary-text">{company.marketCap}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-primary-text/70">Sector</span>
                    <span className="text-sm text-primary-text">{company.sector}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-primary-accent/20">
                  <div className="flex items-center justify-between text-xs text-primary-text/50">
                    <span>IPO: {new Date(company.ipoDate).getFullYear()}</span>
                    <div className="flex items-center space-x-1">
                      <BarChart3 className="h-3 w-3" />
                      <span>View Details</span>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {filteredCompanies.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-8">
              <Search className="h-12 w-12 text-primary-text/30 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-primary-text mb-2">No stocks found</h3>
              <p className="text-primary-text/70">Try adjusting your search query.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
