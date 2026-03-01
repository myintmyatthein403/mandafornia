"use client";

import { motion } from "framer-motion";
import { ArrowRight, RefreshCcw, ShieldCheck, Zap, History, Scale } from "lucide-react";
import Link from "next/link";
import Particles from "@/components/magicui/particles";
import { Meteors } from "@/components/magicui/meteors";
import { NeonGradientCard } from "@/components/magicui/neon-gradient-card";
import BlurFade from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

export default function TradePage() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={100} />
      
      <div className="container px-4 py-24 mx-auto relative z-10">
        <header className="mb-20 text-center">
          <BlurFade delay={0.1}>
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-maroon/10 bg-maroon/5 backdrop-blur-md">
              <RefreshCcw className="w-3 h-3 text-maroon animate-spin-slow" />
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-maroon">Heritage Lifecycle</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 text-foreground leading-none">
              TRADE <br/> <span className="text-maroon">ARCHIVE</span>
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground text-lg md:text-xl font-medium">
              Join our sustainable heritage cycle. Trade in your pre-loved Mandafornia pieces for 2026 store credit or exchange for unique archive drops.
            </p>
          </BlurFade>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {/* Trade Card 1 */}
          <BlurFade delay={0.3}>
            <NeonGradientCard className="h-full">
              <div className="p-12 h-full flex flex-col justify-between relative overflow-hidden group">
                <Meteors number={15} />
                <div className="relative z-10">
                  <div className="p-4 bg-maroon/10 rounded-2xl w-fit mb-8">
                    <History className="w-8 h-8 text-maroon" />
                  </div>
                  <h2 className="text-3xl font-black mb-6 uppercase tracking-tight">VINTAGE BUY-BACK</h2>
                  <p className="text-muted-foreground mb-12 text-lg leading-relaxed">
                    Own a piece from our early 2024 collections? We'll buy it back at up to 40% of its current market value in store credit. 
                    Preserving the history of Mandalay streetwear, one piece at a time.
                  </p>
                </div>
                <Link 
                  href="/trade/evaluation"
                  className="relative px-8 py-4 bg-foreground text-background font-black rounded-xl hover:scale-105 transition-transform group/btn w-fit block"
                >
                  <span className="flex items-center gap-2">
                    START EVALUATION
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                  <BorderBeam size={80} duration={6} />
                </Link>
              </div>
            </NeonGradientCard>
          </BlurFade>

          {/* Trade Card 2 */}
          <BlurFade delay={0.4}>
            <NeonGradientCard 
              className="h-full"
              neonColors={{ firstColor: "#d4af37", secondColor: "#8d1b2d" }}
            >
              <div className="p-12 h-full flex flex-col justify-between relative overflow-hidden group">
                <Meteors number={15} />
                <div className="relative z-10">
                  <div className="p-4 bg-gold/10 rounded-2xl w-fit mb-8">
                    <Scale className="w-8 h-8 text-gold" />
                  </div>
                  <h2 className="text-3xl font-black mb-6 uppercase tracking-tight">ARCHIVE EXCHANGE</h2>
                  <p className="text-muted-foreground mb-12 text-lg leading-relaxed">
                    Directly swap your current items for limited edition archive pieces from other collectors. 
                    Our authenticated middleman service ensures a safe and premium heritage exchange.
                  </p>
                </div>
                <Link 
                  href="/trade/marketplace"
                  className="relative px-8 py-4 bg-foreground text-background font-black rounded-xl hover:scale-105 transition-transform group/btn w-fit block"
                >
                  <span className="flex items-center gap-2">
                    EXPLORE MARKETPLACE
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                  <BorderBeam size={80} duration={6} colorFrom="#d4af37" colorTo="#8d1b2d" />
                </Link>
              </div>
            </NeonGradientCard>
          </BlurFade>
        </div>

        {/* How it works */}
        <section className="py-20 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                icon: Zap, 
                title: "AUTHENTICATE", 
                desc: "Send us high-res photos of your piece's heritage tags and MDY authenticity serial." 
              },
              { 
                icon: Scale, 
                title: "VALUATION", 
                desc: "Our curators provide a quote within 24 hours based on condition and rarity." 
              },
              { 
                icon: ShieldCheck, 
                title: "SHIP & EARN", 
                desc: "Ship your piece for free and receive instant store credit upon arrival." 
              }
            ].map((step, idx) => (
              <BlurFade key={step.title} delay={0.5 + (idx * 0.1)}>
                <div className="flex flex-col gap-4">
                  <step.icon className="w-10 h-10 text-maroon" />
                  <h3 className="text-xl font-black tracking-tight uppercase">{step.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{step.desc}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
