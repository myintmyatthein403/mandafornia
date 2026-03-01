"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Repeat, ArrowRight, ShieldCheck, CheckCircle2, Info, Plus, X } from "lucide-react";
import Link from "next/link";
import { BorderBeam } from "@/components/magicui/border-beam";
import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Mock user's initial collection
const INITIAL_COLLECTION = [
  { id: "u-1", name: "2025 Mandalay Hill Tee", condition: "Mint" },
  { id: "u-2", name: "Classic MDY Logo Cap", condition: "Good" },
];

const ARCHIVE_LISTINGS = [
  { id: "arch-1", name: "2024 Genesis Hoodie (Midnight)", price: 120, owner: "Collector_01", condition: "Mint" },
  { id: "arch-2", name: "Royal Palace Sample Cap", price: 85, owner: "Heritage_Hunter", condition: "Good" },
  { id: "arch-3", name: "Irrawaddy 1st Edition Tote", price: 45, owner: "Mandalay_Soul", condition: "Fair" },
  { id: "arch-4", name: "MDY Retro Tee (Gold Leaf)", price: 95, owner: "Street_Artisan", condition: "Mint" },
];

export default function ProposeSwapPage() {
  const params = useParams();
  const router = useRouter();
  
  // State
  const [collection, setCollection] = useState(INITIAL_COLLECTION);
  const [selectedMyItem, setSelectedMyItem] = useState<string | null>(null);
  const [cashOffer, setCashOffer] = useState("0");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({ name: "", condition: "Mint" });

  const targetItem = ARCHIVE_LISTINGS.find(item => item.id === params.id);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name) return;
    
    const id = `u-${Date.now()}`;
    const addedItem = { id, name: newItem.name, condition: newItem.condition };
    setCollection([...collection, addedItem]);
    setSelectedMyItem(id);
    setShowAddModal(false);
    setNewItem({ name: "", condition: "Mint" });
  };

  const handleRemoveItem = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setCollection(collection.filter(item => item.id !== id));
    if (selectedMyItem === id) setSelectedMyItem(null);
  };

  if (!targetItem) return <div className="p-20 text-center font-black">ITEM NOT FOUND</div>;

  if (isSubmitted) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4 bg-background relative overflow-hidden">
        <Particles className="absolute inset-0" quantity={50} />
        <BlurFade>
          <div className="max-w-md w-full text-center space-y-8 relative z-10">
            <div className="w-24 h-24 bg-maroon/10 text-maroon rounded-full flex items-center justify-center mx-auto animate-in zoom-in duration-500">
              <Repeat className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-black tracking-tighter uppercase">Proposal Sent</h1>
            <p className="text-muted-foreground font-medium px-4">
              Your swap proposal has been sent to <span className="text-foreground font-bold">{targetItem.owner}</span>. 
              You will be notified once they accept or counter-offer.
            </p>
            <Link href="/trade/marketplace" className="block py-4 bg-foreground text-background font-black rounded-xl uppercase tracking-widest text-xs mx-4">Return to Market</Link>
          </div>
        </BlurFade>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0" quantity={80} />
      
      <div className="container max-w-5xl px-4 mx-auto relative z-10">
        <button 
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-maroon transition-colors mb-12 font-bold text-xs tracking-widest uppercase"
        >
          <ArrowLeft className="w-4 h-4" /> BACK TO MARKET
        </button>

        <header className="mb-16">
          <BlurFade delay={0.1}>
            <span className="text-gold font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Archive Exchange</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">Propose <br/> A Swap</h1>
          </BlurFade>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Your Offering */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-gold mb-2">Your Offering</span>
              <div className="grid grid-cols-1 gap-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                {collection.map(item => (
                  <div key={item.id} className="relative group">
                    <button 
                      onClick={() => setSelectedMyItem(item.id)}
                      className={cn(
                        "w-full relative p-6 rounded-3xl border-2 transition-all flex items-center gap-6 text-left pr-12",
                        selectedMyItem === item.id ? "border-maroon bg-maroon/5 shadow-xl scale-[1.02]" : "border-border bg-card hover:border-maroon/50"
                      )}
                    >
                      <div className="w-16 h-16 bg-muted rounded-xl flex-shrink-0 flex items-center justify-center font-black text-maroon/20 text-xl uppercase">
                        {item.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-black text-sm uppercase tracking-tight truncate">{item.name}</h4>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">{item.condition} Condition</p>
                      </div>
                      {selectedMyItem === item.id && <CheckCircle2 className="flex-shrink-0 w-5 h-5 text-maroon animate-in zoom-in" />}
                    </button>
                    
                    <button
                      onClick={(e) => handleRemoveItem(e, item.id)}
                      className="absolute top-2 right-2 p-2 text-muted-foreground/50 hover:text-maroon hover:bg-maroon/10 rounded-full transition-all opacity-0 group-hover:opacity-100 z-10"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="p-6 rounded-3xl border-2 border-dashed border-border flex items-center justify-center gap-3 hover:bg-muted transition-colors group"
                >
                  <Plus className="w-4 h-4 text-muted-foreground group-hover:text-maroon transition-colors" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover:text-foreground">Add Custom Item</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gold">Cash on Top (Optional)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-muted-foreground">$</span>
                <input 
                  type="number" 
                  value={cashOffer}
                  onChange={(e) => setCashOffer(e.target.value)}
                  className="w-full bg-muted/50 border border-border p-4 pl-8 rounded-2xl focus:outline-none focus:border-maroon font-black" 
                />
              </div>
            </div>
          </div>

          {/* Center Icon */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-moat text-white rounded-full flex items-center justify-center shadow-2xl relative">
              <BorderBeam size={40} duration={4} />
              <Repeat className="w-8 h-8 animate-spin-slow" />
            </div>
          </div>

          {/* Requesting Item */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-2 mb-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-gold">Requesting From {targetItem.owner}</span>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-8">
              <div className="aspect-square bg-muted rounded-2xl mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-maroon/10 to-gold/10 flex items-center justify-center text-maroon/20 font-black text-6xl">
                  {targetItem.name[0]}
                </div>
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight mb-2">{targetItem.name}</h3>
              <div className="flex justify-between items-center">
                <span className="px-3 py-1 bg-muted rounded-lg text-[8px] font-black uppercase tracking-widest border border-border">{targetItem.condition} Condition</span>
                <span className="text-xl font-black text-maroon">${targetItem.price} EST.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-20 pt-12 border-t border-border flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4 text-muted-foreground">
            <Info className="w-5 h-5 flex-shrink-0" />
            <p className="text-[10px] font-black uppercase tracking-widest max-w-xs leading-relaxed">
              Swaps are pending physical authentication at our Mandalay hub. Heritage integrity is our priority.
            </p>
          </div>
          
          <button 
            disabled={!selectedMyItem}
            onClick={() => setIsSubmitted(true)}
            className={cn(
              "px-12 py-5 font-black rounded-2xl flex items-center gap-3 transition-all w-full md:w-auto justify-center",
              selectedMyItem 
                ? "bg-maroon text-white hover:scale-105 shadow-2xl shadow-maroon/20" 
                : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
            )}
          >
            SEND SWAP PROPOSAL <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Add Item Modal */}
      <AnimatePresence>
        {showAddModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-md p-8 bg-background border border-border rounded-[2.5rem] shadow-2xl"
            >
              <div className="relative">
                <BorderBeam size={100} duration={6} />
                <h2 className="text-3xl font-black uppercase tracking-tighter mb-8">Add to Offering</h2>
                <form onSubmit={handleAddItem} className="space-y-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Product Name</label>
                    <input 
                      required
                      autoFocus
                      value={newItem.name}
                      onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                      placeholder="e.g. 2024 ARCHIVE TEE"
                      className="bg-muted/50 border border-border p-4 rounded-xl focus:outline-none focus:border-maroon font-black text-xs uppercase" 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Current Condition</label>
                    <select 
                      value={newItem.condition}
                      onChange={(e) => setNewItem({...newItem, condition: e.target.value})}
                      className="bg-muted/50 border border-border p-4 rounded-xl focus:outline-none focus:border-maroon font-black text-xs appearance-none"
                    >
                      <option>Mint</option>
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                    </select>
                  </div>
                  <div className="pt-4 flex gap-4">
                    <button 
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="flex-1 py-4 border border-border font-black rounded-xl text-[10px] uppercase tracking-widest"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex-[2] py-4 bg-maroon text-white font-black rounded-xl text-[10px] uppercase tracking-widest"
                    >
                      Add to Collection
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
