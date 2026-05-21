import { describe, it, expect } from "vitest"
import {
  getInitialDashboardDateRange,
  getTransactions,
  getMetrics,
} from "./api"
import { mockTransactions } from "@/data/mock"
import type { DateRange, Transaction } from "@/types"

describe("getTransactions with dateRange filtering", () => {
  it("starts the dashboard on a populated range", async () => {
    const result = await getTransactions({
      dateRange: getInitialDashboardDateRange(),
    })

    expect(result.length).toBeGreaterThan(0)
  })

  it("filters transactions by date range", async () => {
    const range: DateRange = {
      from: new Date(2026, 3, 1),
      to: new Date(2026, 3, 8),
    }
    const result = await getTransactions({ dateRange: range })
    
    // Should include transactions within range
    expect(result.some((t) => t.id === "2")).toBe(true)
    
    // Should exclude transactions outside range
    expect(result.some((t) => t.id === "8")).toBe(false)
  })

  it("filters transactions with exact date boundaries (inclusive)", async () => {
    const range: DateRange = {
      from: new Date(2026, 3, 3),
      to: new Date(2026, 3, 3),
    }
    const result = await getTransactions({ dateRange: range })
    
    // Should include transaction on exact date
    expect(result.some((t) => t.id === "4")).toBe(true)
    expect(result.length).toBeGreaterThan(0)
  })

  it("includes same-day transactions with time component when to is midnight", async () => {
    const testTransaction: Transaction = {
      id: "time-transaction",
      description: "Same-day with time",
      amount: 1200,
      type: "income",
      date: new Date(2026, 3, 3, 15, 0),
      category: "Teste",
    }

    mockTransactions.push(testTransaction)

    try {
      const range: DateRange = {
        from: new Date(2026, 3, 3),
        to: new Date(2026, 3, 3),
      }

      const result = await getTransactions({ dateRange: range })

      expect(result.some((t) => t.id === "time-transaction")).toBe(true)
    } finally {
      mockTransactions.pop()
    }
  })

  it("returns empty array when no transactions match range", async () => {
    const range: DateRange = {
      from: new Date(2030, 0, 1),
      to: new Date(2030, 11, 31),
    }
    const result = await getTransactions({ dateRange: range })
    
    expect(result).toEqual([])
  })

  it("metrics are computed from filtered transactions", async () => {
    const range: DateRange = {
      from: new Date(2026, 3, 1),
      to: new Date(2026, 3, 10),
    }
    const metrics = await getMetrics({ dateRange: range })
    
    const faturamento = metrics.find((m) => m.label === "Faturamento")
    expect(faturamento).toBeDefined()
    expect(faturamento!.value).toBeGreaterThan(0)
  })
})
