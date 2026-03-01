"use client";

import { useParams, useRouter } from "next/navigation";
import { MOCK_RECORDS } from "@/data/records";
import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import { ArrowLeft, Package, Repeat, ShieldCheck, MapPin, Calendar, CreditCard, Info } from "lucide-react";
import Link from "next/link";
import { BorderBeam } from "@/components/magicui/border-beam";
import { cn } from "@/lib/utils";

export default function RecordDetailPage() {
  const params = useParams();
  const router = useRouter();
  
  const record = MOCK_RECORDS.find((r) => r.id === params.id);

  if (!record) {
    return (
      <div className="container px-4 py-20 mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Record Not Found</h1>
        <Link href="/records" className="text-maroon underline font-black">Back to Records</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={100} />
      
      <div className="container max-w-4xl px-4 mx-auto relative z-10">
        <button 
          onClick={() => router.push("/records")}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-maroon transition-colors mb-12 font-bold text-xs tracking-widest uppercase group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> BACK TO RECORDS
        </button>

        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <BlurFade delay={0.1}>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-maroon/10 text-maroon text-[10px] font-black uppercase tracking-widest rounded-lg">
                  {record.type}
                </span>
                <span className="text-muted-foreground font-bold text-xs uppercase tracking-widest">
                  #{record.id}
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-tight">
                Transaction <br/> <span className="text-maroon">Manifest</span>
              </h1>
            </div>
          </BlurFade>
          
          <BlurFade delay={0.2}>
            <div className="p-8 bg-card border border-border rounded-[2rem] text-right relative overflow-hidden">
              <BorderBeam size={80} duration={6} />
              <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Total Amount</div>
              <div className="text-4xl font-black text-foreground">{record.amount}</div>
              <div className="text-[10px] font-bold text-maroon uppercase tracking-widest mt-2">{record.status}</div>
            </div>
          </BlurFade>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Detail Cards */}
          <BlurFade delay={0.3}>
            <div className="p-8 bg-card border border-border rounded-[2rem] h-full space-y-6">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gold border-b border-border pb-4">Object Identity</h3>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-muted rounded-xl">
                  {record.type === "PURCHASE" ? <Package className="w-5 h-5" /> : <Repeat className="w-5 h-5" />}
                </div>
                <div>
                  <div className="text-[10px] font-black text-muted-foreground uppercase mb-1">Item Name</div>
                  <div className="text-lg font-black uppercase tracking-tight">{record.item}</div>
                  <p className="text-sm text-muted-foreground mt-2 font-medium">{record.details}</p>
                </div>
              </div>
            </div>
          </BlurFade>

          <BlurFade delay={0.4}>
            <div className="p-8 bg-card border border-border rounded-[2rem] h-full space-y-6">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gold border-b border-border pb-4">Verification</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-muted rounded-xl text-maroon">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-muted-foreground uppercase mb-1">Processed On</div>
                    <div className="text-sm font-black uppercase">{record.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-muted rounded-xl text-maroon">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-muted-foreground uppercase mb-1">Archive Hub</div>
                    <div className="text-sm font-black uppercase">{record.location}</div>
                  </div>
                </div>
              </div>
            </div>
          </BlurFade>
        </div>

        {/* Tracking Section if available */}
        {record.trackingNumber && (
          <BlurFade delay={0.5}>
            <div className="p-8 bg-moat text-white rounded-[2.5rem] relative overflow-hidden mb-12">
              <BorderBeam size={200} duration={10} colorFrom="#d4af37" colorTo="#ffffff" />
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-white/10 rounded-2xl">
                    <ShieldCheck className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight">Active Tracking</h3>
                    <p className="text-white/60 text-xs font-bold uppercase tracking-widest">{record.trackingNumber}</p>
                  </div>
                </div>
                <button className="px-8 py-4 bg-white text-moat font-black rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-transform">
                  TRACK SHIPMENT
                </button>
              </div>
            </div>
          </BlurFade>
        )}

        {/* Help section */}
        <BlurFade delay={0.6}>
          <div className="flex items-start gap-4 p-6 bg-muted/30 border border-border rounded-2xl">
            <Info className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground font-medium leading-relaxed uppercase tracking-tighter">
              All transaction records are permanently archived in the Collective US ledger. For disputes or official authenticity documentation requests, please contact our legal department at <span className="text-foreground font-black">compliance@collectivearchive.us</span>.
            </p>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
