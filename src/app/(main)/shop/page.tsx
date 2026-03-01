"use client";

import { useState, useMemo } from "react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, SlidersHorizontal, ChevronDown, X } from "lucide-react";
import Particles from "@/components/magicui/particles";
import BlurFade from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Apparel", "Accessories", "Lifestyle"];
const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Name: A-Z", value: "name-asc" },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (searchQuery) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    result.sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name-asc":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return result;
  }, [selectedCategory, searchQuery, sortBy, priceRange]);

  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0 opacity-30" quantity={100} />
      
      <div className="container px-4 mx-auto relative z-10">
        <header className="mb-16">
          <BlurFade delay={0.1}>
            <span className="text-gold font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Archive 2026</span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 text-foreground leading-none">THE <br/> COLLECTION</h1>
          </BlurFade>
        </header>

        {/* Toolbar */}
        <BlurFade delay={0.2}>
          <div className="flex flex-col lg:flex-row gap-6 mb-16 items-start lg:items-center justify-between border-y border-border py-8 bg-background/50 backdrop-blur-sm">
            <div className="flex flex-wrap items-center gap-6 w-full lg:w-auto">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="SEARCH ARCHIVE..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 bg-muted/50 border border-border rounded-2xl text-xs font-black uppercase tracking-widest focus:outline-none focus:border-maroon transition-all"
                />
              </div>
              
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "flex items-center gap-2 px-8 py-4 rounded-2xl text-xs font-black tracking-widest border transition-all",
                  showFilters ? "bg-maroon border-maroon text-white" : "bg-background border-border"
                )}
              >
                <SlidersHorizontal className="w-4 h-4" />
                FILTERS
              </button>
            </div>

            <div className="flex items-center gap-4 w-full lg:w-auto">
              <div className="relative w-full sm:w-64">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full appearance-none bg-muted/50 border border-border px-6 py-4 rounded-2xl text-xs font-black tracking-widest focus:outline-none focus:border-maroon cursor-pointer uppercase"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label.toUpperCase()}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
              </div>
            </div>
          </div>
        </BlurFade>

        {/* Filters Drawer */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-16"
            >
              <div className="p-10 bg-card rounded-[2rem] border border-border grid grid-cols-1 md:grid-cols-3 gap-16 shadow-2xl">
                <div>
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8 text-gold">Categories</h3>
                  <div className="flex flex-wrap gap-3">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={cn(
                          "px-6 py-2 rounded-xl text-[10px] font-black tracking-widest border transition-all",
                          selectedCategory === cat
                            ? "bg-maroon border-maroon text-white"
                            : "bg-background border-border hover:border-maroon hover:text-maroon"
                        )}
                      >
                        {cat.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8 text-gold">Price Cap</h3>
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between text-sm font-black">
                      <span>$0</span>
                      <span className="text-maroon">${priceRange[1]}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-maroon"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8 text-gold">Active</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCategory !== "All" && (
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-maroon text-white text-[10px] font-black rounded-xl">
                          {selectedCategory.toUpperCase()}
                          <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory("All")} />
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                      setPriceRange([0, 100]);
                    }}
                    className="text-[10px] font-black uppercase tracking-[0.2em] text-maroon underline underline-offset-8 mt-8 hover:text-foreground transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredAndSortedProducts.map((product, idx) => (
              <BlurFade key={product.id} delay={0.05 * idx} inView>
                <Link href={`/shop/${product.id}`}>
                  <ProductCard product={product} />
                </Link>
              </BlurFade>
            ))}
          </AnimatePresence>
        </div>

        {filteredAndSortedProducts.length === 0 && (
          <BlurFade>
            <div className="text-center py-40 bg-card rounded-[3rem] border border-border border-dashed">
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">No results found</h3>
              <p className="text-muted-foreground font-medium">Try refining your archive search parameters.</p>
            </div>
          </BlurFade>
        )}
      </div>
    </main>
  );
}
