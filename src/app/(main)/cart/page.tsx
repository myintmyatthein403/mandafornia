"use client";

import { useCart } from "@/store/use-cart";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CartPage() {
  const { items, addItem, removeItem, clearCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="bg-muted p-8 rounded-full mb-6">
          <ShoppingBag className="w-12 h-12 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-black mb-4">YOUR BAG IS EMPTY</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added any heritage pieces yet.</p>
        <Link 
          href="/shop" 
          className="px-8 py-4 bg-maroon text-white font-bold rounded-full hover:bg-maroon/90 transition-all"
        >
          START SHOPPING
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-16 bg-background">
      <div className="container px-4 mx-auto">
        <h1 className="text-4xl md:text-6xl font-black mb-12 tracking-tight text-moat">YOUR BAG</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Items List */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {items.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-6 pb-8 border-b border-border items-center"
              >
                <div className="w-24 h-24 sm:w-32 sm:h-32 relative bg-muted rounded-2xl overflow-hidden flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-maroon/10 to-gold/10 flex items-center justify-center text-maroon/20 font-bold text-2xl">
                    {item.name[0]}
                  </div>
                  {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
                </div>

                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[10px] font-bold text-gold uppercase tracking-widest">{item.category}</span>
                      <h3 className="text-lg font-bold text-moat">{item.name}</h3>
                    </div>
                    <p className="text-lg font-black text-maroon">${item.price * item.quantity}</p>
                  </div>

                  <div className="flex justify-between items-center mt-auto">
                    <div className="flex items-center border border-border rounded-lg overflow-hidden">
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2 hover:bg-muted transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 font-bold text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => addItem(item)}
                        className="p-2 hover:bg-muted transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => {
                        // Custom logic to remove all of this item
                        for(let i=0; i<item.quantity; i++) removeItem(item.id);
                      }}
                      className="text-muted-foreground hover:text-maroon transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
            
            <button 
              onClick={clearCart}
              className="text-sm font-bold text-muted-foreground hover:text-maroon transition-colors self-start"
            >
              CLEAR BAG
            </button>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-muted/50 rounded-3xl p-8 sticky top-24">
              <h2 className="text-2xl font-black mb-6">SUMMARY</h2>
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex justify-between">
                  <span className="text-muted-foreground font-medium">Subtotal</span>
                  <span className="font-bold">${totalPrice()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground font-medium">Shipping</span>
                  <span className="text-gold font-bold">FREE</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-border">
                  <span className="text-xl font-black">TOTAL</span>
                  <span className="text-xl font-black text-maroon">${totalPrice()}</span>
                </div>
              </div>

              <button className="w-full py-4 bg-maroon text-white font-black rounded-xl hover:bg-maroon/90 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-maroon/20 mb-4">
                CHECKOUT NOW
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-[10px] text-center text-muted-foreground uppercase font-bold tracking-widest">
                Secure heritage payment guaranteed
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
