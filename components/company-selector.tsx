"use client"

import Image from "next/image"
import { cn, getSentimentColor, getSentimentLabel } from "@/lib/utils"

interface Company {
  id: string
  ticker: string
  name: string
  logo: string
  currentSentiment: string
  sentimentScore: number
}

interface CompanySelectorProps {
  companies: Company[]
  selectedCompany: string
  onCompanySelect: (companyId: string) => void
}

export function CompanySelector({ companies, selectedCompany, onCompanySelect }: CompanySelectorProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-primary-text/70 mb-3 px-2">Companies</h3>
      <div className="space-y-1">
        {companies.map((company) => {
          const isSelected = selectedCompany === company.id
          const sentimentColor = getSentimentColor(company.sentimentScore)
          const sentimentLabel = getSentimentLabel(company.sentimentScore)

          return (
            <button
              key={company.id}
              onClick={() => onCompanySelect(company.id)}
              className={cn(
                "w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 focus-visible:focus",
                isSelected
                  ? "bg-primary-accent text-primary-text shadow-sm"
                  : "text-primary-text/80 hover:text-primary-text hover:bg-primary-accent/20",
              )}
              aria-label={`Select ${company.name} (${company.ticker})`}
            >
              {/* Company Logo */}
              <div className="flex-shrink-0">
                <Image
                  src={company.logo || "/placeholder.svg"}
                  alt={`${company.name} logo`}
                  width={32}
                  height={32}
                  className="rounded-md"
                />
              </div>

              {/* Company Info */}
              <div className="flex-1 text-left min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-sm truncate">{company.ticker}</span>
                  <div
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
                  </div>
                </div>
                <p className="text-xs text-primary-text/60 truncate">{company.name}</p>
              </div>

              {/* Sentiment Score */}
              <div className="flex-shrink-0 text-right">
                <span className={cn("text-sm font-medium", sentimentColor)}>
                  {company.sentimentScore > 0 ? "+" : ""}
                  {(company.sentimentScore * 100).toFixed(0)}%
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
