"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type SelectContextValue = {
  value: string
  onValueChange: (value: string) => void
  open: boolean
  setOpen: (open: boolean) => void
  valueLabel?: string
}

const SelectContext = React.createContext<SelectContextValue | null>(null)

function useSelectContext() {
  const context = React.useContext(SelectContext)

  if (!context) {
    throw new Error("Select components must be used within a Select")
  }

  return context
}

type SelectProps = {
  value: string
  onValueChange: (value: string) => void
  children: React.ReactNode
}

type SelectTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement>

type SelectValueProps = {
  placeholder?: string
} & React.HTMLAttributes<HTMLSpanElement>

type SelectContentProps = React.HTMLAttributes<HTMLDivElement>

type SelectItemProps = {
  value: string
  children: React.ReactNode
} & React.ButtonHTMLAttributes<HTMLButtonElement>

function isSelectContentElement(
  child: React.ReactNode
): child is React.ReactElement<SelectContentProps> {
  return React.isValidElement(child) && child.type === SelectContent
}

function isSelectItemElement(
  child: React.ReactNode
): child is React.ReactElement<SelectItemProps> {
  return React.isValidElement(child) && child.type === SelectItem
}

export function Select({ value, onValueChange, children }: SelectProps) {
  const [open, setOpen] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    window.addEventListener("mousedown", handleClickOutside)

    return () => {
      window.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const valueLabel = React.useMemo(() => {
    let label: string | undefined

    React.Children.forEach(children, (child) => {
      if (!isSelectContentElement(child)) {
        return
      }

      React.Children.forEach(child.props.children, (item) => {
        if (!isSelectItemElement(item)) {
          return
        }

        if (item.props.value === value) {
          label = String(item.props.children)
        }
      })
    })

    return label
  }, [children, value])

  return (
    <SelectContext.Provider
      value={{
        value,
        onValueChange,
        open,
        setOpen,
        valueLabel,
      }}
    >
      <div ref={rootRef} className="relative w-full">
        {children}
      </div>
    </SelectContext.Provider>
  )
}

export function SelectTrigger({ className, ...props }: SelectTriggerProps) {
  const { open, setOpen } = useSelectContext()

  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-11 w-full items-center justify-between rounded-lg border border-border bg-background px-3 text-left text-sm text-foreground outline-none ring-1 ring-transparent transition focus:ring-primary/50",
        className
      )}
      onClick={() => setOpen(!open)}
      aria-expanded={open}
      aria-haspopup="listbox"
      {...props}
    />
  )
}

export function SelectValue({
  placeholder,
  className,
  ...props
}: SelectValueProps) {
  const { value, valueLabel } = useSelectContext()
  const displayValue = (valueLabel ?? value) || placeholder

  return (
    <span
      className={cn(
        "block truncate text-sm",
        value ? "text-foreground" : "text-muted-foreground",
        className
      )}
      {...props}
    >
      {displayValue}
    </span>
  )
}

export function SelectContent({ className, ...props }: SelectContentProps) {
  const { open } = useSelectContext()

  if (!open) {
    return null
  }

  return (
    <div
      role="listbox"
      className={cn(
        "absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-border bg-card shadow-lg",
        className
      )}
      {...props}
    />
  )
}

export function SelectItem({
  value,
  children,
  className,
  onClick,
  ...props
}: SelectItemProps) {
  const { onValueChange, setOpen, value: selectedValue } = useSelectContext()

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    onClick?.(event)

    if (event.defaultPrevented) {
      return
    }

    onValueChange(value)
    setOpen(false)
  }

  return (
    <button
      type="button"
      role="option"
      aria-selected={value === selectedValue}
      className={cn(
        "w-full px-3 py-2 text-left text-sm text-foreground transition hover:bg-muted",
        className
      )}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  )
}

SelectTrigger.displayName = "SelectTrigger"
SelectValue.displayName = "SelectValue"
SelectContent.displayName = "SelectContent"
SelectItem.displayName = "SelectItem"
Select.displayName = "Select"
