"use client"

import { useState, useMemo } from "react"
import { Filter, Grid, List } from "lucide-react"
import { NewsCard } from "@/components/news-card"
import { cn } from "@/lib/utils"
import mockData from "@/data/mock.json"

type ViewMode = "grid" | "list"
type SentimentFilter = "all" | "positive" | "negative" | "neutral"

export default function FeedPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const [sentimentFilter, setSentimentFilter] = useState<SentimentFilter>("all")
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([])

  // Filter news based on selected criteria
  const filteredNews = useMemo(() => {
    let filtered = [...mockData.news]

    // Filter by sentiment
    if (sentimentFilter !== "all") {
      filtered = filtered.filter((item) => item.sentiment === sentimentFilter)
    }

    // Filter by industries (simplified - in real app would match company sectors)
    if (selectedIndustries.length > 0) {
      // For demo purposes, assume all news items are tech-related
      filtered = filtered.filter(() => selectedIndustries.includes("tech"))
    }

    return filtered
  }, [sentimentFilter, selectedIndustries])

  const toggleIndustry = (industryId: string) => {
    setSelectedIndustries((prev) =>
      prev.includes(industryId) ? prev.filter((id) => id !== industryId) : [...prev, industryId],
    )
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-primary-text">News Feed</h1>
            <p className="text-primary-text/70 mt-1">Personalized news based on your interests</p>
          </div>

          {/* View Controls */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 bg-primary-panel rounded-lg p-1 border border-primary-accent/20">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  viewMode === "grid"
                    ? "bg-primary-accent text-primary-text"
                    : "text-primary-text/70 hover:text-primary-text hover:bg-primary-accent/20",
                )}
                aria-label="Grid view"
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  viewMode === "list"
                    ? "bg-primary-accent text-primary-text"
                    : "text-primary-text/70 hover:text-primary-text hover:bg-primary-accent/20",
                )}
                aria-label="List view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-4 sticky top-24">
              <div className="flex items-center space-x-2 mb-4">
                <Filter className="h-4 w-4 text-primary-text/70" />
                <h3 className="font-medium text-primary-text">Filters</h3>
              </div>

              {/* Sentiment Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-primary-text/70 mb-3">Sentiment</h4>
                <div className="space-y-2">
                  {[
                    { value: "all", label: "All News" },
                    { value: "positive", label: "Positive" },
                    { value: "negative", label: "Negative" },
                    { value: "neutral", label: "Neutral" },
                  ].map((option) => (
                    <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="sentiment"
                        value={option.value}
                        checked={sentimentFilter === option.value}
                        onChange={(e) => setSentimentFilter(e.target.value as SentimentFilter)}
                        className="w-4 h-4 text-primary-accent bg-primary-dark border-primary-accent/30 focus:ring-primary-accent focus:ring-2"
                      />
                      <span className="text-sm text-primary-text">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Industry Filter */}
              <div>
                <h4 className="text-sm font-medium text-primary-text/70 mb-3">Industries</h4>
                <div className="space-y-2">
                  {mockData.industries.map((industry) => (
                    <label key={industry.id} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedIndustries.includes(industry.id)}
                        onChange={() => toggleIndustry(industry.id)}
                        className="w-4 h-4 text-primary-accent bg-primary-dark border-primary-accent/30 rounded focus:ring-primary-accent focus:ring-2"
                      />
                      <span className="text-sm text-primary-text">{industry.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(sentimentFilter !== "all" || selectedIndustries.length > 0) && (
                <button
                  onClick={() => {
                    setSentimentFilter("all")
                    setSelectedIndustries([])
                  }}
                  className="w-full mt-4 px-3 py-2 text-sm bg-primary-accent/20 text-primary-text rounded-md hover:bg-primary-accent/30 transition-colors"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* News Content */}
          <div className="flex-1">
            {filteredNews.length > 0 ? (
              <div
                className={cn(
                  viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4",
                )}
              >
                {filteredNews.map((item) => (
                  <NewsCard key={item.id} news={item} className={viewMode === "list" ? "flex flex-row" : undefined} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-8">
                  <Filter className="h-12 w-12 text-primary-text/30 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-primary-text mb-2">No news found</h3>
                  <p className="text-primary-text/70">Try adjusting your filters to see more results.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
