import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Clock, ExternalLink, Share2, Twitter, Facebook, Linkedin } from "lucide-react"
import { formatDate, cn } from "@/lib/utils"
import mockData from "@/data/mock.json"

interface NewsPageProps {
  params: {
    id: string
  }
}

export default function NewsPage({ params }: NewsPageProps) {
  const newsItem = mockData.news.find((item) => item.id === params.id)

  if (!newsItem) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-primary-dark">
      {/* Header */}
      <header className="bg-primary-panel border-b border-primary-accent/20">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link
            href="/feed"
            className="inline-flex items-center space-x-2 text-primary-text/70 hover:text-primary-text transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Feed</span>
          </Link>
        </div>
      </header>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-6 py-8">
        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <span className="px-3 py-1 bg-primary-accent/20 text-primary-accent text-sm font-medium rounded-full">
              {newsItem.ticker}
            </span>
            <span
              className={cn(
                "px-3 py-1 text-sm font-medium rounded-full",
                newsItem.sentiment === "positive"
                  ? "bg-sentiment-positive/20 text-sentiment-positive"
                  : newsItem.sentiment === "negative"
                    ? "bg-sentiment-negative/20 text-sentiment-negative"
                    : "bg-sentiment-neutral/20 text-sentiment-neutral",
              )}
            >
              {newsItem.sentiment}
            </span>
          </div>

          <h1 className="text-3xl font-bold text-primary-text mb-4 leading-tight">{newsItem.title}</h1>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4 text-sm text-primary-text/70">
              <span className="font-medium">{newsItem.source}</span>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{formatDate(newsItem.date)}</span>
              </div>
            </div>

            {/* Social Share Buttons */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-primary-text/70 mr-2">Share:</span>
              <button
                className="p-2 rounded-md hover:bg-primary-accent/20 transition-colors"
                aria-label="Share on Twitter"
              >
                <Twitter className="h-4 w-4 text-primary-text/70" />
              </button>
              <button
                className="p-2 rounded-md hover:bg-primary-accent/20 transition-colors"
                aria-label="Share on Facebook"
              >
                <Facebook className="h-4 w-4 text-primary-text/70" />
              </button>
              <button
                className="p-2 rounded-md hover:bg-primary-accent/20 transition-colors"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="h-4 w-4 text-primary-text/70" />
              </button>
              <button className="p-2 rounded-md hover:bg-primary-accent/20 transition-colors" aria-label="Copy link">
                <Share2 className="h-4 w-4 text-primary-text/70" />
              </button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative h-64 md:h-96 mb-8 rounded-lg overflow-hidden">
          <Image
            src={newsItem.thumbnail || "/placeholder.svg"}
            alt={newsItem.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Article Body */}
        <div className="prose prose-invert max-w-none">
          <p className="text-lg text-primary-text/80 mb-6 leading-relaxed">{newsItem.excerpt}</p>

          <div className="text-primary-text/70 leading-relaxed space-y-4">
            <p>
              This is where the full article content would be displayed. In a real application, this would contain the
              complete news article with proper formatting, images, and embedded content.
            </p>

            <p>
              The article would include detailed analysis of the {newsItem.ticker} situation, expert opinions, market
              reactions, and potential implications for investors. The sentiment analysis shown above reflects the
              overall tone of the article content.
            </p>

            <p>
              Additional paragraphs would continue here with comprehensive coverage of the topic, including quotes from
              industry experts, relevant statistics, and context about the broader market conditions affecting this
              particular stock or sector.
            </p>

            <blockquote className="border-l-4 border-primary-accent pl-4 italic text-primary-text/60">
              "This would be a relevant quote from the article or an industry expert providing additional insight into
              the situation."
            </blockquote>

            <p>
              The article would conclude with a summary of key takeaways and potential next steps or developments to
              watch for in the coming days or weeks.
            </p>
          </div>
        </div>

        {/* Article Footer */}
        <footer className="mt-12 pt-8 border-t border-primary-accent/20">
          <div className="flex items-center justify-between">
            <div className="text-sm text-primary-text/70">
              <p>Published by {newsItem.source}</p>
              <p>Last updated: {formatDate(newsItem.date)}</p>
            </div>

            <Link
              href={`/stock/${newsItem.ticker}`}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-accent text-primary-text rounded-md hover:bg-primary-accent/80 transition-colors"
            >
              <span>View {newsItem.ticker} Details</span>
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </footer>
      </article>

      {/* Related Articles */}
      <section className="max-w-4xl mx-auto px-6 py-8 border-t border-primary-accent/20">
        <h2 className="text-xl font-bold text-primary-text mb-6">Related Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockData.news
            .filter((item) => item.id !== newsItem.id && item.ticker === newsItem.ticker)
            .slice(0, 2)
            .map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className="block bg-primary-panel rounded-lg border border-primary-accent/20 p-4 hover:border-primary-accent/40 transition-colors"
              >
                <h3 className="font-medium text-primary-text mb-2 line-clamp-2">{item.title}</h3>
                <p className="text-sm text-primary-text/70 mb-2 line-clamp-2">{item.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-primary-text/50">
                  <span>{item.source}</span>
                  <span>{formatDate(item.date)}</span>
                </div>
              </Link>
            ))}
        </div>
      </section>
    </div>
  )
}
