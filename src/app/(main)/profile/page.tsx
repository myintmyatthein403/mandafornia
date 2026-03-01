"use client";

import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import { 
  User, 
  Package, 
  Repeat, 
  Settings, 
  Star, 
  ShieldCheck, 
  LogOut, 
  Trophy, 
  Zap, 
  Award, 
  Truck 
} from "lucide-react";
import { motion } from "framer-motion";
import { BorderBeam } from "@/components/magicui/border-beam";
import { NeonGradientCard } from "@/components/magicui/neon-gradient-card";
import Link from "next/link";
import { cn } from "@/lib/utils";

const COLLECTOR_RANK = {
  level: 4,
  xp: 750,
  nextLevelXp: 1000,
  title: "ARCHIVE ELITE",
  achievements: [
    { title: "First Acquisition", icon: Package, date: "JAN 2026" },
    { title: "Verified Citizen", icon: ShieldCheck, date: "FEB 2026" },
    { title: "Master Swapper", icon: Repeat, date: "FEB 2026" },
  ]
};

export default function ProfilePage() {
  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={100} />
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <BlurFade delay={0.1}>
              <NeonGradientCard borderRadius={32}>
                <div className="p-8 text-center space-y-6">
                  <div className="relative inline-block">
                    <div className="w-32 h-32 bg-muted rounded-full mx-auto relative overflow-hidden group border-4 border-maroon/20">
                      <User className="w-full h-full p-6 text-muted-foreground group-hover:scale-110 transition-transform" />
                      <div className="absolute inset-0 bg-maroon/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-maroon text-white rounded-full flex items-center justify-center font-black border-4 border-background text-xs">
                      {COLLECTOR_RANK.level}
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-black uppercase tracking-tighter text-foreground">Collector_77</h2>
                    <p className="text-gold font-bold text-[10px] tracking-[0.3em] uppercase">{COLLECTOR_RANK.title}</p>
                  </div>
                  
                  {/* XP Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-muted-foreground">
                      <span>XP: {COLLECTOR_RANK.xp}</span>
                      <span>Next: {COLLECTOR_RANK.nextLevelXp}</span>
                    </div>
                    <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(COLLECTOR_RANK.xp / COLLECTOR_RANK.nextLevelXp) * 100}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute inset-0 bg-gradient-to-r from-maroon to-gold"
                      />
                    </div>
                  </div>

                  <div className="flex justify-center gap-4">
                    <button className="p-3 bg-muted rounded-2xl hover:bg-maroon/10 hover:text-maroon transition-colors text-foreground"><Settings className="w-5 h-5" /></button>
                    <button className="p-3 bg-muted rounded-2xl hover:bg-maroon/10 hover:text-maroon transition-colors text-foreground"><LogOut className="w-5 h-5" /></button>
                  </div>
                </div>
              </NeonGradientCard>
            </BlurFade>

            <BlurFade delay={0.2}>
              <div className="bg-card border border-border rounded-3xl p-8 space-y-6 relative overflow-hidden">
                <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Award className="w-4 h-4 text-gold" /> Achievements
                </h3>
                <div className="space-y-4">
                  {COLLECTOR_RANK.achievements.map((ach, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 bg-muted/30 rounded-2xl border border-border/50">
                      <div className="p-2 bg-maroon/10 text-maroon rounded-lg">
                        <ach.icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-[10px] font-black uppercase tracking-tight text-foreground">{ach.title}</div>
                        <div className="text-[8px] font-bold text-muted-foreground uppercase">{ach.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </BlurFade>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <BlurFade delay={0.3}>
                <h1 className="text-5xl font-black tracking-tighter uppercase mb-2 text-foreground">Collector Hub</h1>
                <p className="text-muted-foreground font-medium uppercase tracking-widest text-[10px]">Level {COLLECTOR_RANK.level} — Legendary Status Track</p>
              </BlurFade>
              <BlurFade delay={0.35}>
                <Link href="/track" className="px-6 py-3 bg-muted rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-maroon/10 hover:text-maroon transition-all flex items-center gap-2 text-foreground">
                  <Truck className="w-4 h-4" /> Track Active Orders
                </Link>
              </BlurFade>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BlurFade delay={0.4}>
                <Link href="/records" className="group block relative p-8 bg-card border border-border rounded-[2.5rem] hover:border-maroon/50 transition-all h-full overflow-hidden shadow-sm">
                  <BorderBeam duration={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Package className="w-10 h-10 text-maroon mb-6" />
                  <h3 className="text-2xl font-black uppercase tracking-tighter mb-2 text-foreground">Transaction History</h3>
                  <p className="text-muted-foreground text-sm font-medium">Verify your acquisition chain and official ownership records.</p>
                </Link>
              </BlurFade>

              <BlurFade delay={0.5}>
                <Link href="/trade" className="group block relative p-8 bg-card border border-border rounded-[2.5rem] hover:border-gold/50 transition-all h-full overflow-hidden shadow-sm">
                  <BorderBeam duration={8} colorFrom="#d4af37" colorTo="#8d1b2d" className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Repeat className="w-10 h-10 text-gold mb-6" />
                  <h3 className="text-2xl font-black uppercase tracking-tighter mb-2 text-foreground">Active Exchange</h3>
                  <p className="text-muted-foreground text-sm font-medium">Coordinate pending swap proposals with the collector community.</p>
                </Link>
              </BlurFade>
            </div>

            <section className="space-y-6">
              <BlurFade delay={0.6}>
                <h3 className="text-xs font-black uppercase tracking-widest text-gold border-b border-border pb-4">Special Quests</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 bg-card border border-border rounded-3xl relative overflow-hidden group">
                    <div className="flex items-center gap-4 mb-4">
                      <Zap className="w-5 h-5 text-maroon" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-foreground">Early Adopter</span>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium mb-4">Make 3 purchases before March 2026.</p>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black text-maroon">+250 XP</span>
                      <span className="text-[8px] font-bold text-muted-foreground uppercase">Progress: 2/3</span>
                    </div>
                  </div>
                  <div className="p-6 bg-card border border-border rounded-3xl relative overflow-hidden group opacity-60">
                    <div className="flex items-center gap-4 mb-4">
                      <Trophy className="w-5 h-5 text-gold" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-foreground">Master Curator</span>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium mb-4">Hold 5 legendary items in your archive.</p>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black text-gold">+500 XP</span>
                      <span className="text-[8px] font-bold text-muted-foreground uppercase">Locked</span>
                    </div>
                  </div>
                </div>
              </BlurFade>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
