import { endOfDay, isAfter, isBefore, startOfDay, subDays } from "date-fns";
import { mockTransactions } from "@/data/mock";
import { getDefaultDateRange } from "@/lib/date";
import { computeMetrics } from "@/lib/metrics";
import type {
  DashboardFilters,
  DateRange,
  MetricSummary,
  Transaction,
} from "@/types";

export function getInitialDashboardDateRange(): DateRange {
  const latestTransactionDate = mockTransactions.reduce<Date | undefined>(
    (latestDate, transaction) => {
      if (!latestDate || isAfter(transaction.date, latestDate)) {
        return transaction.date;
      }

      return latestDate;
    },
    undefined,
  );

  if (!latestTransactionDate) {
    return getDefaultDateRange();
  }

  return {
    from: startOfDay(subDays(latestTransactionDate, 30)),
    to: endOfDay(latestTransactionDate),
  };
}

export async function getTransactions(
  filters: DashboardFilters,
): Promise<Transaction[]> {

  const { dateRange } = filters;

  // Se não houver intervalo definido,
  // retorna todas as transações
  if (
    !dateRange ||
    !dateRange.from ||
    !dateRange.to
  ) {
    return mockTransactions;
  }

  const rangeStart = startOfDay(dateRange.from);
  const rangeEnd = endOfDay(dateRange.to);

  return mockTransactions.filter((transaction) => {
    const transactionDate = transaction.date;

    const beforeRangeStart =
      isBefore(transactionDate, rangeStart);

    const afterRangeEnd =
      isAfter(transactionDate, rangeEnd);

    return (
      !beforeRangeStart &&
      !afterRangeEnd
    );
  });
}

export async function getMetrics(
  filters: DashboardFilters,
): Promise<MetricSummary[]> {

  const transactions =
    await getTransactions(filters);

  return computeMetrics(transactions);
}
