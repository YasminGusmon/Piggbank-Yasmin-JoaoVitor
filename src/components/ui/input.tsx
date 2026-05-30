"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none ring-1 ring-transparent transition focus:ring-primary/50 placeholder:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}
