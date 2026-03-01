"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import { Meteors } from "@/components/magicui/meteors";
import { BorderBeam } from "@/components/magicui/border-beam";

export default function ComingSoon() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={150} />
      <Meteors number={30} />
      
      <div className="max-w-3xl w-full text-center relative z-10 space-y-12">
        <BlurFade delay={0.1}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 backdrop-blur-md mb-8">
            <Sparkles className="w-3 h-3 text-gold animate-pulse" />
            <span className="text-[10px] font-black tracking-[0.3em] uppercase text-gold">Project Mandafornia 2.0</span>
          </div>
        </BlurFade>

        <div className="space-y-6">
          <BlurFade delay={0.3}>
            <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-foreground leading-none">
              Season <br/> <span className="text-maroon">Launch</span>
            </h1>
          </BlurFade>
          <BlurFade delay={0.5}>
            <p className="text-muted-foreground text-xl md:text-2xl font-medium max-w-xl mx-auto leading-tight">
              The next evolution of Mandalay heritage is currently being archived. Arriving early 2026.
            </p>
          </BlurFade>
        </div>

        <BlurFade delay={0.7}>
          <div className="relative group p-1 w-full max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                placeholder="ACCESS@EMAIL.COM" 
                className="flex-1 bg-card border border-border p-5 rounded-2xl focus:outline-none focus:border-maroon transition-all font-black text-xs uppercase tracking-widest"
              />
              <button className="bg-foreground text-background px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform flex items-center justify-center gap-2">
                NOTIFY <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <BorderBeam size={100} duration={8} />
          </div>
        </BlurFade>

        <BlurFade delay={0.9}>
          <div className="pt-12 text-[10px] font-black uppercase tracking-[0.5em] text-muted-foreground animate-pulse">
            Establishing Connection to Mandalay Hub...
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
