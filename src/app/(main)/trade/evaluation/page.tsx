"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Camera, Upload, ShieldCheck, CheckCircle2, ChevronRight, Zap } from "lucide-react";
import Link from "next/link";
import { BorderBeam } from "@/components/magicui/border-beam";
import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";

export default function EvaluationPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  if (step === 4) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-background relative overflow-hidden">
        <Particles className="absolute inset-0" quantity={50} />
        <BlurFade>
          <div className="max-w-md w-full text-center space-y-8 relative z-10">
            <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto animate-in zoom-in duration-500">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-black tracking-tighter uppercase">Evaluation Received</h1>
            <p className="text-muted-foreground font-medium">Our archive curators will review your submission and provide a quote within 24 hours via email.</p>
            <Link href="/trade" className="block py-4 bg-maroon text-white font-black rounded-xl">RETURN TO TRADE ARCHIVE</Link>
          </div>
        </BlurFade>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0" quantity={80} />
      
      <div className="container max-w-3xl px-4 mx-auto relative z-10">
        <Link href="/trade" className="inline-flex items-center gap-2 text-muted-foreground hover:text-maroon transition-colors mb-12 font-bold text-xs tracking-widest">
          <ArrowLeft className="w-4 h-4" /> BACK TO TRADE
        </Link>

        <header className="mb-16">
          <BlurFade delay={0.1}>
            <span className="text-gold font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Archive Submission</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">Evaluate <br/> Your Piece</h1>
          </BlurFade>
        </header>

        {/* Stepper UI */}
        <div className="flex gap-2 mb-12">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= i ? "bg-maroon" : "bg-muted"}`} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Product Type</label>
                  <select className="bg-muted/50 border border-border p-4 rounded-xl focus:outline-none focus:border-maroon appearance-none">
                    <option>Apparel (Tees, Hoodies)</option>
                    <option>Accessories (Hats, Bags)</option>
                    <option>Limited Edition Drop</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Approximate Year</label>
                  <select className="bg-muted/50 border border-border p-4 rounded-xl focus:outline-none focus:border-maroon appearance-none">
                    <option>2024 Collection</option>
                    <option>2025 Collection</option>
                    <option>Pre-Release / Sample</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Condition Details</label>
                <textarea 
                  placeholder="Describe any wear, fading, or unique marks..."
                  className="bg-muted/50 border border-border p-4 rounded-xl focus:outline-none focus:border-maroon h-32 resize-none" 
                />
              </div>
              <button onClick={nextStep} className="w-full py-5 bg-foreground text-background font-black rounded-xl flex items-center justify-center gap-2 group">
                CONTINUE TO MEDIA <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-maroon hover:bg-maroon/5 transition-all cursor-pointer group">
                  <div className="p-4 bg-muted rounded-2xl group-hover:bg-maroon/10 group-hover:text-maroon transition-colors">
                    <Camera className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest">Add Front View</span>
                </div>
                <div className="aspect-square border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-maroon hover:bg-maroon/5 transition-all cursor-pointer group">
                  <div className="p-4 bg-muted rounded-2xl group-hover:bg-maroon/10 group-hover:text-maroon transition-colors">
                    <Upload className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest">Heritage Tags</span>
                </div>
              </div>
              <div className="p-6 bg-gold/5 border border-gold/20 rounded-2xl flex gap-4">
                <Zap className="w-6 h-6 text-gold flex-shrink-0" />
                <p className="text-xs font-medium text-gold/80 leading-relaxed uppercase tracking-tighter">
                  Tip: Clear, high-resolution photos of the "MDY" authenticity tags will result in a faster and more accurate valuation.
                </p>
              </div>
              <div className="flex gap-4">
                <button onClick={prevStep} className="flex-1 py-5 border border-border font-black rounded-xl uppercase tracking-widest text-xs">Back</button>
                <button onClick={nextStep} className="flex-[2] py-5 bg-foreground text-background font-black rounded-xl flex items-center justify-center gap-2 uppercase tracking-widest text-xs">Verify & Review</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-10">
                <BorderBeam duration={8} />
                <div className="space-y-6">
                  <div className="flex items-center gap-3 text-maroon mb-8">
                    <ShieldCheck className="w-6 h-6" />
                    <h3 className="text-xl font-black uppercase tracking-tight">Identity Confirmation</h3>
                  </div>
                  <div className="space-y-4">
                    <input placeholder="FULL NAME" className="w-full bg-muted/50 border border-border p-4 rounded-xl focus:outline-none focus:border-maroon font-bold text-xs" />
                    <input placeholder="EMAIL ADDRESS" className="w-full bg-muted/50 border border-border p-4 rounded-xl focus:outline-none focus:border-maroon font-bold text-xs" />
                  </div>
                  <div className="pt-6 border-t border-border flex items-center gap-4">
                    <input type="checkbox" className="w-5 h-5 rounded accent-maroon" />
                    <span className="text-[10px] font-black text-muted-foreground uppercase leading-none tracking-tighter">I certify this is an authentic Mandafornia product.</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button onClick={prevStep} className="flex-1 py-5 border border-border font-black rounded-xl uppercase tracking-widest text-xs">Back</button>
                <button 
                  onClick={() => {
                    setIsSubmitting(true);
                    setTimeout(() => {
                      setIsSubmitting(false);
                      nextStep();
                    }, 2000);
                  }} 
                  disabled={isSubmitting}
                  className="flex-[2] py-5 bg-maroon text-white font-black rounded-xl flex items-center justify-center gap-2 uppercase tracking-widest text-xs relative overflow-hidden"
                >
                  {isSubmitting ? "PROCESSING..." : "SUBMIT FOR REVIEW"}
                  {isSubmitting && <motion.div className="absolute bottom-0 left-0 h-1 bg-white/30" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2 }} />}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
