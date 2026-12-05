import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Investor Sentiment Timeline",
    template: "%s | Investor Sentiment Timeline",
  },
  description:
    "Visualize investor sentiment for IPOs with real-time analytics and insights. Make smarter investment decisions with comprehensive sentiment analysis.",
  keywords: [
    "investor sentiment",
    "IPO analysis",
    "financial analytics",
    "stock market",
    "sentiment analysis",
    "investment tools",
  ],
  authors: [{ name: "Investor Sentiment Timeline Team" }],
  creator: "Investor Sentiment Timeline",
  publisher: "Investor Sentiment Timeline",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://investor-sentiment-timeline.vercel.app",
    title: "Investor Sentiment Timeline",
    description: "Visualize investor sentiment for IPOs with real-time analytics and insights",
    siteName: "Investor Sentiment Timeline",
  },
  twitter: {
    card: "summary_large_image",
    title: "Investor Sentiment Timeline",
    description: "Visualize investor sentiment for IPOs with real-time analytics and insights",
    creator: "@investor_sentiment",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#37353E" },
  ],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${montserrat.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true} disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
