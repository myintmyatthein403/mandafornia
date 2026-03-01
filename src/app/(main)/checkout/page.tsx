"use client";

import { useCart } from "@/store/use-cart";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronRight, 
  CreditCard, 
  Truck, 
  MapPin, 
  Ticket, 
  Gift, 
  UserPlus, 
  X, 
  ArrowLeft,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function CheckoutPage() {
  const { items, subtotal, totalPrice, appliedCodes, applyCode, removeCode } = useCart();
  const [activeStep, setActiveStep] = useState(1);
  const [codeInputs, setCodeInputs] = useState({ discount: "", referral: "", giftcard: "" });
  const [message, setMessage] = useState("");

  const handleApply = (type: "discount" | "referral" | "giftcard") => {
    const success = applyCode(codeInputs[type], type);
    if (success) {
      setMessage(`Successfully applied ${type}!`);
      setCodeInputs({ ...codeInputs, [type]: "" });
    } else {
      setMessage("Invalid code. Try again.");
    }
    setTimeout(() => setMessage(""), 3000);
  };

  if (items.length === 0) {
    return (
      <div className="container py-24 text-center">
        <h1 className="text-3xl font-black mb-4">Nothing to checkout</h1>
        <Link href="/shop" className="text-maroon underline">Return to Shop</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-16 bg-background">
      <div className="container px-4 mx-auto">
        {/* Progress Stepper */}
        <div className="flex items-center justify-center mb-16 gap-4">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all",
                activeStep >= step ? "bg-maroon text-white" : "bg-muted text-muted-foreground"
              )}>
                {step}
              </div>
              {step < 3 && <div className={cn("w-12 h-0.5 mx-2", activeStep > step ? "bg-maroon" : "bg-muted")} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeStep === 1 && (
                <motion.section
                  key="shipping"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <Truck className="w-6 h-6 text-maroon" />
                    <h2 className="text-2xl font-black uppercase tracking-tighter">Shipping Information</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-1 flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">First Name</label>
                      <input className="bg-muted/50 border border-border p-3 rounded-xl focus:outline-none focus:border-maroon transition-colors" />
                    </div>
                    <div className="col-span-1 flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Last Name</label>
                      <input className="bg-muted/50 border border-border p-3 rounded-xl focus:outline-none focus:border-maroon transition-colors" />
                    </div>
                    <div className="col-span-2 flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Address</label>
                      <input className="bg-muted/50 border border-border p-3 rounded-xl focus:outline-none focus:border-maroon transition-colors" />
                    </div>
                    <div className="col-span-1 flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">City</label>
                      <input className="bg-muted/50 border border-border p-3 rounded-xl focus:outline-none focus:border-maroon transition-colors" />
                    </div>
                    <div className="col-span-1 flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Country</label>
                      <select className="bg-muted/50 border border-border p-3 rounded-xl focus:outline-none focus:border-maroon transition-colors">
                        <option>Myanmar (Burma)</option>
                        <option>Thailand</option>
                        <option>United States</option>
                      </select>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveStep(2)}
                    className="w-full py-4 bg-moat text-white font-black rounded-xl flex items-center justify-center gap-2"
                  >
                    CONTINUE TO PAYMENT <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.section>
              )}

              {activeStep === 2 && (
                <motion.section
                  key="payment"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <CreditCard className="w-6 h-6 text-maroon" />
                    <h2 className="text-2xl font-black uppercase tracking-tighter">Payment Method</h2>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 border-2 border-maroon bg-maroon/5 rounded-2xl flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-4">
                        <CreditCard className="w-6 h-6" />
                        <div>
                          <p className="font-bold">Credit / Debit Card</p>
                          <p className="text-xs text-muted-foreground">Visa, Mastercard, JCB</p>
                        </div>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-maroon" />
                    </div>
                    <div className="p-4 border border-border rounded-2xl flex items-center justify-between opacity-50 cursor-not-allowed">
                      <div className="flex items-center gap-4">
                        <ShieldCheck className="w-6 h-6" />
                        <div>
                          <p className="font-bold">KBZPay / WavePay</p>
                          <p className="text-xs text-muted-foreground">Instant local mobile payment</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setActiveStep(1)}
                      className="flex-1 py-4 border border-border font-black rounded-xl"
                    >
                      BACK
                    </button>
                    <button 
                      onClick={() => setActiveStep(3)}
                      className="flex-[2] py-4 bg-maroon text-white font-black rounded-xl"
                    >
                      REVIEW ORDER
                    </button>
                  </div>
                </motion.section>
              )}

              {activeStep === 3 && (
                <motion.section
                  key="review"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                   <div className="flex items-center gap-3 mb-6">
                    <CheckCircle2 className="w-6 h-6 text-maroon" />
                    <h2 className="text-2xl font-black uppercase tracking-tighter">Complete Order</h2>
                  </div>
                  <div className="p-8 bg-muted/50 rounded-3xl space-y-4">
                    <p className="text-lg font-medium text-center">Ready to join the Mandafornia lifestyle?</p>
                    <p className="text-sm text-muted-foreground text-center">By clicking place order, you agree to our heritage terms and conditions.</p>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setActiveStep(2)}
                      className="flex-1 py-4 border border-border font-black rounded-xl"
                    >
                      BACK
                    </button>
                    <button 
                      className="flex-[2] py-4 bg-maroon text-white font-black rounded-xl shadow-2xl shadow-maroon/20 hover:scale-[1.02] transition-transform"
                    >
                      PLACE ORDER NOW
                    </button>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar - Summary & Coupons */}
          <div className="lg:col-span-5">
            <div className="bg-card border border-border rounded-3xl p-8 sticky top-24 space-y-8 shadow-sm">
              <h2 className="text-xl font-black uppercase tracking-tighter mb-4">Order Summary</h2>
              
              {/* Product List Brief */}
              <div className="space-y-4 max-h-40 overflow-y-auto pr-2 scrollbar-hide">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.quantity}x {item.name}</span>
                    <span className="font-bold">${item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Promo Section */}
              <div className="space-y-6 pt-6 border-t border-border">
                {/* Discount Code */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gold">
                    <Ticket className="w-3 h-3" /> Discount Code (e.g. SAVE10)
                  </div>
                  <div className="flex gap-2">
                    <input 
                      value={codeInputs.discount}
                      onChange={(e) => setCodeInputs({ ...codeInputs, discount: e.target.value })}
                      className="flex-1 bg-muted/50 border border-border px-4 py-2 rounded-xl text-sm focus:outline-none focus:border-maroon" 
                      placeholder="Enter code..."
                    />
                    <button 
                      onClick={() => handleApply("discount")}
                      className="px-4 py-2 bg-moat text-white text-xs font-bold rounded-xl"
                    >
                      APPLY
                    </button>
                  </div>
                </div>

                {/* Gift Card */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gold">
                    <Gift className="w-3 h-3" /> Gift Card
                  </div>
                  <div className="flex gap-2">
                    <input 
                      value={codeInputs.giftcard}
                      onChange={(e) => setCodeInputs({ ...codeInputs, giftcard: e.target.value })}
                      className="flex-1 bg-muted/50 border border-border px-4 py-2 rounded-xl text-sm focus:outline-none focus:border-maroon" 
                      placeholder="16-digit code..."
                    />
                    <button 
                      onClick={() => handleApply("giftcard")}
                      className="px-4 py-2 bg-moat text-white text-xs font-bold rounded-xl"
                    >
                      APPLY
                    </button>
                  </div>
                </div>

                {/* Referral */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gold">
                    <UserPlus className="w-3 h-3" /> Referral Code (e.g. REF123)
                  </div>
                  <div className="flex gap-2">
                    <input 
                      value={codeInputs.referral}
                      onChange={(e) => setCodeInputs({ ...codeInputs, referral: e.target.value })}
                      className="flex-1 bg-muted/50 border border-border px-4 py-2 rounded-xl text-sm focus:outline-none focus:border-maroon" 
                      placeholder="Enter code..."
                    />
                    <button 
                      onClick={() => handleApply("referral")}
                      className="px-4 py-2 bg-moat text-white text-xs font-bold rounded-xl"
                    >
                      APPLY
                    </button>
                  </div>
                </div>

                {message && (
                  <p className={cn(
                    "text-xs font-bold text-center animate-in fade-in slide-in-from-top-1",
                    message.includes("Successfully") ? "text-green-600" : "text-maroon"
                  )}>
                    {message}
                  </p>
                )}
              </div>

              {/* Applied Codes Display */}
              {appliedCodes.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-4">
                  {appliedCodes.map(c => (
                    <span key={c.code} className="inline-flex items-center gap-1 px-3 py-1 bg-gold/10 text-gold text-[10px] font-bold rounded-full border border-gold/20">
                      {c.code} ({c.type === "giftcard" ? `$${c.value}` : `${c.value}%`})
                      <X className="w-3 h-3 cursor-pointer" onClick={() => removeCode(c.code)} />
                    </span>
                  ))}
                </div>
              )}

              {/* Pricing breakdown */}
              <div className="space-y-4 pt-6 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-bold">${subtotal()}</span>
                </div>
                {appliedCodes.map(c => (
                  <div key={c.code} className="flex justify-between text-sm text-maroon font-medium">
                    <span className="capitalize">{c.type} Applied</span>
                    <span>-{c.type === "giftcard" ? `$${c.value}` : `${(subtotal() * (c.value / 100)).toFixed(2)}`}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-gold font-bold">FREE</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-border">
                  <span className="text-2xl font-black">TOTAL</span>
                  <span className="text-2xl font-black text-maroon">${totalPrice().toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
