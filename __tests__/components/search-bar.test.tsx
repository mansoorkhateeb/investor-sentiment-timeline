import { render, screen, fireEvent } from "@testing-library/react"
import { SearchBar } from "@/components/search-bar"
import jest from "jest"

// Mock the mock data
jest.mock("@/data/mock.json", () => ({
  companies: [
    {
      id: "NVDA",
      ticker: "NVDA",
      name: "NVIDIA Corporation",
    },
    {
      id: "TSLA",
      ticker: "TSLA",
      name: "Tesla Inc",
    },
  ],
}))

describe("SearchBar", () => {
  it("renders search input with correct placeholder", () => {
    render(<SearchBar />)
    const searchInput = screen.getByPlaceholderText(/search companies, tickers/i)
    expect(searchInput).toBeInTheDocument()
  })

  it("shows search results when typing", () => {
    render(<SearchBar />)
    const searchInput = screen.getByPlaceholderText(/search companies, tickers/i)

    fireEvent.change(searchInput, { target: { value: "NVDA" } })

    expect(screen.getByText("NVIDIA Corporation")).toBeInTheDocument()
  })

  it("clears search when clear button is clicked", () => {
    render(<SearchBar />)
    const searchInput = screen.getByPlaceholderText(/search companies, tickers/i)

    fireEvent.change(searchInput, { target: { value: "NVDA" } })

    const clearButton = screen.getByLabelText(/clear search/i)
    fireEvent.click(clearButton)

    expect(searchInput).toHaveValue("")
  })

  it("handles keyboard navigation", () => {
    render(<SearchBar />)
    const searchInput = screen.getByPlaceholderText(/search companies, tickers/i)

    fireEvent.change(searchInput, { target: { value: "N" } })
    fireEvent.keyDown(searchInput, { key: "ArrowDown" })
    fireEvent.keyDown(searchInput, { key: "Enter" })

    // Should select the first result
    expect(searchInput.value).toContain("NVDA")
  })
})
