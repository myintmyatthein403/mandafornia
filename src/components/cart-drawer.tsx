"use client";

import { useCart } from "@/store/use-cart";
import { useUI } from "@/store/use-ui";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export function CartDrawer() {
  const { isCartOpen, closeCart } = useUI();
  const { items, addItem, removeItem, totalPrice, totalItems } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-[101] h-full w-full max-w-md bg-background shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-maroon" />
                <h2 className="text-xl font-black uppercase tracking-tighter">Your Bag ({totalItems()})</h2>
              </div>
              <button 
                onClick={closeCart}
                className="p-2 hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-muted p-6 rounded-full mb-4">
                    <ShoppingBag className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Your bag is empty</p>
                  <button 
                    onClick={closeCart}
                    className="mt-6 text-maroon font-black underline underline-offset-4 uppercase text-sm"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-6 border-b border-border last:border-0">
                      <div className="w-20 h-20 relative bg-muted rounded-xl overflow-hidden flex-shrink-0">
                        <div className="absolute inset-0 bg-gradient-to-br from-maroon/10 to-gold/10 flex items-center justify-center text-maroon/20 font-bold text-xl">
                          {item.name[0]}
                        </div>
                        {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between gap-2">
                          <h3 className="text-sm font-bold text-moat leading-tight line-clamp-2">{item.name}</h3>
                          <p className="text-sm font-black text-maroon">${item.price * item.quantity}</p>
                        </div>
                        
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-border rounded-lg scale-90 -ml-2">
                            <button 
                              onClick={() => removeItem(item.id)}
                              className="p-1 hover:bg-muted transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 font-bold text-xs">{item.quantity}</span>
                            <button 
                              onClick={() => addItem(item)}
                              className="p-1 hover:bg-muted transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => {
                              // Custom logic to remove all
                              for(let i=0; i<item.quantity; i++) removeItem(item.id);
                            }}
                            className="text-muted-foreground hover:text-maroon transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-muted/30 border-t border-border space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Subtotal</span>
                  <span className="text-2xl font-black text-moat">${totalPrice()}</span>
                </div>
                
                <Link 
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full py-4 bg-maroon text-white font-black rounded-xl hover:bg-maroon/90 transition-all flex items-center justify-center gap-3 group shadow-xl shadow-maroon/20"
                >
                  PROCEED TO CHECKOUT
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link 
                  href="/cart"
                  onClick={closeCart}
                  className="w-full py-2 text-center text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors block"
                >
                  View Full Bag
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
