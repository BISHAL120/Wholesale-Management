export type Incoterm = "FOB" | "CIF" | "EXW" | "DDP" | "CFR"
export type Currency = "USD" | "EUR" | "CNY" | "GBP"
export type ContainerType = "20GP" | "40GP" | "40HQ" | "LCL"

export interface ContainerSpec {
  type: ContainerType
  label: string
  maxCbm: number
  maxWeightKg: number
}

export const CONTAINER_SPECS: Record<ContainerType, ContainerSpec> = {
  "20GP": { type: "20GP", label: "20ft Standard (20GP)", maxCbm: 28, maxWeightKg: 21000 },
  "40GP": { type: "40GP", label: "40ft Standard (40GP)", maxCbm: 58, maxWeightKg: 26000 },
  "40HQ": { type: "40HQ", label: "40ft High Cube (40HQ)", maxCbm: 68, maxWeightKg: 26000 },
  LCL: { type: "LCL", label: "Less than Container Load (LCL)", maxCbm: 15, maxWeightKg: 10000 },
}

export interface Buyer {
  id: string
  companyName: string
  contactName: string
  email: string
  phone: string
  country: string
  countryCode: string
  taxId: string
  destinationPort: string
  preferredIncoterm: Incoterm
  creditTerms: string
  lifetimeRevenue: number
  totalOrders: number
  status: "Active" | "Under Review" | "Credit Hold"
  assignedSalesperson: string
}

export interface PriceTier {
  minQty: number
  maxQty?: number
  unitPrice: number
}

export interface CartonSpec {
  pcsPerCarton: number
  lengthCm: number
  widthCm: number
  heightCm: number
  grossWeightKg: number
  netWeightKg: number
  cbmPerCarton: number
}

export interface Product {
  id: string
  sku: string
  name: string
  category: string
  image: string
  moq: number
  factoryCost: number
  priceTiers: PriceTier[]
  cartonSpec: CartonSpec
  leadTimeDays: number
  oemAvailable: boolean
  customPackaging: boolean
  stockReady: number
  stockReserved: number
  stockWip: number
  rawMaterials: string
}

export interface LineItem {
  productId: string
  sku: string
  name: string
  qty: number
  unitPrice: number
  totalPrice: number
  cartons: number
  totalCbm: number
  totalWeightKg: number
}

export interface Quotation {
  id: string
  piNumber: string
  buyerId: string
  buyerName: string
  buyerCountry: string
  incoterm: Incoterm
  portOfLoading: string
  destinationPort: string
  currency: Currency
  items: LineItem[]
  subtotal: number
  freightEstimate: number
  insuranceFee: number
  totalAmount: number
  totalCbm: number
  totalCartons: number
  totalWeightKg: number
  paymentTerms: string
  validUntil: string
  status: "Draft" | "Sent to Buyer" | "Accepted" | "Converted to Order" | "Rejected" | "Expired"
  notes: string
  createdAt: string
}

export type OrderStage =
  | "deposit_pending"
  | "in_production"
  | "qc_inspection"
  | "balance_pending"
  | "customs_cleared"
  | "in_transit"
  | "delivered"

export interface Order {
  id: string
  poNumber: string
  quotationId?: string
  buyerId: string
  buyerName: string
  buyerCountry: string
  incoterm: Incoterm
  portOfLoading: string
  destinationPort: string
  currency: Currency
  items: LineItem[]
  totalAmount: number
  depositRequired: number
  depositPaid: number
  balanceDue: number
  paymentStatus: "Unpaid" | "Deposit Paid (30%)" | "Fully Paid (100%)"
  stage: OrderStage
  totalCbm: number
  totalCartons: number
  totalWeightKg: number
  suggestedContainer: ContainerType
  productionWorkOrderId?: string
  shipmentId?: string
  orderDate: string
  targetShipDate: string
  createdAt: string
  notes?: string
}

export interface ProductionJob {
  id: string
  workOrderNumber: string
  orderId: string
  buyerName: string
  line: string
  productName: string
  batchSize: number
  completedUnits: number
  progressPercent: number
  startDate: string
  targetCompletionDate: string
  materialReadiness: "Full Stock" | "Allocating" | "Shortage Alert"
  qcStatus: "Pending" | "Passed AQL 2.5" | "Defects Flagged"
  qcDetails?: {
    sampleSize: number
    criticalDefects: number
    majorDefects: number
    minorDefects: number
    inspector: string
    notes: string
  }
  status: "Scheduled" | "In Progress" | "Inspection Ready" | "Completed"
}

export interface Shipment {
  id: string
  bookingNumber: string
  orderId: string
  buyerName: string
  carrier: string
  vesselVoyage: string
  containerType: ContainerType
  containerNumber: string
  billOfLading: string
  portOfLoading: string
  destinationPort: string
  totalCartons: number
  totalCbm: number
  totalWeightKg: number
  etd: string
  eta: string
  customsDeclarationNo: string
  status:
    | "Booking Confirmed"
    | "Container Loading"
    | "Customs Cleared"
    | "On Vessel / In Transit"
    | "Port Arrival"
    | "Delivered"
}

export interface Payment {
  id: string
  orderId: string
  buyerName: string
  type: "30% Production Deposit" | "70% Balance Payment" | "Sample Order" | "Tooling Fee"
  amount: number
  currency: Currency
  paymentMethod: string
  swiftReference: string
  date: string
  status: "Confirmed" | "Pending Verification" | "Overdue"
  receiptProof?: string
}
