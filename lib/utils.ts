import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date))
}

export function formatSentimentScore(score: number): string {
  return (score * 100).toFixed(1) + "%"
}

export function getSentimentColor(score: number): string {
  if (score > 0.3) return "sentiment-positive"
  if (score < -0.3) return "sentiment-negative"
  return "sentiment-neutral"
}

export function getSentimentLabel(score: number): string {
  if (score > 0.3) return "Positive"
  if (score < -0.3) return "Negative"
  return "Neutral"
}
