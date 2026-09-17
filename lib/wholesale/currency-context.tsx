"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import type { Currency } from "./types"

interface CurrencyContextType {
  currency: Currency
  setCurrency: (c: Currency) => void
  rates: Record<Currency, number>
  symbols: Record<Currency, string>
  formatAmount: (amountUSD: number) => string
  convertAmount: (amountUSD: number) => number
}

const EXCHANGE_RATES: Record<Currency, number> = {
  USD: 1.0,
  EUR: 0.92,
  CNY: 7.234,
  GBP: 0.785,
}

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  CNY: "¥",
  GBP: "£",
}

const CurrencyContext = createContext<CurrencyContextType | null>(null)

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("USD")

  useEffect(() => {
    try {
      const stored = localStorage.getItem("nexus_preferred_currency") as Currency | null
      if (stored && ["USD", "EUR", "CNY", "GBP"].includes(stored)) {
        setCurrencyState(stored)
      }
    } catch {
      // ignore
    }
  }, [])

  const setCurrency = (c: Currency) => {
    setCurrencyState(c)
    try {
      localStorage.setItem("nexus_preferred_currency", c)
    } catch {
      // ignore
    }
  }

  const convertAmount = (amountUSD: number): number => {
    const rate = EXCHANGE_RATES[currency] || 1.0
    return Math.round(amountUSD * rate)
  }

  const formatAmount = (amountUSD: number): string => {
    const rate = EXCHANGE_RATES[currency] || 1.0
    const converted = Math.round(amountUSD * rate)
    const symbol = CURRENCY_SYMBOLS[currency] || "$"
    return `${symbol}${converted.toLocaleString()}`
  }

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        rates: EXCHANGE_RATES,
        symbols: CURRENCY_SYMBOLS,
        formatAmount,
        convertAmount,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) {
    throw new Error("useCurrency must be used within a CurrencyProvider")
  }
  return ctx
}
