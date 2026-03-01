"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Truck, Box, ShieldCheck, MapPin, CheckCircle2, ArrowRight, History } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import { BorderBeam } from "@/components/magicui/border-beam";
import { cn } from "@/lib/utils";

const MOCK_TRACKING = {
  id: "COL-US-99283744",
  status: "IN TRANSIT",
  estimatedDelivery: "FEB 28, 2026",
  currentLocation: "DENVER, CO HUB",
  progress: 65,
  history: [
    { date: "FEB 24, 2026", time: "10:00 AM", location: "AUSTIN, TX HUB", status: "DEPARTED FACILITY", completed: true },
    { date: "FEB 24, 2026", time: "08:30 AM", location: "AUSTIN, TX HUB", status: "PROCESSED & AUTHENTICATED", completed: true },
    { date: "FEB 23, 2026", time: "04:15 PM", location: "COLLECTIVE TEXAS HUB", status: "SHIPMENT PICKED UP", completed: true },
  ]
};

export default function TrackPage() {
  const [trackingId, setTrackingId] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<typeof MOCK_TRACKING | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    // Simulate search delay
    setTimeout(() => {
      setResult(MOCK_TRACKING);
      setIsSearching(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={100} />
      
      <div className="container max-w-4xl px-4 mx-auto relative z-10">
        <header className="mb-16 text-center">
          <BlurFade delay={0.1}>
            <span className="text-gold font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Archive Logistics</span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-foreground">TRACK <br/> <span className="text-maroon">SHIPMENT</span></h1>
          </BlurFade>
        </header>

        <BlurFade delay={0.2}>
          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto mb-20 group">
            <div className="flex flex-col sm:flex-row gap-4 p-2 bg-card border border-border rounded-[2rem] shadow-2xl relative overflow-hidden">
              <BorderBeam size={100} duration={8} className="opacity-0 group-focus-within:opacity-100 transition-opacity" />
              <div className="flex-1 relative flex items-center">
                <Search className="absolute left-6 w-5 h-5 text-muted-foreground" />
                <input 
                  required
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  placeholder="ENTER TRACKING ID (e.g. COL-US-...)" 
                  className="w-full pl-16 pr-6 py-6 bg-transparent focus:outline-none font-black text-xs uppercase tracking-widest text-foreground"
                />
              </div>
              <button 
                disabled={isSearching}
                type="submit"
                className="bg-foreground text-background px-10 py-6 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
              >
                {isSearching ? "LOCATING..." : "SEARCH"}
              </button>
            </div>
          </form>
        </BlurFade>

        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Main Status Card */}
              <div className="p-10 bg-card border border-border rounded-[3rem] relative overflow-hidden">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-gold">Current Status</span>
                      <span className="px-3 py-1 bg-maroon text-white text-[8px] font-black rounded-full animate-pulse">{result.status}</span>
                    </div>
                    <h2 className="text-3xl font-black uppercase tracking-tight text-foreground">{result.currentLocation}</h2>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground block mb-1">Est. Arrival</span>
                    <span className="text-2xl font-black text-foreground">{result.estimatedDelivery}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-4 bg-muted rounded-full overflow-hidden mb-4">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${result.progress}%` }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute inset-0 bg-maroon"
                  />
                </div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground font-mono">
                  <span>Hub Pickup</span>
                  <span className="text-maroon">In Transit</span>
                  <span>Delivered</span>
                </div>
              </div>

              {/* Activity Log */}
              <div className="p-10 bg-card border border-border rounded-[3rem] space-y-10">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gold border-b border-border pb-6 flex items-center gap-3">
                  <History className="w-4 h-4" /> Transit History
                </h3>
                <div className="space-y-12">
                  {result.history.map((event, i) => (
                    <div key={i} className="flex gap-8 relative">
                      {i !== result.history.length - 1 && (
                        <div className="absolute left-[15px] top-10 w-[2px] h-12 bg-muted" />
                      )}
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10",
                        event.completed ? "bg-maroon text-white" : "bg-muted text-muted-foreground"
                      )}>
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <h4 className="font-black uppercase tracking-tight text-sm text-foreground">{event.status}</h4>
                          <p className="text-[10px] font-bold text-muted-foreground uppercase">{event.location}</p>
                        </div>
                        <div className="text-right flex flex-col items-end">
                          <div className="text-xs font-black uppercase text-foreground">{event.date}</div>
                          <div className="text-[10px] font-bold text-muted-foreground uppercase">{event.time}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
