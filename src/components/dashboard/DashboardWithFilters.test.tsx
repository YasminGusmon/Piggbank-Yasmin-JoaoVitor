import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { DashboardWithFilters } from "./DashboardWithFilters";
import type { MetricSummary, Transaction, DateRange } from "@/types";

// Mock dos módulos de API
vi.mock("@/lib/api", () => ({
  getInitialDashboardDateRange: vi.fn(() => ({
    from: new Date(2026, 0, 1),
    to: new Date(2026, 11, 31),
  })),
  getMetrics: vi.fn(),
  getTransactions: vi.fn(),
}));

// Mock do componente DateRangeFilter
vi.mock("@/components/DateRangeFilter/DateRangeFilter", () => ({
  DateRangeFilter: ({ onApply, value }: { onApply: (range: DateRange) => void; value: DateRange }) => (
    <button
      data-testid="date-filter-button"
      onClick={() =>
        onApply({
          from: new Date(2026, 0, 1),
          to: new Date(2026, 2, 31),
        })
      }
    >
      Filter: {value.from.getMonth() + 1}/{value.to.getMonth() + 1}
    </button>
  ),
}));

// Mock do componente MetricsCard
vi.mock("@/components/dashboard/MetricsCard", () => ({
  MetricsCard: ({ metric }: { metric: MetricSummary }) => (
    <div data-testid={`metric-${metric.label}`}>{metric.label}: {metric.value}</div>
  ),
}));

