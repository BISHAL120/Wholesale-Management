"use client"

import { useState } from "react"
import {
  BankIcon,
  CheckCircleIcon,
  CoinsIcon,
  FloppyDiskIcon,
  GlobeIcon,
  KeyIcon,
  LockKeyIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react"

import { ManagementShell } from "@/components/layout/management-shell"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useCurrency } from "@/lib/wholesale/currency-context"
import type { Currency } from "@/lib/wholesale/types"

export function SettingsPage() {
  const { currency, setCurrency } = useCurrency()
  const [savedMsg, setSavedMsg] = useState("")

  // Form states
  const [bocSwift, setBocSwift] = useState("BKCHCNBJ940")
  const [bocAccount, setBocAccount] = useState("7549 8291 0023 1892")
  const [beneficiaryName, setBeneficiaryName] = useState("Shenzhen Apex Manufacturing Ltd.")
  const [autoReleaseBL, setAutoReleaseBL] = useState(true)
  const [autoConfirmWire, setAutoConfirmWire] = useState(false)
  const [eoriNumber, setEoriNumber] = useState("DE894719283")
  const [chinaCrCode, setChinaCrCode] = useState("4403160892")
  const [usEin, setUsEin] = useState("98-7654321")

  const handleSave = () => {
    setSavedMsg("Treasury settlement and export compliance settings updated successfully.")
    setTimeout(() => setSavedMsg(""), 5000)
  }

  return (
    <ManagementShell>
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:py-7 xl:px-8 space-y-6">
        {/* Header */}
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
              <span className="live-dot" />
              Settlement & Banking Infrastructure
            </div>
            <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
              Treasury & Settlement Settings
            </h1>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-muted-foreground">
              Manage international beneficiary banking accounts, multi-currency routing rules, automated SWIFT wire triggers, and customs certifications.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs">
              <FloppyDiskIcon className="size-4 mr-1.5" />
              Save Configuration
            </Button>
          </div>
        </section>

        {savedMsg && (
          <Alert className="border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
            <CheckCircleIcon className="size-5 text-emerald-600 dark:text-emerald-400" />
            <AlertTitle>Configuration Saved</AlertTitle>
            <AlertDescription>{savedMsg}</AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="banking" className="space-y-6">
          <TabsList className="bg-muted/50 p-1">
            <TabsTrigger value="banking" className="text-xs">Beneficiary Bank Accounts</TabsTrigger>
            <TabsTrigger value="currency" className="text-xs">Currency & FX Feeds</TabsTrigger>
            <TabsTrigger value="customs" className="text-xs">Customs & Tax Registrations</TabsTrigger>
            <TabsTrigger value="automation" className="text-xs">Trade Automation Rules</TabsTrigger>
          </TabsList>

          {/* TAB 1: BANKING */}
          <TabsContent value="banking">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="fintech-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <BankIcon className="size-5 text-emerald-500" />
                      Primary Settlement Bank (China)
                    </CardTitle>
                    <Badge className="bg-emerald-600 text-white text-[10px]">Active (USD/CNY)</Badge>
                  </div>
                  <CardDescription>Direct international wire receiver for Proforma Invoices</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Bank Institution</Label>
                    <Input disabled value="Bank of China (Shenzhen Nanshan Sub-Branch)" className="bg-muted/40 font-medium" />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs">Beneficiary Legal Entity Name</Label>
                    <Input
                      value={beneficiaryName}
                      onChange={(e) => setBeneficiaryName(e.target.value)}
                      className="bg-background/50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">SWIFT / BIC Code</Label>
                      <Input
                        value={bocSwift}
                        onChange={(e) => setBocSwift(e.target.value)}
                        className="font-mono bg-background/50"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Account Number</Label>
                      <Input
                        value={bocAccount}
                        onChange={(e) => setBocAccount(e.target.value)}
                        className="font-mono bg-background/50"
                      />
                    </div>
                  </div>

                  <div className="rounded-lg border border-border/60 bg-muted/20 p-3 text-[11px] text-muted-foreground">
                    This beneficiary instruction appears automatically on all issued Commercial Invoices and Proforma Invoices (PI).
                  </div>
                </CardContent>
              </Card>

              <Card className="fintech-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <BankIcon className="size-5 text-sky-500" />
                      Secondary Offshore Hub (Hong Kong)
                    </CardTitle>
                    <Badge variant="outline" className="text-[10px]">EUR & GBP Receiver</Badge>
                  </div>
                  <CardDescription>Offshore clearing via Standard Chartered Bank</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Bank Institution</Label>
                    <Input disabled value="Standard Chartered Bank (Hong Kong) Ltd." className="bg-muted/40 font-medium" />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs">Beneficiary Legal Entity Name</Label>
                    <Input disabled value="Apex Global Trade Holdings Ltd." className="bg-muted/40 font-medium" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">SWIFT / BIC Code</Label>
                      <Input disabled value="SCBLHKHHXXX" className="font-mono bg-muted/40" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">IBAN / Account</Label>
                      <Input disabled value="HK04 SCBL 0028 9123 99" className="font-mono bg-muted/40" />
                    </div>
                  </div>

                  <div className="rounded-lg border border-border/60 bg-muted/20 p-3 text-[11px] text-muted-foreground">
                    Used primarily for European buyers paying in EUR (€) to avoid high cross-currency wire intermediary charges.
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TAB 2: CURRENCY & FX */}
          <TabsContent value="currency">
            <Card className="fintech-card">
              <CardHeader>
                <CardTitle className="text-base">Operating Currency & FX Oracle Settings</CardTitle>
                <CardDescription>Automated foreign exchange rate updates and base invoicing currency</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 max-w-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-semibold">Active Base Display Currency</Label>
                    <p className="text-xs text-muted-foreground">Sets default currency for pipeline reports and dashboard valuation</p>
                  </div>
                  <Select value={currency} onValueChange={(c: string | null) => { if (c) setCurrency(c as Currency) }}>
                    <SelectTrigger className="w-36 font-mono font-bold">
                      <SelectValue placeholder="Currency" />
                    </SelectTrigger>
                    <SelectContent align="end">
                      <SelectItem value="USD">USD ($)</SelectItem>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                      <SelectItem value="CNY">CNY (¥)</SelectItem>
                      <SelectItem value="GBP">GBP (£)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-semibold">Live Central Bank FX Feed</Label>
                    <p className="text-xs text-muted-foreground">Sync rates directly with People&apos;s Bank of China & ECB daily fixing</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-semibold">Automatic Quote Expiration on &gt; 2% FX Shift</Label>
                    <p className="text-xs text-muted-foreground">Automatically flags open Proforma Invoices if USD/CNY moves more than 2%</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: CUSTOMS & REGISTRATIONS */}
          <TabsContent value="customs">
            <Card className="fintech-card">
              <CardHeader>
                <CardTitle className="text-base">Customs Codes & International Declarations</CardTitle>
                <CardDescription>Official government registrations included on export commercial documentation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-w-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs">China Customs CR Code (Customs Registration)</Label>
                    <Input
                      value={chinaCrCode}
                      onChange={(e) => setChinaCrCode(e.target.value)}
                      className="font-mono bg-background/50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">European Union EORI Number</Label>
                    <Input
                      value={eoriNumber}
                      onChange={(e) => setEoriNumber(e.target.value)}
                      className="font-mono bg-background/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs">United States Importer / EIN Number</Label>
                    <Input
                      value={usEin}
                      onChange={(e) => setUsEin(e.target.value)}
                      className="font-mono bg-background/50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Chamber of Commerce Cert of Origin ID</Label>
                    <Input disabled value="CCPIT-SZ-2026-981" className="font-mono bg-muted/40" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 4: TRADE AUTOMATION */}
          <TabsContent value="automation">
            <Card className="fintech-card">
              <CardHeader>
                <CardTitle className="text-base">Automated Trade Execution Rules</CardTitle>
                <CardDescription>Define cross-system automated triggers for payments and logistics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 max-w-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-semibold">Auto-Release Bill of Lading (B/L) on 100% Wire Settlement</Label>
                    <p className="text-xs text-muted-foreground">Instantly generates electronic B/L release certificate when final 70% wire is verified</p>
                  </div>
                  <Switch checked={autoReleaseBL} onCheckedChange={setAutoReleaseBL} />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-semibold">Auto-Schedule Factory Line upon 30% Wire Deposit Confirmation</Label>
                    <p className="text-xs text-muted-foreground">Allocates BOM raw materials and reserves Line A/B slot immediately</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-semibold">Automatic Overdue Wire Payment Chasers</Label>
                    <p className="text-xs text-muted-foreground">Sends automated SWIFT reminder notices to overseas buyers 3 days before port arrival</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </ManagementShell>
  )
}
