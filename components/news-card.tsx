"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, ExternalLink } from "lucide-react"
import { cn, formatDate, getSentimentColor } from "@/lib/utils"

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

interface NewsCardProps {
  news: NewsItem
  className?: string
}

export function NewsCard({ news, className }: NewsCardProps) {
  const sentimentColor = getSentimentColor(
    news.sentiment === "positive" ? 0.5 : news.sentiment === "negative" ? -0.5 : 0,
  )

  return (
    <Link
      href={`/news/${news.id}`}
      className={cn(
        "block bg-primary-panel rounded-lg border border-primary-accent/20 overflow-hidden hover:border-primary-accent/40 transition-all duration-200 group",
        className,
      )}
    >
      {/* Thumbnail */}
      <div className="relative h-32 overflow-hidden">
        <Image
          src={news.thumbnail || "/placeholder.svg"}
          alt={news.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute top-2 right-2">
          <span
            className={cn(
              "px-2 py-1 rounded-full text-xs font-medium",
              news.sentiment === "positive"
                ? "bg-sentiment-positive/20 text-sentiment-positive"
                : news.sentiment === "negative"
                  ? "bg-sentiment-negative/20 text-sentiment-negative"
                  : "bg-sentiment-neutral/20 text-sentiment-neutral",
            )}
          >
            {news.sentiment}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-xs font-medium text-primary-accent">{news.ticker}</span>
          <span className="text-xs text-primary-text/50">•</span>
          <span className="text-xs text-primary-text/50">{news.source}</span>
        </div>

        <h3 className="font-semibold text-primary-text mb-2 line-clamp-2 group-hover:text-primary-accent transition-colors">
          {news.title}
        </h3>

        <p className="text-sm text-primary-text/70 mb-3 line-clamp-2">{news.excerpt}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1 text-xs text-primary-text/50">
            <Clock className="h-3 w-3" />
            <span>{formatDate(news.date)}</span>
          </div>
          <ExternalLink className="h-3 w-3 text-primary-text/50 group-hover:text-primary-accent transition-colors" />
        </div>
      </div>
    </Link>
  )
}
