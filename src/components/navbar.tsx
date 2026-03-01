"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X, User } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/store/use-cart";
import { useUI } from "@/store/use-ui";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { CartDrawer } from "./cart-drawer";
import BlurFade from "./magicui/blur-fade";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const totalItems = useCart((state) => state.totalItems());
  const openCart = useUI((state) => state.openCart);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { name: "SHOP", href: "/shop" },
    { name: "TRADE", href: "/trade" },
    { name: "TRACK", href: "/track" },
    { name: "ARCHIVE", href: "/archive" },
    { name: "HERITAGE", href: "/heritage" },
    { name: "ABOUT", href: "/about" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-background/50 backdrop-blur-xl border-b border-border transition-all duration-500">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <BlurFade delay={0.1}>
            <Link href="/" className="text-3xl font-black tracking-tighter text-foreground flex items-center gap-2 group">
              MANDA<span className="text-maroon group-hover:text-gold transition-colors duration-500">FORNIA</span>
              <span className="text-[10px] bg-maroon text-white px-2 py-0.5 rounded-lg uppercase tracking-widest hidden sm:inline-block">US</span>
            </Link>
          </BlurFade>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((item, idx) => (
              <BlurFade key={item.name} delay={0.1 * (idx + 1)}>
                <Link
                  href={item.href}
                  className="text-[10px] font-black tracking-[0.2em] hover:text-maroon transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-maroon transition-all group-hover:w-full" />
                </Link>
              </BlurFade>
            ))}
          </div>

          <BlurFade delay={0.6}>
            <div className="flex items-center gap-3">
              <ThemeToggle />

              <Link
                href="/profile"
                className="p-3 hover:bg-muted rounded-2xl transition-all text-foreground"
              >
                <User className="w-5 h-5" />
              </Link>

              <button
                onClick={openCart}
                className="relative p-3 bg-foreground text-background rounded-2xl transition-all hover:scale-105 active:scale-95"
              >
                <ShoppingBag className="w-5 h-5" />
                {mounted && totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-maroon text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-black animate-in zoom-in border-2 border-background">
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                className="md:hidden p-2 hover:bg-muted rounded-xl text-foreground"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </BlurFade>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border p-8 flex flex-col gap-6 animate-in slide-in-from-top duration-500 max-h-[80vh] overflow-y-auto">
            {[...navLinks, { name: "PROFILE", href: "/profile" }].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-black tracking-tighter text-foreground"
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
      <CartDrawer />
    </>
  );
}
