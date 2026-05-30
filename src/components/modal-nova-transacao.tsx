"use client"

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react"
import { format } from "date-fns"
import { CalendarIcon, ChevronDownIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export type NewTransactionFormData = {
  description: string
  amount: number
  category: string
  type: "income" | "expense"
  date: Date
}

type NewTransactionFormState = {
  description: string
  amount: string
  category: string
  type: "income" | "expense"
  date: string
}

type ModalNovaTransacaoProps = {
  isOpen: boolean
  onClose: () => void
  onSave: (data: NewTransactionFormData) => void
  defaultDate?: Date
}

const categoryOptions = [
  "Assinatura",
  "Projeto",
  "Serviços",
  "Infraestrutura",
  "Software",
  "RH",
  "Impostos",
  "Marketing",
]

function getInitialFormState(defaultDate?: Date): NewTransactionFormState {
  return {
    description: "",
    amount: "",
    category: "",
    type: "income",
    date: format(defaultDate ?? new Date(), "yyyy-MM-dd"),
  }
}

export function ModalNovaTransacao({
  isOpen,
  onClose,
  onSave,
  defaultDate,
}: ModalNovaTransacaoProps) {
  const [form, setForm] = useState<NewTransactionFormState>(() =>
    getInitialFormState(defaultDate)
  )
  const [hasSubmitted, setHasSubmitted] = useState(false)

  const handleClose = useCallback(() => {
    setForm(getInitialFormState(defaultDate))
    setHasSubmitted(false)
    onClose()
  }, [defaultDate, onClose])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [handleClose, isOpen])

  const parsedAmount = Number(form.amount)
  const isAmountValid = Number.isFinite(parsedAmount) && parsedAmount > 0

  const isValid = useMemo(
    () =>
      isAmountValid &&
      form.description.trim().length > 0 &&
      form.category.trim().length > 0 &&
      form.date.trim().length > 0,
    [form, isAmountValid]
  )

  const shouldShowAmountError =
    (hasSubmitted || form.amount.trim().length > 0) && !isAmountValid

  function handleChange(field: keyof NewTransactionFormState, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setHasSubmitted(true)

    if (!isValid) {
      return
    }

    onSave({
      description: form.description.trim(),
      amount: parsedAmount,
      category: form.category,
      type: form.type,
      date: new Date(`${form.date}T12:00:00`),
    })
    handleClose()
  }

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-transaction-title"
        className="w-full max-w-[560px] overflow-hidden rounded-lg border border-border bg-card shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2
            id="new-transaction-title"
            className="text-xl font-semibold leading-7 text-foreground"
          >
            Nova transação
          </h2>
          <Button
            variant="ghost"
            size="icon"
            type="button"
            onClick={handleClose}
            aria-label="Fechar modal"
            className="text-muted-foreground hover:text-foreground"
          >
            <XIcon className="size-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 px-6 py-6">
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-foreground">
                Tipo
              </legend>
              <div className="grid grid-cols-2 rounded-lg bg-muted p-1">
                <Button
                  variant="ghost"
                  type="button"
                  aria-pressed={form.type === "income"}
                  onClick={() => handleChange("type", "income")}
                  className={
                    form.type === "income"
                      ? "h-10 rounded-md bg-card text-foreground shadow-sm hover:bg-card"
                      : "h-10 rounded-md bg-transparent text-muted-foreground hover:bg-card/70"
                  }
                >
                  Entrada
                </Button>
                <Button
                  variant="ghost"
                  type="button"
                  aria-pressed={form.type === "expense"}
                  onClick={() => handleChange("type", "expense")}
                  className={
                    form.type === "expense"
                      ? "h-10 rounded-md bg-card text-foreground shadow-sm hover:bg-card"
                      : "h-10 rounded-md bg-transparent text-muted-foreground hover:bg-card/70"
                  }
                >
                  Saída
                </Button>
              </div>
            </fieldset>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="transaction-amount"
                className="text-sm font-medium text-foreground"
              >
                Valor
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                  R$
                </span>
                <Input
                  id="transaction-amount"
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="0.01"
                  value={form.amount}
                  onChange={(event) =>
                    handleChange("amount", event.target.value)
                  }
                  placeholder="0,00"
                  aria-invalid={shouldShowAmountError}
                  aria-describedby={
                    shouldShowAmountError ? "amount-error" : undefined
                  }
                  className="h-11 pl-10 text-base"
                  required
                />
              </div>
              {shouldShowAmountError ? (
                <span id="amount-error" className="text-xs text-destructive">
                  Informe um valor maior que zero.
                </span>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="transaction-date"
                className="text-sm font-medium text-foreground"
              >
                Data
              </label>
              <div className="relative">
                <Input
                  id="transaction-date"
                  type="date"
                  value={form.date}
                  onChange={(event) => handleChange("date", event.target.value)}
                  className="h-11 pr-10 text-base [&::-webkit-calendar-picker-indicator]:opacity-0"
                  required
                />
                <CalendarIcon className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="transaction-category"
                  className="text-sm font-medium text-foreground"
                >
                  Categoria
                </label>
                <Select
                  value={form.category}
                  onValueChange={(value) => handleChange("category", value)}
                >
                  <SelectTrigger id="transaction-category" className="h-11">
                    <SelectValue placeholder="Selecione" />
                    <ChevronDownIcon className="size-4 text-muted-foreground" />
                  </SelectTrigger>

                  <SelectContent>
                    {categoryOptions.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="transaction-description"
                  className="text-sm font-medium text-foreground"
                >
                  Descrição
                </label>
                <Input
                  id="transaction-description"
                  type="text"
                  value={form.description}
                  onChange={(event) =>
                    handleChange("description", event.target.value)
                  }
                  placeholder="Ex: Aluguel do escritório"
                  className="h-11 text-base"
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-border px-6 py-5 sm:flex-row sm:justify-end">
            <Button
              variant="secondary"
              type="button"
              onClick={handleClose}
              className="h-11 px-8 text-base"
            >
              Cancelar
            </Button>
            <Button
              disabled={!isValid}
              type="submit"
              className="h-11 px-8 text-base"
            >
              Salvar
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
