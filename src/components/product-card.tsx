"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Plus } from "lucide-react";
import { useCart, Product } from "@/store/use-cart";
import { cn } from "@/lib/utils";

import { BorderBeam } from "@/components/magicui/border-beam";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCart((state) => state.addItem);

  return (
    <motion.div 
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(141,27,45,0.2)]"
    >
      <BorderBeam size={150} duration={12} delay={9} className="opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="aspect-[4/5] relative overflow-hidden bg-muted">
        <div className="absolute inset-0 bg-gradient-to-br from-maroon/5 to-gold/5 flex items-center justify-center text-maroon/10 font-black text-6xl select-none group-hover:scale-110 transition-transform duration-700">
          {product.name.split(' ').map(n => n[0]).join('')}
        </div>
        <motion.div 
          className="h-full w-full"
        >
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}
        </motion.div>
        
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
        
        <button 
          onClick={(e) => {
            e.preventDefault();
            addItem(product);
          }}
          className="absolute bottom-6 right-6 p-4 bg-foreground text-background rounded-2xl shadow-2xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hover:scale-110"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 flex flex-col gap-2 relative z-10">
        <span className="text-[10px] font-black text-gold uppercase tracking-[0.3em]">{product.category}</span>
        <h3 className="text-xl font-bold leading-tight tracking-tight text-foreground">{product.name}</h3>
        <p className="text-xl font-black text-maroon">${product.price}</p>
      </div>
    </motion.div>
  );
}
