"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, User, HelpCircle, Menu, X } from "lucide-react"
import { DarkModeToggle } from "./dark-mode-toggle"
import { SearchBar } from "./search-bar"

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-card/80 backdrop-blur-sm border-b border-border">
      <div className="flex items-center justify-between h-full px-4">
        {/* Left: Logo and App Name */}
        <div className="flex items-center space-x-3">
          <button
            className="lg:hidden p-2 rounded-md hover:bg-accent/20 transition-colors focus-visible:focus"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link
            href="/dashboard"
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity focus-visible:focus rounded-md"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-sentiment-positive to-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm" aria-hidden="true">
                IST
              </span>
            </div>
            <span className="font-semibold text-lg text-foreground hidden sm:block">Investor Sentiment Timeline</span>
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-md mx-4 hidden md:block">
          <SearchBar />
        </div>

        {/* Right: Profile, Dark Mode Toggle, Help */}
        <div className="flex items-center space-x-3">
          <button
            className="p-2 rounded-md hover:bg-accent/20 transition-colors md:hidden focus-visible:focus"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            className="p-2 rounded-md hover:bg-accent/20 transition-colors focus-visible:focus"
            aria-label="Help and support"
          >
            <HelpCircle className="h-5 w-5" />
          </button>

          <DarkModeToggle />

          {/* TODO: Replace with Clerk user button */}
          <Link
            href="/profile"
            className="flex items-center space-x-2 p-2 rounded-md hover:bg-accent/20 transition-colors focus-visible:focus"
            aria-label="User profile"
          >
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <User className="h-4 w-4" />
            </div>
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-3 border-t border-border">
        <SearchBar />
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-background/80 backdrop-blur-sm z-40">
          <div className="bg-card border-r border-border w-64 h-full p-4">
            <nav className="space-y-2">
              <Link
                href="/dashboard"
                className="block px-3 py-2 rounded-md text-foreground hover:bg-accent/20 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/feed"
                className="block px-3 py-2 rounded-md text-foreground hover:bg-accent/20 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Feed
              </Link>
              <Link
                href="/stocks"
                className="block px-3 py-2 rounded-md text-foreground hover:bg-accent/20 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Stocks
              </Link>
              <Link
                href="/profile"
                className="block px-3 py-2 rounded-md text-foreground hover:bg-accent/20 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Profile
              </Link>
            </nav>
          </div>
        </div>
      )}
    </nav>
  )
}
