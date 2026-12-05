import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Building2, Calendar, DollarSign, Users } from "lucide-react"
import { SentimentGraph } from "@/components/sentiment-graph"
import { SentimentSummary } from "@/components/sentiment-summary"
import { RecentNews } from "@/components/recent-news"
import { formatDate } from "@/lib/utils"
import mockData from "@/data/mock.json"

interface StockPageProps {
  params: {
    ticker: string
  }
}

export default function StockPage({ params }: StockPageProps) {
  const ticker = params.ticker.toUpperCase()
  const company = mockData.companies.find((c) => c.ticker === ticker)
  const sentimentData = mockData.sentimentTimeline[ticker as keyof typeof mockData.sentimentTimeline] || []

  if (!company) {
    notFound()
  }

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

  return (
    <div className="min-h-screen bg-primary-dark">
      {/* Header */}
      <header className="bg-primary-panel border-b border-primary-accent/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/stocks"
              className="inline-flex items-center space-x-2 text-primary-text/70 hover:text-primary-text transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Stocks</span>
            </Link>

            <Link
              href={`/dashboard?ticker=${ticker}`}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-accent text-primary-text rounded-md hover:bg-primary-accent/80 transition-colors"
            >
              <span>View in Dashboard</span>
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Company Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-primary-text mb-2">{company.name}</h1>
              <div className="flex items-center space-x-4 text-primary-text/70">
                <span className="text-lg font-medium">{company.ticker}</span>
                <span>•</span>
                <span>{company.sector}</span>
              </div>
            </div>
          </div>

          {/* Company Fundamentals */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-4">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="h-4 w-4 text-primary-text/50" />
                <span className="text-sm text-primary-text/70">Market Cap</span>
              </div>
              <span className="text-xl font-semibold text-primary-text">{company.marketCap}</span>
            </div>

            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Calendar className="h-4 w-4 text-primary-text/50" />
                <span className="text-sm text-primary-text/70">IPO Date</span>
              </div>
              <span className="text-xl font-semibold text-primary-text">{formatDate(company.ipoDate)}</span>
            </div>

            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Building2 className="h-4 w-4 text-primary-text/50" />
                <span className="text-sm text-primary-text/70">Sector</span>
              </div>
              <span className="text-xl font-semibold text-primary-text">{company.sector}</span>
            </div>

            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="h-4 w-4 text-primary-text/50" />
                <span className="text-sm text-primary-text/70">Sentiment</span>
              </div>
              <span className="text-xl font-semibold text-sentiment-positive">
                {(company.sentimentScore * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Sentiment Graph */}
          <SentimentGraph data={sentimentData} ticker={company.ticker} companyName={company.name} />

          {/* Bottom Section: Sentiment Summary + Recent News */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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

          {/* Additional Analysis Section */}
          <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6">
            <h3 className="text-lg font-semibold text-primary-text mb-4">Analysis Overview</h3>
            <div className="prose prose-invert max-w-none">
              <p className="text-primary-text/70 leading-relaxed">
                {company.ticker} has shown {company.sentimentScore > 0 ? "positive" : "negative"} sentiment trends based
                on recent market analysis and news coverage. The company operates in the {company.sector} sector and has
                been publicly traded since {new Date(company.ipoDate).getFullYear()}.
              </p>
              <p className="text-primary-text/70 leading-relaxed mt-4">
                Current market sentiment analysis indicates{" "}
                {company.sentimentScore > 0.3
                  ? "strong investor confidence"
                  : company.sentimentScore < -0.3
                    ? "cautious investor sentiment"
                    : "neutral market positioning"}{" "}
                with a sentiment score of {(company.sentimentScore * 100).toFixed(1)}%. This analysis is based on recent
                news coverage, social media mentions, and market activity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
