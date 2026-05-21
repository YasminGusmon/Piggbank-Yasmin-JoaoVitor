"use client"

import { useEffect, useState } from "react"
import { DateRangeFilter } from "@/components/DateRangeFilter/DateRangeFilter"
import { MetricsCard } from "@/components/dashboard/MetricsCard"
import { TransactionsTable } from "@/components/dashboard/TransactionsTable"
import {
  getInitialDashboardDateRange,
  getMetrics,
  getTransactions,
} from "@/lib/api"
import type { MetricSummary, Transaction } from "@/types"

export function DashboardWithFilters() {
  const [dateRange, setDateRange] = useState(getInitialDashboardDateRange())
  const [metrics, setMetrics] = useState<MetricSummary[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function loadDashboardData() {
      setIsLoading(true)
      const [fetchedMetrics, fetchedTransactions] = await Promise.all([
        getMetrics({ dateRange }),
        getTransactions({ dateRange }),
      ])

      if (!isMounted) {
        return
      }

      setMetrics(fetchedMetrics)
      setTransactions(fetchedTransactions)
      setIsLoading(false)
    }

    loadDashboardData()

    return () => {
      isMounted = false
    }
  }, [dateRange])

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Visão Geral</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Métricas financeiras do período
          </p>
        </div>
        <DateRangeFilter value={dateRange} onApply={setDateRange} />
      </div>

      <div
        className={
          isLoading
            ? "grid grid-cols-1 gap-4 md:grid-cols-4 opacity-60"
            : "grid grid-cols-1 gap-4 md:grid-cols-4"
        }
      >
        {metrics.map((metric) => (
          <MetricsCard key={metric.label} metric={metric} />
        ))}
      </div>

      <div>
        <h2 className="mb-4 text-base font-medium text-foreground">
          Transações recentes
        </h2>
        {isLoading ? (
          <div className="rounded-lg border border-border bg-card p-8 text-center text-sm text-muted-foreground">
            Carregando transações...
          </div>
        ) : (
          <TransactionsTable transactions={transactions} />
        )}
      </div>
    </div>
  )
}
