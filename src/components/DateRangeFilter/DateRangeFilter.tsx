"use client"

import { useState } from "react"
import { format } from "date-fns"

import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"

import { Button } from "@/components/ui/button"
import { CalendarIcon } from "lucide-react"
import {
  exceedsMaxRange,
  isDateInFuture,
  isValidDateRange,
} from "@/lib/date"

import type { DateRange, PartialDateRange } from "@/types"
import type { DateRange as DayPickerDateRange } from "react-day-picker"

type DateRangeFilterProps = {
  value: DateRange
  onApply: (range: DateRange) => void
}

export function DateRangeFilter({
  value,
  onApply,
}: DateRangeFilterProps) {
  const [isOpen, setIsOpen] = useState(false)

  const [tempRange, setTempRange] = useState<PartialDateRange>(value)

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)

    if (open) {
      setTempRange(value)
    }
  }

  const displayRange = value

  const selectedDateRange: DateRange | undefined =
    tempRange.from && tempRange.to
      ? { from: tempRange.from, to: tempRange.to }
      : undefined

  const selectedRange: DayPickerDateRange | undefined =
    tempRange.from || tempRange.to
      ? { from: tempRange.from, to: tempRange.to }
      : undefined

  const isRangeInvalid =
    !!selectedDateRange && !isValidDateRange(selectedDateRange)
  const isRangeInFuture =
    !!selectedDateRange &&
    (isDateInFuture(selectedDateRange.from) ||
      isDateInFuture(selectedDateRange.to))
  const isRangeTooLarge =
    !!selectedDateRange && exceedsMaxRange(selectedDateRange)

  const isValidSelection =
    !!selectedDateRange &&
    !isRangeInvalid &&
    !isRangeInFuture &&
    !isRangeTooLarge

  const formattedLabel =
    displayRange?.from && displayRange?.to
      ? `${format(displayRange.from, "dd/MM/yyyy")} — ${format(
          displayRange.to,
          "dd/MM/yyyy"
        )}`
      : "-- — --"

  const handleApply = () => {
    if (selectedDateRange && isValidSelection) {
      onApply(selectedDateRange)
      setIsOpen(false)
    }
  }

  const handleClear = () => {
    setTempRange({ from: undefined, to: undefined })
  }

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger className="w-full">
        <div className="group/button inline-flex shrink-0 items-center justify-center rounded-lg border bg-background hover:bg-muted h-8 px-2.5 gap-2">
          <CalendarIcon className="size-4" />
          <span>{formattedLabel}</span>
        </div>
      </PopoverTrigger>

      <PopoverContent>
        <Calendar
          mode="range"
          selected={selectedRange}
          onSelect={(range) =>
            setTempRange(range ?? { from: undefined, to: undefined })
          }
        />

        {isRangeInvalid && <p>Intervalo inválido</p>}
        {isRangeInFuture && (
          <p>Intervalo não pode incluir datas futuras</p>
        )}
        {isRangeTooLarge && (
          <p>Intervalo não pode ultrapassar 12 meses</p>
        )}

        <div className="flex gap-2 mt-3">
          <Button variant="outline" onClick={handleClear}>
            Limpar
          </Button>

          <Button disabled={!isValidSelection} onClick={handleApply}>
            Aplicar
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
