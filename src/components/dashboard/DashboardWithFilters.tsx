"use client"

import { useEffect, useState } from "react"
import { PlusIcon } from "lucide-react"
import { DateRangeFilter } from "@/components/DateRangeFilter/DateRangeFilter"
import { MetricsCard } from "@/components/dashboard/MetricsCard"
import { TransactionsTable } from "@/components/dashboard/TransactionsTable"
import {
  ModalNovaTransacao,
  type NewTransactionFormData,
} from "@/components/modal-nova-transacao"
import { Button } from "@/components/ui/button"
import {
  getInitialDashboardDateRange,
  getMetrics,
  getTransactions,
} from "@/lib/api"
import { computeMetrics } from "@/lib/metrics"
import type { MetricSummary, Transaction } from "@/types"

function sortTransactionsByDate(transactions: Transaction[]) {
  return [...transactions].sort(
    (first, second) => second.date.getTime() - first.date.getTime()
  )
}

export function DashboardWithFilters() {
  const [dateRange, setDateRange] = useState(getInitialDashboardDateRange())
  const [metrics, setMetrics] = useState<MetricSummary[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isNewTransactionModalOpen, setIsNewTransactionModalOpen] =
    useState(false)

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

  function handleSaveTransaction(data: NewTransactionFormData) {
    const nextTransaction: Transaction = {
      id: `local-${Date.now()}`,
      description: data.description,
      amount: data.amount,
      type: data.type,
      date: data.date,
      category: data.category,
    }

    const nextTransactions = sortTransactionsByDate([
      nextTransaction,
      ...transactions,
    ])

    setTransactions(nextTransactions)
    setMetrics(computeMetrics(nextTransactions))
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Visão Geral</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Métricas financeiras do período
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Button
            type="button"
            onClick={() => setIsNewTransactionModalOpen(true)}
          >
            <PlusIcon data-icon="inline-start" className="size-4" />
            Nova Transação
          </Button>
          <DateRangeFilter value={dateRange} onApply={setDateRange} />
        </div>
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

      {isNewTransactionModalOpen ? (
        <ModalNovaTransacao
          isOpen={isNewTransactionModalOpen}
          onClose={() => setIsNewTransactionModalOpen(false)}
          onSave={handleSaveTransaction}
          defaultDate={dateRange.to}
        />
      ) : null}
    </div>
  )
}
