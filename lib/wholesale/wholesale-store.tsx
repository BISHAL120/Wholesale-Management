"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import {
  INITIAL_BUYERS,
  INITIAL_ORDERS,
  INITIAL_PAYMENTS,
  INITIAL_PRODUCTION_JOBS,
  INITIAL_PRODUCTS,
  INITIAL_QUOTATIONS,
  INITIAL_SHIPMENTS,
} from "./mock-data"
import type {
  Buyer,
  ContainerType,
  Order,
  Payment,
  ProductionJob,
  Product,
  Quotation,
  Shipment,
} from "./types"

interface WholesaleStoreContextType {
  buyers: Buyer[]
  products: Product[]
  quotations: Quotation[]
  orders: Order[]
  productionJobs: ProductionJob[]
  shipments: Shipment[]
  payments: Payment[]

  addBuyer: (buyer: Omit<Buyer, "id" | "lifetimeRevenue" | "totalOrders">) => Buyer
  addProduct: (product: Omit<Product, "id" | "stockReserved" | "stockWip">) => Product
  addQuotation: (quote: Omit<Quotation, "id" | "createdAt">) => Quotation
  convertQuotationToOrder: (quotationId: string) => Order | null
  createOrder: (orderData: Omit<Order, "id" | "createdAt" | "orderDate">) => Order
  confirmOrderDeposit: (orderId: string, swiftRef?: string) => void
  passOrderQC: (orderId: string, inspectorNotes?: string) => void
  recordOrderBalancePaid: (orderId: string, swiftRef: string) => void
  dispatchShipment: (shipmentId: string) => void
  addPayment: (payment: Omit<Payment, "id" | "date">) => Payment
  resetToDefaults: () => void
}

const WholesaleStoreContext = createContext<WholesaleStoreContextType | null>(null)

const STORAGE_KEY = "wholesale_management_state_v1"

