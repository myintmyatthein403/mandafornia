"use client";

import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import { History, ArrowRight, Package, Repeat, Search, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { MOCK_RECORDS } from "@/data/records";

export default function RecordsPage() {
  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={100} />
      
      <div className="container px-4 mx-auto relative z-10">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <BlurFade delay={0.1}>
            <span className="text-maroon font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Transaction Ledger</span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">THE <br/> RECORDS</h1>
          </BlurFade>
          
          <BlurFade delay={0.2}>
            <button className="flex items-center gap-2 px-6 py-3 bg-muted rounded-xl font-black text-[10px] tracking-widest uppercase hover:bg-maroon/10 hover:text-maroon transition-all">
              <Download className="w-4 h-4" /> Export Archive
            </button>
          </BlurFade>
        </header>

        <div className="space-y-4">
          {MOCK_RECORDS.map((record, i) => (
            <BlurFade key={record.id} delay={0.1 * i} inView>
              <Link href={`/records/${record.id}`} className="block">
                <div className="group bg-card border border-border rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-maroon/30 transition-all cursor-pointer">
                  <div className="flex items-center gap-6">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                      record.type === "PURCHASE" ? "bg-blue-500/10 text-blue-500" : "bg-gold/10 text-gold"
                    )}>
                      {record.type === "PURCHASE" ? <Package className="w-6 h-6" /> : <Repeat className="w-6 h-6" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[8px] font-black tracking-widest uppercase px-2 py-0.5 bg-muted rounded text-muted-foreground">{record.type}</span>
                        <span className="text-[10px] font-bold text-muted-foreground">{record.id}</span>
                      </div>
                      <h3 className="text-lg font-black uppercase tracking-tight text-foreground">{record.item}</h3>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-row items-center justify-between md:gap-12 border-t md:border-t-0 border-border pt-4 md:pt-0">
                    <div className="text-right hidden md:block">
                      <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Date</div>
                      <div className="text-xs font-bold uppercase">{record.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Status</div>
                      <div className="text-xs font-black text-maroon uppercase">{record.status}</div>
                    </div>
                    <div className="text-right min-w-[100px]">
                      <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Amount</div>
                      <div className="text-lg font-black text-foreground">{record.amount}</div>
                    </div>
                    <div className="p-3 bg-muted rounded-xl group-hover:bg-foreground group-hover:text-background transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </BlurFade>
          ))}
        </div>

        <BlurFade delay={0.6} inView>
          <div className="mt-16 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">End of current archive record</p>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
