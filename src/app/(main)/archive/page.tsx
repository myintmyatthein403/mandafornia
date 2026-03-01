"use client";

import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import Marquee from "@/components/magicui/marquee";
import { Lock, History, Search, Filter, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { BorderBeam } from "@/components/magicui/border-beam";

const LEGENDARY_ITEMS = [
  { id: "leg-1", name: "2024 Founding Member Hoodie", category: "Apparel", release: "JAN 2024", status: "SOLD OUT" },
  { id: "leg-2", name: "Nebula Knights #1 Black Label", category: "Comics", release: "MAR 2024", status: "SOLD OUT" },
  { id: "leg-3", name: "Ronin Prototype 00", category: "Figures", release: "JUL 2024", status: "VAULTED" },
  { id: "leg-4", name: "Cyber-Guardian Gold Variant", category: "Figures", release: "OCT 2024", status: "SOLD OUT" },
  { id: "leg-5", name: "Titan Archive First Print Tee", category: "Apparel", release: "DEC 2024", status: "VAULTED" },
  { id: "leg-6", name: "Vanguard Legacy #1 Gold CGC 9.9", category: "Comics", release: "FEB 2025", status: "SOLD OUT" },
];

export default function ArchivePage() {
  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={100} />
      
      <div className="container px-4 mx-auto relative z-10">
        <header className="mb-24">
          <BlurFade delay={0.1}>
            <span className="text-maroon font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Past Collections</span>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-none">THE <br/> VAULT</h1>
          </BlurFade>
          <BlurFade delay={0.3}>
            <p className="mt-8 text-muted-foreground text-xl md:text-2xl font-medium max-w-2xl leading-tight">
              A historical record of every legendary drop. Explore the sold-out icons that defined the Collective movement.
            </p>
          </BlurFade>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {LEGENDARY_ITEMS.map((item, i) => (
            <BlurFade key={i} delay={0.1 * i} inView>
              <div className="group relative bg-card border border-border rounded-3xl overflow-hidden p-8 flex flex-col justify-between aspect-square hover:bg-muted/50 transition-colors">
                <BorderBeam size={100} duration={12} delay={i * 2} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gold">{item.category}</span>
                    <h3 className="text-2xl font-black mt-2 leading-tight uppercase">{item.name}</h3>
                  </div>
                  <div className="p-2 bg-muted rounded-xl">
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-muted-foreground border-t border-border pt-4">
                    <span>Released</span>
                    <span className="text-foreground">{item.release}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    <span>Status</span>
                    <span className="text-maroon font-bold">{item.status}</span>
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>

        <section className="py-24 bg-moat text-white rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
          <BorderBeam duration={15} size={300} />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-8">Archival Requests</h2>
              <p className="text-white/60 text-lg font-medium mb-12">
                Looking for a vaulted item? Join our Archive Waitlist. We occasionally buy back items from private collectors to release through the Trade marketplace.
              </p>
              <button className="px-10 py-5 bg-white text-moat font-black rounded-2xl hover:scale-105 transition-transform flex items-center gap-2 uppercase tracking-widest text-xs">
                JOIN WAITLIST <History className="w-4 h-4" />
              </button>
            </div>
            <div className="flex justify-end">
              <div className="w-64 h-64 border-4 border-white/10 rounded-full flex items-center justify-center relative">
                <div className="w-48 h-48 border-4 border-gold/20 rounded-full animate-spin-slow flex items-center justify-center">
                  <ShieldCheck className="w-24 h-24 text-gold opacity-20" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