export function WholesaleProvider({ children }: { children: React.ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [buyers, setBuyers] = useState<Buyer[]>(INITIAL_BUYERS)
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS)
  const [quotations, setQuotations] = useState<Quotation[]>(INITIAL_QUOTATIONS)
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS)
  const [productionJobs, setProductionJobs] = useState<ProductionJob[]>(INITIAL_PRODUCTION_JOBS)
  const [shipments, setShipments] = useState<Shipment[]>(INITIAL_SHIPMENTS)
  const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS)

  // Load from LocalStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed.buyers) setBuyers(parsed.buyers)
        if (parsed.products) setProducts(parsed.products)
        if (parsed.quotations) setQuotations(parsed.quotations)
        if (parsed.orders) setOrders(parsed.orders)
        if (parsed.productionJobs) setProductionJobs(parsed.productionJobs)
        if (parsed.shipments) setShipments(parsed.shipments)
        if (parsed.payments) setPayments(parsed.payments)
      }
    } catch {
      // Ignore storage parse errors
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Save to LocalStorage
  useEffect(() => {
    if (!isLoaded) return
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          buyers,
          products,
          quotations,
          orders,
          productionJobs,
          shipments,
          payments,
        })
      )
    } catch {
      // Ignore storage errors
    }
  }, [buyers, products, quotations, orders, productionJobs, shipments, payments, isLoaded])

  const addBuyer = (data: Omit<Buyer, "id" | "lifetimeRevenue" | "totalOrders">): Buyer => {
    const newBuyer: Buyer = {
      ...data,
      id: `BYR-${String(1000 + buyers.length + 1)}`,
      lifetimeRevenue: 0,
      totalOrders: 0,
    }
    setBuyers((prev) => [newBuyer, ...prev])
    return newBuyer
  }

  const addProduct = (data: Omit<Product, "id" | "stockReserved" | "stockWip">): Product => {
    const newProduct: Product = {
      ...data,
      id: `PRD-${String(200 + products.length + 1)}`,
      stockReserved: 0,
      stockWip: 0,
    }
    setProducts((prev) => [newProduct, ...prev])
    return newProduct
  }

  const addQuotation = (data: Omit<Quotation, "id" | "createdAt">): Quotation => {
    const newQuotation: Quotation = {
      ...data,
      id: `QUO-${String(8800 + quotations.length + 1)}`,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setQuotations((prev) => [newQuotation, ...prev])
    return newQuotation
  }

  const convertQuotationToOrder = (quotationId: string): Order | null => {
    const quote = quotations.find((q) => q.id === quotationId)
    if (!quote) return null

    const today = new Date().toISOString().split("T")[0]
    const targetDate = new Date(Date.now() + 35 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0]

    let suggestedContainer: ContainerType = "20GP"
    if (quote.totalCbm > 58) suggestedContainer = "40HQ"
    else if (quote.totalCbm > 28) suggestedContainer = "40GP"
    else if (quote.totalCbm < 10) suggestedContainer = "LCL"

    const depositReq = Math.round(quote.totalAmount * 0.3)

    const newOrder: Order = {
      id: `ORD-${String(9900 + orders.length + 1)}`,
      poNumber: `PO-${quote.buyerCountry.slice(0, 2).toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`,
      quotationId: quote.id,
      buyerId: quote.buyerId,
      buyerName: quote.buyerName,
      buyerCountry: quote.buyerCountry,
      incoterm: quote.incoterm,
      portOfLoading: quote.portOfLoading,
      destinationPort: quote.destinationPort,
      currency: quote.currency,
      items: quote.items,
      totalAmount: quote.totalAmount,
      depositRequired: depositReq,
      depositPaid: 0,
      balanceDue: quote.totalAmount,
      paymentStatus: "Unpaid",
      stage: "deposit_pending",
      totalCbm: quote.totalCbm,
      totalCartons: quote.totalCartons,
      totalWeightKg: quote.totalWeightKg,
      suggestedContainer,
      orderDate: today,
      targetShipDate: targetDate,
      createdAt: today,
      notes: `Converted from Quotation ${quote.piNumber}. ${quote.notes}`,
    }

    // Update quote status
    setQuotations((prev) =>
      prev.map((q) => (q.id === quotationId ? { ...q, status: "Converted to Order" } : q))
    )

    // Add Order
    setOrders((prev) => [newOrder, ...prev])

    // Create Initial Payment Demand
    const newPayment: Payment = {
      id: `PAY-${String(5500 + payments.length + 1)}`,
      orderId: newOrder.id,
      buyerName: newOrder.buyerName,
      type: "30% Production Deposit",
      amount: depositReq,
      currency: newOrder.currency,
      paymentMethod: "T/T International Wire",
      swiftReference: "Pending Telegraphic Wire",
      date: today,
      status: "Pending Verification",
    }
    setPayments((prev) => [newPayment, ...prev])

    return newOrder
  }

  const createOrder = (data: Omit<Order, "id" | "createdAt" | "orderDate">): Order => {
    const today = new Date().toISOString().split("T")[0]
    const newOrder: Order = {
      ...data,
      id: `ORD-${String(9900 + orders.length + 1)}`,
      orderDate: today,
      createdAt: today,
    }
    setOrders((prev) => [newOrder, ...prev])
    return newOrder
  }

  const confirmOrderDeposit = (orderId: string, swiftRef = "TT-WIRE-CONFIRMED") => {
    const order = orders.find((o) => o.id === orderId)
    if (!order) return

    const today = new Date().toISOString().split("T")[0]
    const targetComp = new Date(Date.now() + 20 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0]

    const workOrderNumber = `WO-2026-0${String(45 + productionJobs.length)}`

    // Update order
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              depositPaid: o.depositRequired,
              balanceDue: o.totalAmount - o.depositRequired,
              paymentStatus: "Deposit Paid (30%)",
              stage: "in_production",
              productionWorkOrderId: workOrderNumber,
            }
          : o
      )
    )

    // Update payment record
    setPayments((prev) =>
      prev.map((p) =>
        p.orderId === orderId && p.type === "30% Production Deposit"
          ? { ...p, status: "Confirmed", swiftReference: swiftRef }
          : p
      )
    )

    // Trigger Production Job
    const firstItem = order.items[0]
    const newJob: ProductionJob = {
      id: `JOB-${String(400 + productionJobs.length + 1)}`,
      workOrderNumber,
      orderId: order.id,
      buyerName: order.buyerName,
      line: "Line A · SMT & Electronics",
      productName: `${firstItem?.name || "Wholesale Batch"} (${firstItem?.qty || order.totalCartons} pcs)`,
      batchSize: firstItem?.qty || 1000,
      completedUnits: Math.round((firstItem?.qty || 1000) * 0.1),
      progressPercent: 10,
      startDate: today,
      targetCompletionDate: targetComp,
      materialReadiness: "Full Stock",
      qcStatus: "Pending",
      status: "In Progress",
    }
    setProductionJobs((prev) => [newJob, ...prev])
  }

  const passOrderQC = (orderId: string, inspectorNotes = "AQL 2.5 Inspection Passed. Ready for packaging & container dispatch.") => {
    const order = orders.find((o) => o.id === orderId)
    if (!order) return

    const bookingNum = `BKG-COS-${Math.floor(10000 + Math.random() * 90000)}`
    const shipmentId = `SHP-${String(7700 + shipments.length + 1)}`

    // Update order
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              stage: "balance_pending",
              shipmentId,
            }
          : o
      )
    )

    // Update production job
    setProductionJobs((prev) =>
      prev.map((job) =>
        job.orderId === orderId
          ? {
              ...job,
              qcStatus: "Passed AQL 2.5",
              progressPercent: 100,
              status: "Completed",
              qcDetails: {
                sampleSize: 125,
                criticalDefects: 0,
                majorDefects: 1,
                minorDefects: 2,
                inspector: "Liang Chen (Chief Quality Officer)",
                notes: inspectorNotes,
              },
            }
          : job
      )
    )

    // Prepare Container Booking Shipment
    const newShipment: Shipment = {
      id: shipmentId,
      bookingNumber: bookingNum,
      orderId: order.id,
      buyerName: order.buyerName,
      carrier: "COSCO Shipping",
      vesselVoyage: "COSCO SHENZHEN / V.088E",
      containerType: order.suggestedContainer,
      containerNumber: `CSNU-${Math.floor(100000 + Math.random() * 900000)}-${Math.floor(1 + Math.random() * 9)}`,
      billOfLading: `COSU-${Math.floor(100000000 + Math.random() * 900000000)}`,
      portOfLoading: order.portOfLoading,
      destinationPort: order.destinationPort,
      totalCartons: order.totalCartons,
      totalCbm: order.totalCbm,
      totalWeightKg: order.totalWeightKg,
      etd: order.targetShipDate,
      eta: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      customsDeclarationNo: `5304${new Date().getFullYear()}${Math.floor(100000 + Math.random() * 900000)}`,
      status: "Booking Confirmed",
    }
    setShipments((prev) => [newShipment, ...prev])

    // Generate 70% Balance Payment Demand
    const balanceAmount = order.totalAmount - order.depositPaid
    const newPayment: Payment = {
      id: `PAY-${String(5500 + payments.length + 1)}`,
      orderId: order.id,
      buyerName: order.buyerName,
      type: "70% Balance Payment",
      amount: balanceAmount,
      currency: order.currency,
      paymentMethod: "T/T International Wire",
      swiftReference: "Pending Wire before B/L Release",
      date: new Date().toISOString().split("T")[0],
      status: "Pending Verification",
    }
    setPayments((prev) => [newPayment, ...prev])
  }

  const recordOrderBalancePaid = (orderId: string, swiftRef: string) => {
    const order = orders.find((o) => o.id === orderId)
    if (!order) return

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              depositPaid: o.totalAmount,
              balanceDue: 0,
              paymentStatus: "Fully Paid (100%)",
              stage: "customs_cleared",
            }
          : o
      )
    )

    // Mark balance payment confirmed
    setPayments((prev) =>
      prev.map((p) =>
        p.orderId === orderId && p.type === "70% Balance Payment"
          ? { ...p, status: "Confirmed", swiftReference: swiftRef }
          : p
      )
    )

    // Update shipment status to Customs Cleared / Ready to Load
    setShipments((prev) =>
      prev.map((s) =>
        s.orderId === orderId
          ? { ...s, status: "Customs Cleared" }
          : s
      )
    )
  }

  const dispatchShipment = (shipmentId: string) => {
    const shipment = shipments.find((s) => s.id === shipmentId)
    if (!shipment) return

    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipmentId
          ? { ...s, status: "On Vessel / In Transit" }
          : s
      )
    )

    if (shipment.orderId) {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === shipment.orderId
            ? { ...o, stage: "in_transit" }
            : o
        )
      )
    }
  }

  const addPayment = (payment: Omit<Payment, "id" | "date">): Payment => {
    const newPayment: Payment = {
      ...payment,
      id: `PAY-${String(5500 + payments.length + 1)}`,
      date: new Date().toISOString().split("T")[0],
    }
    setPayments((prev) => [newPayment, ...prev])
    return newPayment
  }

  const resetToDefaults = () => {
    setBuyers(INITIAL_BUYERS)
    setProducts(INITIAL_PRODUCTS)
    setQuotations(INITIAL_QUOTATIONS)
    setOrders(INITIAL_ORDERS)
    setProductionJobs(INITIAL_PRODUCTION_JOBS)
    setShipments(INITIAL_SHIPMENTS)
    setPayments(INITIAL_PAYMENTS)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  return (
    <WholesaleStoreContext.Provider
      value={{
        buyers,
        products,
        quotations,
        orders,
        productionJobs,
        shipments,
        payments,
        addBuyer,
        addProduct,
        addQuotation,
        convertQuotationToOrder,
        createOrder,
        confirmOrderDeposit,
        passOrderQC,
        recordOrderBalancePaid,
        dispatchShipment,
        addPayment,
        resetToDefaults,
      }}
    >
      {children}
    </WholesaleStoreContext.Provider>
  )
}

export function useWholesaleStore() {
  const context = useContext(WholesaleStoreContext)
  if (!context) {
    throw new Error("useWholesaleStore must be used within a WholesaleProvider")
  }
  return context
}
