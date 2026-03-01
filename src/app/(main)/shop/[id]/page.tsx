"use client";

import { useParams, useRouter } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ShoppingBag, Star, Share2, ShieldCheck, Heart, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/store/use-cart";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";
import { ProductCard } from "@/components/product-card";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const addItem = useCart((state) => state.addItem);
  
  const product = PRODUCTS.find((p) => p.id === params.id);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!product) {
    return (
      <div className="container px-4 py-20 mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
        <Link href="/shop" className="text-maroon underline">Back to Shop</Link>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <main className="min-h-screen py-16 bg-background">
      <div className="container px-4 mx-auto">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-maroon transition-colors mb-8 group font-bold text-xs tracking-widest"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          BACK TO SHOP
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Gallery Section */}
          <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 aspect-square relative rounded-3xl overflow-hidden bg-muted shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-maroon/20 to-gold/20 flex items-center justify-center text-maroon/10 font-black text-9xl select-none">
                    {product.name.split(' ').map(n => n[0]).join('')}
                    <span className="text-sm absolute bottom-8 font-bold opacity-30">VIEW {activeImageIndex + 1}</span>
                  </div>
                  {product.images[activeImageIndex] && (
                    <Image 
                      src={product.images[activeImageIndex]} 
                      alt={product.name} 
                      fill 
                      className="object-cover" 
                    />
                  )}
                </motion.div>
              </AnimatePresence>
              
              <div className="absolute top-6 right-6 flex flex-col gap-4">
                <button className="p-3 bg-background/80 backdrop-blur-md rounded-full hover:bg-background transition-colors shadow-lg">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="p-3 bg-background/80 backdrop-blur-md rounded-full hover:bg-background transition-colors shadow-lg">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </motion.div>

            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {product.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={cn(
                    "relative w-20 h-20 rounded-xl overflow-hidden bg-muted border-2 transition-all flex-shrink-0",
                    activeImageIndex === idx ? "border-maroon scale-95 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-maroon/10 to-gold/10 flex items-center justify-center text-maroon/20 font-bold text-xs">
                    IMG {idx + 1}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="mb-8">
              <span className="text-gold font-bold tracking-[0.2em] uppercase text-sm mb-2 block">{product.category}</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-moat leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <p className="text-3xl font-black text-maroon">${product.price}</p>
                <div className="flex items-center gap-1 text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="text-muted-foreground text-sm ml-2">(48 reviews)</span>
                </div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {product.description} Crafted with 100% premium quality material for a soft feel and 2026 trending silhouette.
              </p>
            </div>

            <div className="space-y-8 mb-10">
              {product.category === "Apparel" && (
                <div>
                  <label className="text-xs font-black block mb-3 uppercase tracking-widest text-muted-foreground">SELECT SIZE</label>
                  <div className="flex gap-2">
                    {["S", "M", "L", "XL"].map((size) => (
                      <button key={size} className="w-12 h-12 border border-border flex items-center justify-center font-bold rounded-lg hover:border-maroon hover:text-maroon hover:bg-maroon/5 transition-all">
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div>
                <label className="text-xs font-black block mb-3 uppercase tracking-widest text-muted-foreground">DESCRIPTION</label>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">• Limited 2026 Heritage Edition</li>
                  <li className="flex items-center gap-2">• Ethically sourced Burmese materials</li>
                  <li className="flex items-center gap-2">• Modern relaxed fit</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button 
                onClick={() => addItem(product)}
                className="flex-1 py-4 bg-maroon text-white font-black rounded-xl hover:bg-maroon/90 transition-all flex items-center justify-center gap-3 group shadow-xl shadow-maroon/20"
              >
                <ShoppingBag className="w-5 h-5" />
                ADD TO BAG
              </button>
              <button className="px-8 py-4 bg-background border border-border font-bold rounded-xl hover:bg-muted transition-all">
                WISH LIST
              </button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4 border-t border-border pt-8">
              <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-2xl">
                <ShieldCheck className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">100% Authentic Heritage</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-2xl">
                <Star className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">MDY Crafted Design</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* You May Also Like */}
        {relatedProducts.length > 0 && (
          <section className="mt-32 pt-24 border-t border-border">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs mb-2 block">Complete the Vibe</span>
                <h2 className="text-4xl font-black text-moat">YOU MAY ALSO LIKE</h2>
              </div>
              <Link href="/shop" className="text-sm font-black text-maroon flex items-center gap-1 hover:gap-2 transition-all">
                BROWSE ALL <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <Link key={p.id} href={`/shop/${p.id}`}>
                  <ProductCard product={p} />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