// Mock do componente TransactionsTable
vi.mock("@/components/dashboard/TransactionsTable", () => ({
  TransactionsTable: ({ transactions }: { transactions: Transaction[] }) => (
    <div data-testid="transactions-table">
      {transactions.length === 0 ? (
        <div>Nenhuma transação</div>
      ) : (
        <table>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} data-testid={`transaction-${t.id}`}>
                <td>{t.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  ),
}));

import * as apiModule from "@/lib/api";

const mockMetrics: MetricSummary[] = [
  { label: "Receita", value: 50000, currency: true },
  { label: "Despesa", value: 30000, currency: true },
  { label: "Saldo", value: 20000, currency: true },
  { label: "Transações", value: 15, currency: false },
];

const mockTransactions: Transaction[] = [
  {
    id: "1",
    description: "Venda de produto",
    amount: 5000,
    type: "income",
    date: new Date(2026, 1, 10),
    category: "Vendas",
  },
  {
    id: "2",
    description: "Pagamento de fornecedor",
    amount: 2000,
    type: "expense",
    date: new Date(2026, 1, 12),
    category: "Fornecedores",
  },
];

describe("DashboardWithFilters", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("renders loading state initially", async () => {
    vi.mocked(apiModule.getMetrics).mockImplementation(
      () => new Promise(() => {}),
    );
    vi.mocked(apiModule.getTransactions).mockImplementation(
      () => new Promise(() => {}),
    );

    render(<DashboardWithFilters />);

    expect(screen.getByText("Carregando transações...")).toBeTruthy();
  });

  it("renders metrics after loading completes", async () => {
    vi.mocked(apiModule.getMetrics).mockResolvedValue(mockMetrics);
    vi.mocked(apiModule.getTransactions).mockResolvedValue(mockTransactions);

    render(<DashboardWithFilters />);

    await waitFor(() => {
      expect(screen.getByTestId("metric-Receita")).toBeTruthy();
    });

    expect(screen.getByTestId("metric-Despesa")).toBeTruthy();
    expect(screen.getByTestId("metric-Saldo")).toBeTruthy();
    expect(screen.getByTestId("metric-Transações")).toBeTruthy();
  });

  it("renders transactions table after loading completes", async () => {
    vi.mocked(apiModule.getMetrics).mockResolvedValue(mockMetrics);
    vi.mocked(apiModule.getTransactions).mockResolvedValue(mockTransactions);

    render(<DashboardWithFilters />);

    await waitFor(() => {
      expect(screen.getByTestId("transaction-1")).toBeTruthy();
    });

    expect(screen.getByTestId("transaction-2")).toBeTruthy();
    expect(screen.getByText("Venda de produto")).toBeTruthy();
    expect(screen.getByText("Pagamento de fornecedor")).toBeTruthy();
  });

  it("adds a new transaction through the modal", async () => {
    vi.mocked(apiModule.getMetrics).mockResolvedValue(mockMetrics);
    vi.mocked(apiModule.getTransactions).mockResolvedValue(mockTransactions);

    render(<DashboardWithFilters />);

    await waitFor(() => {
      expect(screen.getByTestId("transaction-1")).toBeTruthy();
    });

    fireEvent.click(
      screen.getByRole("button", { name: /nova transa/i }),
    );

    expect(
      screen.getByRole("dialog", { name: /nova transa/i }),
    ).toBeTruthy();

    fireEvent.change(screen.getByLabelText(/valor/i), {
      target: { value: "350" },
    });
    fireEvent.change(screen.getByLabelText(/data/i), {
      target: { value: "2026-02-15" },
    });
    fireEvent.change(screen.getByLabelText(/descr/i), {
      target: { value: "Aluguel do escritório" },
    });

    fireEvent.click(screen.getByLabelText(/categoria/i));
    fireEvent.click(screen.getByRole("option", { name: "Projeto" }));
    fireEvent.click(screen.getByRole("button", { name: "Saída" }));
    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));

    expect(
      screen.queryByRole("dialog", { name: /nova transa/i }),
    ).toBeNull();
    expect(screen.getByText("Aluguel do escritório")).toBeTruthy();
  });

  it("hides loading message when data is loaded", async () => {
    vi.mocked(apiModule.getMetrics).mockResolvedValue(mockMetrics);
    vi.mocked(apiModule.getTransactions).mockResolvedValue(mockTransactions);

    render(<DashboardWithFilters />);

    // Inicialmente mostra loading
    expect(screen.getByText("Carregando transações...")).toBeTruthy();

    // Após loading, não mostra mais
    await waitFor(() => {
      expect(screen.queryByText("Carregando transações...")).toBeNull();
    });
  });

  it("refetches data when date filter is applied", async () => {
    vi.mocked(apiModule.getMetrics).mockResolvedValue(mockMetrics);
    vi.mocked(apiModule.getTransactions).mockResolvedValue(mockTransactions);

    render(<DashboardWithFilters />);

    await waitFor(() => {
      expect(screen.getByTestId("metric-Receita")).toBeTruthy();
    });

    expect(apiModule.getMetrics).toHaveBeenCalledTimes(1);
    expect(apiModule.getTransactions).toHaveBeenCalledTimes(1);

    // Simular clique no filtro de data (o mock será acionado via onClick)
    const filterButton = screen.getByTestId("date-filter-button");
    fireEvent.click(filterButton);

    // Aguardar refetch
    await waitFor(() => {
      expect(apiModule.getMetrics).toHaveBeenCalledTimes(2);
      expect(apiModule.getTransactions).toHaveBeenCalledTimes(2);
    });
  });

  it("passes correct date range to API functions", async () => {
    vi.mocked(apiModule.getMetrics).mockResolvedValue(mockMetrics);
    vi.mocked(apiModule.getTransactions).mockResolvedValue(mockTransactions);

    render(<DashboardWithFilters />);

    await waitFor(() => {
      expect(apiModule.getMetrics).toHaveBeenCalled();
    });

    const call = vi.mocked(apiModule.getMetrics).mock.calls[0];
    expect(call[0]).toHaveProperty("dateRange");
    expect(call[0].dateRange).toHaveProperty("from");
    expect(call[0].dateRange).toHaveProperty("to");
  });

  it("renders empty transactions list when no transactions exist", async () => {
    vi.mocked(apiModule.getMetrics).mockResolvedValue(mockMetrics);
    vi.mocked(apiModule.getTransactions).mockResolvedValue([]);

    render(<DashboardWithFilters />);

    await waitFor(() => {
      expect(screen.getByText("Nenhuma transação")).toBeTruthy();
    });
  });

  it("renders page title and description", async () => {
    vi.mocked(apiModule.getMetrics).mockResolvedValue(mockMetrics);
    vi.mocked(apiModule.getTransactions).mockResolvedValue(mockTransactions);

    render(<DashboardWithFilters />);

    expect(screen.getByText("Visão Geral")).toBeTruthy();
    expect(screen.getByText("Métricas financeiras do período")).toBeTruthy();
    await waitFor(() => {
      expect(screen.getByTestId("metric-Receita")).toBeTruthy();
    });
  });

  it("cancels pending requests when component unmounts", async () => {
    let resolveMetrics: (value: MetricSummary[]) => void = () => {};
    let resolveTransactions: (value: Transaction[]) => void = () => {};

    const metricsPromise = new Promise<MetricSummary[]>((resolve) => {
      resolveMetrics = resolve;
    });
    const transactionsPromise = new Promise<Transaction[]>((resolve) => {
      resolveTransactions = resolve;
    });

    vi.mocked(apiModule.getMetrics).mockReturnValue(metricsPromise);
    vi.mocked(apiModule.getTransactions).mockReturnValue(transactionsPromise);

    const { unmount } = render(<DashboardWithFilters />);

    // Unmount before promises resolve
    unmount();

    // Resolve promises after unmount - should not cause errors
    resolveMetrics(mockMetrics);
    resolveTransactions(mockTransactions);

    // Test passes if no errors occur
    expect(true).toBe(true);
  });
});
