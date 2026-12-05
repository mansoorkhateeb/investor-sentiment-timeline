# 📈 Investor Sentiment Timeline

> See how the market *feels* about a company — track investor sentiment for IPOs and listed stocks over time, alongside the news that moved it.

Investor Sentiment Timeline is a financial dashboard that plots sentiment scores for companies on an interactive timeline, summarises whether the mood is positive, neutral or negative, and surfaces a personalised news feed based on the industries you care about.

<p align="left">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-14-black?logo=next.js">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white">
  <img alt="shadcn/ui" src="https://img.shields.io/badge/shadcn%2Fui-Radix-000000">
  <img alt="Recharts" src="https://img.shields.io/badge/Charts-Recharts-22B5BF">
  <img alt="Jest" src="https://img.shields.io/badge/Tests-Jest-C21325?logo=jest&logoColor=white">
</p>

---

## ✨ Features

- **📊 Sentiment timeline** — interactive Recharts graph of each company's sentiment score over time
- **🧭 Sentiment summary** — at-a-glance positive / neutral / negative verdict with a score
- **🏢 Company pages** — `/stock/[ticker]` deep-dive with history, sector, market cap and IPO date
- **📰 Personalised news feed** — articles filtered by the industries chosen during onboarding
- **🔎 Search & company selector** — jump to any tracked ticker
- **👋 Onboarding flow** — pick your industries/interests on first visit
- **🌗 Dark / light mode** — via `next-themes`
- **♿ Accessible UI** — built on Radix primitives with keyboard navigation

## 🖥️ Pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/onboarding` | Choose industries and interests |
| `/dashboard` | Sentiment overview and timeline for selected companies |
| `/stocks` | Browse all tracked companies |
| `/stock/[ticker]` | Company sentiment deep-dive |
| `/feed` | Personalised news feed |
| `/news/[id]` | Single news article |
| `/profile` | User preferences |
| `/docs` | In-app documentation |

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **UI:** Tailwind CSS, shadcn/ui (Radix UI), Lucide icons, Sonner toasts
- **Charts:** Recharts
- **Forms:** React Hook Form + Zod
- **Testing:** Jest + React Testing Library

## 📁 Project Structure

```
investor-sentiment-timeline/
├── app/                 # App Router pages (dashboard, feed, stock/[ticker], …)
├── components/
│   ├── sentiment-graph.tsx     # Timeline chart
│   ├── sentiment-summary.tsx   # Positive / neutral / negative card
│   ├── company-selector.tsx
│   ├── news-card.tsx, recent-news.tsx
│   ├── navbar.tsx, sidebar.tsx, search-bar.tsx
│   └── ui/                     # shadcn/ui components
├── data/mock.json       # Companies, sentiment history, news, industries
├── hooks/               # use-mobile, use-toast
├── lib/utils.ts
└── __tests__/           # Jest component tests
```

## 🚀 Getting Started

**Prerequisites:** Node.js 18+

```bash
git clone https://github.com/mansoorkhateeb/investor-sentiment-timeline.git
cd investor-sentiment-timeline
npm install
npm run dev
```

Open **http://localhost:3000**.

### Other scripts

```bash
npm run build     # production build
npm start         # serve the production build
npm run lint      # lint
npm test          # run component tests (Jest)
```

## 🗂️ Data

The app currently runs on **mock data** in [`data/mock.json`](data/mock.json):

- `companies` — ticker, name, sector, market cap, IPO date, current sentiment and score (e.g. NVDA, TSLA, AAPL)
- per-ticker sentiment history used by the timeline chart
- `news` — articles tagged by company and industry
- `industries` — options shown during onboarding

No API keys are needed to run it.

## 🗺️ Roadmap

- Connect live news and social sources and score them with an NLP sentiment model
- Add API routes (`app/api/sentiment/[ticker]`) to serve real data instead of mock JSON
- User accounts (e.g. Clerk) and saved watchlists
- Alerts when a company's sentiment flips

## 👥 Credits

Built at **HackMitten 2025**.
