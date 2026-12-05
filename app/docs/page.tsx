import { Book, ExternalLink, Code, Zap, Shield, BarChart3 } from "lucide-react"

export default function DocsPage() {
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-primary-text mb-2">Documentation</h1>
          <p className="text-primary-text/70">
            Learn how to make the most of Investor Sentiment Timeline's features and capabilities.
          </p>
        </div>

        {/* Quick Start */}
        <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6 mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Zap className="h-5 w-5 text-primary-accent" />
            <h2 className="text-xl font-semibold text-primary-text">Quick Start Guide</h2>
          </div>
          <div className="space-y-4 text-primary-text/70">
            <p>Get up and running with Investor Sentiment Timeline in just a few steps:</p>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li>Complete the onboarding process to select your industry interests</li>
              <li>Explore the dashboard to see real-time sentiment analysis</li>
              <li>Use the company selector to focus on specific stocks</li>
              <li>Browse the news feed for personalized market updates</li>
              <li>Set up notification preferences in your profile</li>
            </ol>
          </div>
        </div>

        {/* Feature Documentation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {[
            {
              icon: BarChart3,
              title: "Dashboard Analytics",
              description: "Learn how to interpret sentiment graphs, timeframe controls, and trend indicators.",
            },
            {
              icon: Book,
              title: "News Feed",
              description: "Discover how to filter news by sentiment, industry, and customize your feed preferences.",
            },
            {
              icon: Shield,
              title: "Data Sources",
              description: "Understand our data collection methods, sentiment scoring, and reliability metrics.",
            },
            {
              icon: Code,
              title: "API Access",
              description: "Integrate sentiment data into your own applications with our REST API (Pro plan).",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6 hover:border-primary-accent/40 transition-colors"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2 bg-primary-accent/20 rounded-lg">
                  <item.icon className="h-5 w-5 text-primary-accent" />
                </div>
                <h3 className="font-semibold text-primary-text">{item.title}</h3>
              </div>
              <p className="text-primary-text/70 mb-4">{item.description}</p>
              <button className="inline-flex items-center space-x-1 text-primary-accent hover:text-primary-accent/80 transition-colors">
                <span>Learn more</span>
                <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6">
          <h2 className="text-xl font-semibold text-primary-text mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                question: "How is sentiment score calculated?",
                answer:
                  "Our sentiment analysis uses advanced natural language processing to analyze news articles, social media mentions, and market data. Scores range from -1 (very negative) to +1 (very positive), with 0 being neutral.",
              },
              {
                question: "How often is data updated?",
                answer:
                  "Sentiment data is updated in real-time as new information becomes available. News articles are processed within minutes of publication, and sentiment scores are recalculated continuously.",
              },
              {
                question: "Can I track private companies?",
                answer:
                  "Currently, we focus on publicly traded companies and IPOs. Private company sentiment analysis is available for enterprise customers with custom data sources.",
              },
              {
                question: "What data sources do you use?",
                answer:
                  "We aggregate data from major financial news outlets, social media platforms, SEC filings, and verified market data providers to ensure comprehensive and accurate sentiment analysis.",
              },
            ].map((faq, index) => (
              <div key={index} className="border-b border-primary-accent/20 pb-4 last:border-b-0">
                <h3 className="font-medium text-primary-text mb-2">{faq.question}</h3>
                <p className="text-primary-text/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
