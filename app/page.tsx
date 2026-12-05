import Link from "next/link"
import { ArrowRight, BarChart3, TrendingUp, Shield, Zap, Users, Star } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-primary-dark">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-primary-panel/80 backdrop-blur-sm border-b border-primary-accent/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-sentiment-positive to-primary-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">IST</span>
              </div>
              <span className="font-semibold text-lg text-primary-text">Investor Sentiment Timeline</span>
            </div>

            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="px-4 py-2 text-primary-text/70 hover:text-primary-text transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/onboarding"
                className="px-4 py-2 bg-primary-accent text-primary-text rounded-md hover:bg-primary-accent/80 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-primary-text mb-6 leading-tight">
              Track Investor Sentiment with{" "}
              <span className="bg-gradient-to-r from-sentiment-positive to-primary-accent bg-clip-text text-transparent">
                Real-Time Analytics
              </span>
            </h1>
            <p className="text-xl text-primary-text/70 mb-8 leading-relaxed">
              Make smarter investment decisions with comprehensive sentiment analysis, real-time news tracking, and
              advanced market insights for IPOs and public companies.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <Link
                href="/onboarding"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-primary-accent text-primary-text rounded-lg hover:bg-primary-accent/80 transition-colors text-lg font-medium"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-primary-panel border border-primary-accent/30 text-primary-text rounded-lg hover:bg-primary-accent/20 transition-colors text-lg font-medium"
              >
                <BarChart3 className="h-5 w-5" />
                <span>View Demo</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-primary-panel/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-text mb-4">Powerful Features for Smart Investors</h2>
            <p className="text-xl text-primary-text/70">
              Everything you need to stay ahead of market sentiment and make informed decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Real-Time Sentiment Analysis",
                description:
                  "Track investor sentiment across news, social media, and market data with advanced AI-powered analysis.",
              },
              {
                icon: BarChart3,
                title: "Interactive Dashboards",
                description:
                  "Visualize sentiment trends with beautiful, interactive charts and customizable time ranges.",
              },
              {
                icon: Zap,
                title: "Instant Alerts",
                description: "Get notified immediately when sentiment shifts significantly for your tracked companies.",
              },
              {
                icon: Shield,
                title: "Reliable Data Sources",
                description: "Access curated news from trusted financial sources and verified market data providers.",
              },
              {
                icon: Users,
                title: "Industry Insights",
                description: "Filter and analyze sentiment by industry sectors to identify broader market trends.",
              },
              {
                icon: Star,
                title: "Personalized Feed",
                description: "Customize your news feed based on your investment interests and portfolio holdings.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6 hover:border-primary-accent/40 transition-colors"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-primary-accent/20 rounded-lg">
                    <feature.icon className="h-6 w-6 text-primary-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary-text">{feature.title}</h3>
                </div>
                <p className="text-primary-text/70 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-text mb-4">Trusted by Investment Professionals</h2>
            <p className="text-xl text-primary-text/70">See what our users are saying about their experience</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Portfolio Manager",
                company: "Apex Capital",
                content:
                  "The sentiment analysis has completely transformed how we evaluate IPO opportunities. The real-time insights are invaluable.",
                rating: 5,
              },
              {
                name: "Michael Rodriguez",
                role: "Investment Analyst",
                company: "Growth Ventures",
                content:
                  "Finally, a platform that aggregates sentiment data in a way that's actually actionable. The dashboard is incredibly intuitive.",
                rating: 5,
              },
              {
                name: "Emily Watson",
                role: "Fund Manager",
                company: "Strategic Investments",
                content:
                  "The industry filtering and personalized alerts have saved us countless hours of research. Highly recommend for any serious investor.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6 hover:border-primary-accent/40 transition-colors"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-sentiment-positive text-sentiment-positive" />
                  ))}
                </div>
                <p className="text-primary-text/70 mb-4 leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-primary-text">{testimonial.name}</p>
                  <p className="text-sm text-primary-text/60">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-primary-panel/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-text mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-primary-text/70">Choose the plan that fits your investment needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Free",
                price: "$0",
                period: "forever",
                features: ["5 tracked companies", "Basic sentiment analysis", "Daily news updates", "Email support"],
                cta: "Get Started",
                popular: false,
              },
              {
                name: "Pro",
                price: "$29",
                period: "per month",
                features: [
                  "Unlimited companies",
                  "Real-time sentiment alerts",
                  "Advanced analytics",
                  "Priority support",
                  "Custom dashboards",
                ],
                cta: "Start Free Trial",
                popular: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "contact us",
                features: [
                  "Everything in Pro",
                  "API access",
                  "Custom integrations",
                  "Dedicated support",
                  "White-label options",
                ],
                cta: "Contact Sales",
                popular: false,
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`bg-primary-panel rounded-lg border p-8 relative ${
                  plan.popular
                    ? "border-primary-accent shadow-lg scale-105"
                    : "border-primary-accent/20 hover:border-primary-accent/40"
                } transition-all`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-accent text-primary-text px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-primary-text mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-3xl font-bold text-primary-text">{plan.price}</span>
                    <span className="text-primary-text/70">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-sentiment-positive rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span className="text-primary-text/70">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/onboarding"
                  className={`block w-full text-center py-3 rounded-md font-medium transition-colors ${
                    plan.popular
                      ? "bg-primary-accent text-primary-text hover:bg-primary-accent/80"
                      : "bg-primary-dark border border-primary-accent/30 text-primary-text hover:bg-primary-accent/20"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-primary-text mb-4">Ready to Make Smarter Investment Decisions?</h2>
          <p className="text-xl text-primary-text/70 mb-8">
            Join thousands of investors who trust our sentiment analysis to guide their investment strategies.
          </p>
          <Link
            href="/onboarding"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-primary-accent text-primary-text rounded-lg hover:bg-primary-accent/80 transition-colors text-lg font-medium"
          >
            <span>Start Your Free Trial</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-panel border-t border-primary-accent/20 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-sentiment-positive to-primary-accent rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">IST</span>
                </div>
                <span className="font-semibold text-primary-text">Investor Sentiment Timeline</span>
              </div>
              <p className="text-primary-text/70">Advanced sentiment analysis for smarter investment decisions.</p>
            </div>

            <div>
              <h4 className="font-semibold text-primary-text mb-4">Product</h4>
              <ul className="space-y-2 text-primary-text/70">
                <li>
                  <Link href="/dashboard" className="hover:text-primary-text transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/feed" className="hover:text-primary-text transition-colors">
                    News Feed
                  </Link>
                </li>
                <li>
                  <Link href="/stocks" className="hover:text-primary-text transition-colors">
                    Stock Analysis
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-primary-text mb-4">Company</h4>
              <ul className="space-y-2 text-primary-text/70">
                <li>
                  <a href="#" className="hover:text-primary-text transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-text transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-text transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-primary-text mb-4">Legal</h4>
              <ul className="space-y-2 text-primary-text/70">
                <li>
                  <a href="#" className="hover:text-primary-text transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-text transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-text transition-colors">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-accent/20 mt-8 pt-8 text-center text-primary-text/70">
            <p>&copy; 2024 Investor Sentiment Timeline. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
