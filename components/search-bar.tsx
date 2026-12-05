"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Search, X } from "lucide-react"
import { cn } from "@/lib/utils"
import mockData from "@/data/mock.json"

interface SearchResult {
  id: string
  ticker: string
  name: string
  type: "company"
}

export function SearchBar() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)

  // Search function
  const searchCompanies = (searchQuery: string): SearchResult[] => {
    if (!searchQuery.trim()) return []

    const filtered = mockData.companies.filter(
      (company) =>
        company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.ticker.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    return filtered.map((company) => ({
      id: company.id,
      ticker: company.ticker,
      name: company.name,
      type: "company" as const,
    }))
  }

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
    setResults(searchCompanies(value))
    setIsOpen(value.length > 0)
    setSelectedIndex(-1)
  }

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || results.length === 0) return

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev))
        break
      case "ArrowUp":
        e.preventDefault()
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1))
        break
      case "Enter":
        e.preventDefault()
        if (selectedIndex >= 0) {
          handleResultClick(results[selectedIndex])
        }
        break
      case "Escape":
        setIsOpen(false)
        setSelectedIndex(-1)
        inputRef.current?.blur()
        break
    }
  }

  // Handle result click
  const handleResultClick = (result: SearchResult) => {
    setQuery(`${result.ticker} - ${result.name}`)
    setIsOpen(false)
    setSelectedIndex(-1)
    // TODO: Navigate to stock page or update dashboard
    console.log("Selected:", result)
  }

  // Clear search
  const clearSearch = () => {
    setQuery("")
    setResults([])
    setIsOpen(false)
    setSelectedIndex(-1)
    inputRef.current?.focus()
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (resultsRef.current && !resultsRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSelectedIndex(-1)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={resultsRef}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary-text/50" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => query && setIsOpen(true)}
          placeholder="Search companies, tickers..."
          className="w-full pl-10 pr-10 py-2 bg-primary-dark border border-primary-accent/30 rounded-md text-sm text-primary-text placeholder-primary-text/50 focus:outline-none focus:ring-2 focus:ring-primary-accent focus:border-transparent transition-colors"
          aria-label="Search companies and tickers"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          role="combobox"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-primary-accent/20 rounded transition-colors"
            aria-label="Clear search"
          >
            <X className="h-3 w-3 text-primary-text/50" />
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-primary-panel border border-primary-accent/30 rounded-md shadow-lg max-h-60 overflow-y-auto z-50">
          <ul role="listbox" className="py-1">
            {results.map((result, index) => (
              <li
                key={result.id}
                role="option"
                aria-selected={index === selectedIndex}
                className={cn(
                  "px-4 py-2 cursor-pointer transition-colors",
                  index === selectedIndex
                    ? "bg-primary-accent text-primary-text"
                    : "text-primary-text/80 hover:bg-primary-accent/20",
                )}
                onClick={() => handleResultClick(result)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-medium">{result.ticker}</span>
                    <span className="ml-2 text-sm opacity-75">{result.name}</span>
                  </div>
                  <span className="text-xs opacity-50">Stock</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* No Results */}
      {isOpen && query && results.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-primary-panel border border-primary-accent/30 rounded-md shadow-lg z-50">
          <div className="px-4 py-3 text-sm text-primary-text/60">No companies found for "{query}"</div>
        </div>
      )}
    </div>
  )
}
