import { describe, expect, it, vi, afterEach } from "vitest"
import { fireEvent, render, screen, cleanup } from "@testing-library/react"
import type { DateRange } from "@/types"

vi.mock("@/components/ui/calendar", () => ({
  Calendar: ({ onSelect }: { onSelect: (range: { from?: Date; to?: Date }) => void }) => (
    <div>
      <button
        type="button"
        data-testid="mock-calendar"
        onClick={() =>
          onSelect({
            from: new Date(2026, 3, 10),
            to: new Date(2026, 3, 10),
          })
        }
      >
        mock calendar
      </button>
      <button
        type="button"
        data-testid="mock-calendar-future"
        onClick={() =>
          onSelect({
            from: new Date(2027, 3, 10),
            to: new Date(2027, 3, 10),
          })
        }
      >
        mock future calendar
      </button>
      <button
        type="button"
        data-testid="mock-calendar-over-max"
        onClick={() =>
          onSelect({
            from: new Date(2025, 3, 10),
            to: new Date(2026, 4, 11),
          })
        }
      >
        mock over max calendar
      </button>
    </div>
  ),
}))

import { DateRangeFilter } from "@/components/DateRangeFilter/DateRangeFilter"

afterEach(() => {
  cleanup()
})

describe("DateRangeFilter", () => {

  it("renders the selected date interval", () => {
    const range: DateRange = {
      from: new Date(2026, 3, 1),
      to: new Date(2026, 3, 15),
    }

    render(
      <DateRangeFilter
        value={range}
        onApply={vi.fn()}
      />
    )

    const button = screen.getByRole("button", {
      name: /01\/04\/2026 — 15\/04\/2026/,
    })

    expect(button).toBeTruthy()
  })

  it("keeps current value visible while popover is open", () => {
    const range: DateRange = {
      from: new Date(2026, 3, 1),
      to: new Date(2026, 3, 15),
    }

    render(<DateRangeFilter value={range} onApply={vi.fn()} />)

    const trigger = screen.getByRole("button", {
      name: /01\/04\/2026 — 15\/04\/2026/,
    })

    fireEvent.click(trigger)

    expect(
      screen.getByRole("button", {
        name: /01\/04\/2026 — 15\/04\/2026/,
      }),
    ).toBeTruthy()
  })

  it("allows a single-day range", () => {
    const invalidRange: DateRange = {
      from: new Date(2026, 3, 10),
      to: new Date(2026, 3, 10),
    }

    render(
      <DateRangeFilter
        value={invalidRange}
        onApply={vi.fn()}
      />
    )

    const trigger = screen.getByRole("button", {
      name: /10\/04\/2026 — 10\/04\/2026/,
    })
    fireEvent.click(trigger)

    const applyButton = screen.getByRole("button", { name: /aplicar/i })
    expect(applyButton).toBeEnabled()
  })

  it("allows selecting a single day and applies it as a one-day range", () => {
    const onApply = vi.fn()
    const currentRange: DateRange = {
      from: new Date(2026, 3, 1),
      to: new Date(2026, 3, 15),
    }

    render(<DateRangeFilter value={currentRange} onApply={onApply} />)

    const trigger = screen.getByRole("button", {
      name: /01\/04\/2026 — 15\/04\/2026/,
    })
    fireEvent.click(trigger)

    const calendarButton = screen.getByTestId("mock-calendar")
    fireEvent.click(calendarButton)

    const applyButton = screen.getByRole("button", { name: /aplicar/i })
    expect(applyButton).toBeEnabled()

    fireEvent.click(applyButton)

    expect(onApply).toHaveBeenCalledWith({
      from: new Date(2026, 3, 10),
      to: new Date(2026, 3, 10),
    })
  })

  it("validates future dates and disables apply", () => {
    const currentRange: DateRange = {
      from: new Date(2026, 3, 1),
      to: new Date(2026, 3, 15),
    }

    render(<DateRangeFilter value={currentRange} onApply={vi.fn()} />)

    const trigger = screen.getByRole("button", {
      name: /01\/04\/2026 — 15\/04\/2026/,
    })

    fireEvent.click(trigger)

    fireEvent.click(screen.getByTestId("mock-calendar-future"))

    const applyButton = screen.getByRole("button", { name: /aplicar/i })
    expect(applyButton).toBeDisabled()
    expect(
      screen.getByText(/Intervalo não pode incluir datas futuras/),
    ).toBeTruthy()
  })

  it("validates 12-month limit and disables apply", () => {
    const currentRange: DateRange = {
      from: new Date(2026, 3, 1),
      to: new Date(2026, 3, 15),
    }

    render(<DateRangeFilter value={currentRange} onApply={vi.fn()} />)

    const trigger = screen.getByRole("button", {
      name: /01\/04\/2026 — 15\/04\/2026/,
    })

    fireEvent.click(trigger)

    fireEvent.click(screen.getByTestId("mock-calendar-over-max"))

    const applyButton = screen.getByRole("button", { name: /aplicar/i })
    expect(applyButton).toBeDisabled()
    expect(
      screen.getByText(/Intervalo não pode ultrapassar 12 meses/),
    ).toBeTruthy()
  })

  it("shows validation and disables apply when range is inverted", () => {
    const invalidRange: DateRange = {
      from: new Date(2026, 3, 11),
      to: new Date(2026, 3, 10),
    }

    render(
      <DateRangeFilter
        value={invalidRange}
        onApply={vi.fn()}
      />
    )

    const trigger = screen.getByRole("button", {
      name: /11\/04\/2026.*10\/04\/2026/,
    })
    fireEvent.click(trigger)

    const applyButton = screen.getByRole("button", { name: /aplicar/i })
    expect(applyButton).toBeDisabled()
  })
})
