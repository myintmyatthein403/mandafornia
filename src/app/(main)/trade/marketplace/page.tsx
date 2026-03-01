"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Search, Filter, History, Repeat, ShieldCheck, Heart } from "lucide-react";
import Link from "next/link";
import Particles from "@/components/magicui/particles";
import BlurFade from "@/components/magicui/blur-fade";
import Marquee from "@/components/magicui/marquee";
import { BorderBeam } from "@/components/magicui/border-beam";
import { PRODUCTS } from "@/data/products";
import Image from "next/image";

const ARCHIVE_LISTINGS = [
  {
    id: "arch-1",
    name: "2024 Genesis Hoodie (Midnight)",
    price: 120, // Estimated trade value
    owner: "Collector_01",
    condition: "Mint",
    category: "Apparel",
  },
  {
    id: "arch-2",
    name: "Royal Palace Sample Cap",
    price: 85,
    owner: "Heritage_Hunter",
    condition: "Good",
    category: "Accessories",
  },
  {
    id: "arch-3",
    name: "Irrawaddy 1st Edition Tote",
    price: 45,
    owner: "Mandalay_Soul",
    condition: "Fair",
    category: "Accessories",
  },
  {
    id: "arch-4",
    name: "MDY Retro Tee (Gold Leaf)",
    price: 95,
    owner: "Street_Artisan",
    condition: "Mint",
    category: "Apparel",
  },
];

export default function MarketplacePage() {
  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0" quantity={60} />
      
      <div className="container px-4 mx-auto relative z-10">
        <Link href="/trade" className="inline-flex items-center gap-2 text-muted-foreground hover:text-maroon transition-colors mb-12 font-bold text-xs tracking-widest uppercase">
          <ArrowLeft className="w-4 h-4" /> BACK TO TRADE
        </Link>

        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <BlurFade delay={0.1}>
            <span className="text-gold font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Archive Exchange</span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">THE <br/> MARKET</h1>
          </BlurFade>
          
          <BlurFade delay={0.2}>
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input placeholder="SEARCH ARCHIVE..." className="bg-muted/50 border border-border pl-12 pr-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest focus:outline-none focus:border-maroon" />
              </div>
              <button className="p-4 bg-muted/50 border border-border rounded-2xl hover:border-maroon transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </BlurFade>
        </header>

        {/* Live Ticker */}
        <div className="mb-16 bg-maroon text-white py-4 -mx-4 overflow-hidden">
          <Marquee className="[--duration:30s]">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-sm font-black uppercase tracking-[0.2em] mx-12 flex items-center gap-4">
                <Repeat className="w-4 h-4" /> RECENT EXCHANGE: GENESIS HOODIE FOR 2025 CREWNECK + $20
              </span>
            ))}
          </Marquee>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ARCHIVE_LISTINGS.map((item, idx) => (
            <BlurFade key={item.id} delay={0.1 * idx} inView>
              <div className="group relative bg-card border border-border rounded-[2rem] overflow-hidden p-8 flex flex-col md:flex-row gap-8 hover:shadow-2xl transition-all duration-500">
                <BorderBeam size={150} duration={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="w-full md:w-48 aspect-square bg-muted rounded-2xl relative overflow-hidden flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-maroon/10 to-gold/10 flex items-center justify-center text-maroon/20 font-black text-4xl">
                    {item.name[0]}
                  </div>
                  <div className="absolute top-3 left-3 px-2 py-1 bg-background/80 backdrop-blur-sm rounded-lg text-[8px] font-black uppercase tracking-widest border border-border">
                    {item.condition}
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-black text-gold uppercase tracking-widest">{item.category}</span>
                      <button className="text-muted-foreground hover:text-maroon transition-colors">
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 className="text-2xl font-black tracking-tight mb-2 uppercase">{item.name}</h3>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-tighter flex items-center gap-2">
                      <History className="w-3 h-3" /> Owner: {item.owner}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-8">
                    <div>
                      <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-1">Trade Value</span>
                      <span className="text-2xl font-black text-maroon">${item.price}</span>
                    </div>
                    <Link 
                      href={`/trade/propose/${item.id}`}
                      className="px-6 py-3 bg-foreground text-background font-black rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-transform block"
                    >
                      PROPOSE SWAP
                    </Link>
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>

        {/* Middleman Badge */}
        <BlurFade inView delay={0.5}>
          <div className="mt-24 p-12 bg-moat text-white rounded-[3rem] text-center relative overflow-hidden">
            <BorderBeam duration={15} />
            <div className="relative z-10">
              <div className="p-4 bg-white/10 rounded-2xl w-fit mx-auto mb-8">
                <ShieldCheck className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-3xl font-black mb-4 uppercase">Authenticated Swap Service</h2>
              <p className="max-w-xl mx-auto text-white/60 font-medium">
                All marketplace exchanges are routed through our Mandalay workshop for physical authentication before reaching the new owner. Heritage integrity is our priority.
              </p>
            </div>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
