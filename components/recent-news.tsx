"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { NewsCard } from "./news-card"

interface NewsItem {
  id: string
  title: string
  excerpt: string
  thumbnail: string
  date: string
  source: string
  ticker: string
  sentiment: string
}

interface RecentNewsProps {
  news: NewsItem[]
  ticker?: string
}

export function RecentNews({ news, ticker }: RecentNewsProps) {
  const [scrollPosition, setScrollPosition] = useState(0)
  const cardWidth = 280 // Width of each news card + gap
  const visibleCards = 4
  const maxScroll = Math.max(0, (news.length - visibleCards) * cardWidth)

  const scrollLeft = () => {
    setScrollPosition((prev) => Math.max(0, prev - cardWidth))
  }

  const scrollRight = () => {
    setScrollPosition((prev) => Math.min(maxScroll, prev + cardWidth))
  }

  // Filter news by ticker if provided
  const filteredNews = ticker ? news.filter((item) => item.ticker === ticker) : news

  return (
    <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-primary-text">Recent News {ticker && `for ${ticker}`}</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={scrollLeft}
            disabled={scrollPosition === 0}
            className="p-2 rounded-md hover:bg-primary-accent/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={scrollRight}
            disabled={scrollPosition >= maxScroll}
            className="p-2 rounded-md hover:bg-primary-accent/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div
          className="flex space-x-4 transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${scrollPosition}px)` }}
        >
          {filteredNews.map((item) => (
            <NewsCard key={item.id} news={item} className="flex-shrink-0 w-64" />
          ))}
        </div>
      </div>

      {filteredNews.length === 0 && (
        <div className="text-center py-8 text-primary-text/50">
          <p>No recent news available {ticker && `for ${ticker}`}</p>
        </div>
      )}
    </div>
  )
}
