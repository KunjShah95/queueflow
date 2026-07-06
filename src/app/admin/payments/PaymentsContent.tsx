"use client";

import * as React from "react";
import { CreditCard, QrCode, CheckCircle, Stethoscope, FlaskConical, Syringe } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const services = [
  { icon: Stethoscope, name: "Comprehensive Consultation", detail: "Dr. Aris Thorne · 45 mins", amount: "$150.00" },
  { icon: FlaskConical, name: "Diagnostic Panel B", detail: "Lab Services", amount: "$225.00" },
  { icon: Syringe, name: "Preventative Care Package", detail: "Standard Tier", amount: "$85.00" },
];

export default function PaymentsContent() {
  const [method, setMethod] = React.useState<"card" | "qr">("card");

  return (
    <>
      <Topbar heading="Checkout" />
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 p-4 lg:flex-row lg:p-8">
        {/* Left: Invoice Details */}
        <div className="flex flex-1 flex-col gap-6">
          {/* Client Info */}
          <Card>
            <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-brand-800">
                  EV
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">Eleanor Vance</h3>
                  <p className="text-sm text-ink-muted">ID: 884-291-002</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs uppercase tracking-wider text-ink-muted">Date of Service</p>
                <p className="text-sm font-medium text-ink">Oct 24, 2023 · 10:30 AM</p>
              </div>
            </CardContent>
          </Card>

          {/* Services Rendered */}
          <Card className="flex flex-1 flex-col">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Services Rendered</CardTitle>
              <span className="text-sm text-ink-muted">3 Items</span>
            </CardHeader>
            <CardContent className="space-y-4">
              {services.map((s) => (
                <div key={s.name} className="flex items-center justify-between py-2">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-app-bg text-brand-700">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-ink">{s.name}</p>
                      <p className="text-xs text-ink-muted">{s.detail}</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-ink">{s.amount}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right: Payment Terminal */}
        <div className="flex w-full flex-col gap-6 lg:w-96">
          {/* Total Summary */}
          <Card className="border-t-4 border-t-brand-800">
            <CardContent className="space-y-3 p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm text-ink-muted">Subtotal</p>
                <p className="text-sm text-ink">$460.00</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-ink-muted">Tax (5%)</p>
                <p className="text-sm text-ink">$23.00</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1 text-sm text-success-700">
                  <CheckCircle className="h-4 w-4" /> Insurance Applied
                </p>
                <p className="text-sm text-success-700">-$120.00</p>
              </div>
              <Separator />
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-ink-muted">Total Due</p>
                  <p className="text-3xl font-bold text-ink">$363.00</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card className="flex flex-1 flex-col">
            <CardContent className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="mb-4 text-base font-semibold text-ink">Payment Method</h3>
                <div className="mb-6 grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setMethod("card")}
                    className={`flex flex-col items-center justify-center rounded-xl border-2 p-4 transition-all ${
                      method === "card" ? "border-brand-800 bg-brand-50 text-brand-800" : "border-app-border text-ink-muted hover:border-brand-300"
                    }`}
                  >
                    <CreditCard className="mb-2 h-8 w-8" />
                    <span className="text-xs font-medium">Card Reader</span>
                  </button>
                  <button
                    onClick={() => setMethod("qr")}
                    className={`flex flex-col items-center justify-center rounded-xl border-2 p-4 transition-all ${
                      method === "qr" ? "border-brand-800 bg-brand-50 text-brand-800" : "border-app-border text-ink-muted hover:border-brand-300"
                    }`}
                  >
                    <QrCode className="mb-2 h-8 w-8" />
                    <span className="text-xs font-medium">Scan QR</span>
                  </button>
                </div>

                <div className="mb-6">
                  <label className="mb-2 block text-sm font-semibold text-ink">Digital Receipt</label>
                  <div className="flex gap-4">
                    {["Email", "SMS", "None"].map((opt) => (
                      <label key={opt} className="flex cursor-pointer items-center gap-2 text-sm text-ink">
                        <input type="radio" name="receipt" defaultChecked={opt === "Email"} className="h-4 w-4 border-app-border text-brand-800 focus:ring-brand-500" />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button size="lg" className="w-full">
                  <CreditCard className="h-5 w-5" /> Process Payment
                </Button>
                <Button size="sm" variant="ghost" className="w-full text-ink-muted">
                  Cancel Transaction
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
