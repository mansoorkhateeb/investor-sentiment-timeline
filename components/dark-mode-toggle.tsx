"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Sun, Moon, Monitor } from "lucide-react"
import { cn } from "@/lib/utils"

export function DarkModeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, themes } = useTheme()

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button className="p-2 rounded-md hover:bg-accent/20 transition-colors" aria-label="Toggle theme">
        <div className="h-5 w-5" />
      </button>
    )
  }

  const cycleTheme = () => {
    if (theme === "dark") {
      setTheme("light")
    } else if (theme === "light") {
      setTheme("system")
    } else {
      setTheme("dark")
    }
  }

  const getIcon = () => {
    switch (theme) {
      case "light":
        return <Sun className="h-5 w-5" />
      case "dark":
        return <Moon className="h-5 w-5" />
      case "system":
        return <Monitor className="h-5 w-5" />
      default:
        return <Moon className="h-5 w-5" />
    }
  }

  const getLabel = () => {
    switch (theme) {
      case "light":
        return "Switch to system theme"
      case "dark":
        return "Switch to light theme"
      case "system":
        return "Switch to dark theme"
      default:
        return "Toggle theme"
    }
  }

  return (
    <button
      onClick={cycleTheme}
      className={cn("p-2 rounded-md transition-colors focus-visible:focus", "hover:bg-accent/20 text-foreground")}
      aria-label={getLabel()}
      title={getLabel()}
    >
      {getIcon()}
    </button>
  )
}
