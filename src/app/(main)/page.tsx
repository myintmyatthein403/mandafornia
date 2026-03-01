"use client";

import { ArrowRight, Star, ShieldCheck, Heart, Sparkles, Zap, Globe } from "lucide-react";
import Link from "next/link";
import Particles from "@/components/magicui/particles";
import { BentoGrid, BentoCard } from "@/components/magicui/bento-grid";
import Marquee from "@/components/magicui/marquee";
import BlurFade from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { ProductCard } from "@/components/product-card";
import { PRODUCTS } from "@/data/products";

const FEATURED_PRODUCTS = PRODUCTS.slice(0, 4);

const HERITAGE_FEATURES = [
  {
    name: "Ancient Silk Tech",
    description: "Traditional Burmese weaving techniques reimagined with 2026 performance fabrics.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    Icon: Sparkles,
    background: <div className="absolute inset-0 bg-gradient-to-br from-maroon/20 to-transparent" />,
  },
  {
    name: "Mandalay Moat Vision",
    description: "Architectural motifs from the Royal Palace walls, translated into high-contrast urban graphics.",
    href: "#",
    cta: "Explore design",
    className: "col-span-3 lg:col-span-2",
    Icon: Zap,
    background: <div className="absolute inset-0 bg-gradient-to-tr from-gold/10 to-transparent" />,
  },
  {
    name: "Global Identity",
    description: "Streetwear that carries the soul of Myanmar to every corner of the world.",
    href: "#",
    cta: "Join community",
    className: "col-span-3 lg:col-span-2",
    Icon: Globe,
    background: <div className="absolute inset-0 bg-gradient-to-bl from-maroon/10 to-transparent" />,
  },
  {
    name: "2026 Craftsmanship",
    description: "Ethically sourced, sustainably made, and built to last generations.",
    href: "#",
    cta: "Our process",
    className: "col-span-3 lg:col-span-1",
    Icon: ShieldCheck,
    background: <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent" />,
  },
];

const CULTURAL_TAGS = [
  "Mandalay Pride", "Heritage Streetwear", "MDY 2026", "Burmese Soul", 
  "Royal Motifs", "Urban Myanmar", "Mandafornia Lifestyle", "Ancient Modernity"
];

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-background selection:bg-maroon selection:text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <Particles
          className="absolute inset-0 z-0"
          quantity={150}
          staticity={30}
          ease={50}
        />
        
        <div className="container relative z-10 px-4 text-center">
          <BlurFade delay={0.1}>
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-maroon/10 bg-maroon/5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-maroon opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-maroon"></span>
              </span>
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-maroon">Season 2026 Launch</span>
            </div>
          </BlurFade>
          
          <BlurFade delay={0.3}>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 text-foreground mix-blend-difference">
              MANDA<span className="text-maroon underline decoration-gold/30 underline-offset-8">FORNIA</span>
            </h1>
          </BlurFade>
          
          <BlurFade delay={0.5}>
            <p className="max-w-3xl mx-auto text-xl md:text-2xl text-muted-foreground mb-12 font-medium leading-tight">
              The next evolution of Myanmar heritage. <br/>
              Where ancient royal aesthetics meet the cutting edge of global streetwear.
            </p>
          </BlurFade>
          
          <BlurFade delay={0.7}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                href="/shop" 
                className="relative overflow-hidden px-12 py-5 bg-foreground text-background font-black rounded-2xl hover:scale-105 transition-transform group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  ENTER THE ARCHIVE
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <BorderBeam size={100} duration={4} />
              </Link>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Marquee Section */}
      <div className="py-12 border-y border-border bg-card/50 overflow-hidden">
        <Marquee className="[--duration:20s]" pauseOnHover>
          {CULTURAL_TAGS.map((tag) => (
            <span key={tag} className="text-4xl md:text-6xl font-black text-muted-foreground/20 uppercase tracking-tighter mx-8 whitespace-nowrap">
              {tag} —
            </span>
          ))}
        </Marquee>
      </div>

      {/* Featured Grid */}
      <section className="py-32 bg-background">
        <div className="container px-4 mx-auto">
          <BlurFade inView delay={0.1}>
            <div className="flex flex-col mb-20">
              <span className="text-gold font-black tracking-[0.4em] uppercase text-xs mb-4">Curated Drops</span>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-foreground">FUTURE HERITAGE</h2>
            </div>
          </BlurFade>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURED_PRODUCTS.map((product, idx) => (
              <BlurFade key={product.id} inView delay={0.1 * idx}>
                <ProductCard product={product} />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Bento Grid */}
      <section className="py-32 bg-muted/30 relative">
        <div className="container px-4 mx-auto">
          <BlurFade inView delay={0.1}>
             <div className="flex flex-col mb-16 text-center">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 uppercase">The Soul of Mandalay</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Reinterpreting the city's spirit through a modern lens, built for the generation of 2026.</p>
            </div>
          </BlurFade>

          <BentoGrid className="lg:grid-rows-2">
            {HERITAGE_FEATURES.map((feature, idx) => (
              <BentoCard key={feature.name} {...feature} />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Modern CTAs */}
      <section className="py-32 bg-background overflow-hidden">
        <div className="container px-4 mx-auto">
          <div className="relative group p-12 md:p-24 rounded-[3rem] bg-moat text-white overflow-hidden text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(141,27,45,0.2),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <BorderBeam duration={8} size={300} />
            
            <BlurFade inView>
              <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none">JOIN THE <br/> MOVEMENT</h2>
              <p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto mb-12 font-medium">
                Be the first to know about upcoming drops and exclusive heritage events.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="bg-white/10 border border-white/20 p-5 rounded-2xl w-full sm:w-80 focus:outline-none focus:border-gold transition-colors text-white placeholder:text-white/30"
                />
                <button className="px-10 py-5 bg-gold text-moat font-black rounded-2xl hover:scale-105 transition-transform w-full sm:w-auto">
                  SUBSCRIBE
                </button>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="bg-background border-t border-border py-24">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="md:col-span-2">
              <h2 className="text-4xl font-black text-maroon mb-6 tracking-tighter">MANDAFORNIA</h2>
              <p className="text-muted-foreground text-lg max-w-sm font-medium">
                Pioneering the modern Myanmar identity. Streetwear for the global citizen, rooted in Mandalay heritage.
              </p>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-widest text-xs mb-8">Navigation</h4>
              <ul className="space-y-4 text-sm font-bold">
                <li><Link href="/shop" className="hover:text-maroon transition-colors">THE ARCHIVE</Link></li>
                <li><Link href="/heritage" className="hover:text-maroon transition-colors">OUR STORY</Link></li>
                <li><Link href="/about" className="hover:text-maroon transition-colors">COLLECTIVES</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-widest text-xs mb-8">Social</h4>
              <ul className="space-y-4 text-sm font-bold">
                <li><Link href="#" className="hover:text-maroon transition-colors">INSTAGRAM</Link></li>
                <li><Link href="#" className="hover:text-maroon transition-colors">FACEBOOK</Link></li>
                <li><Link href="#" className="hover:text-maroon transition-colors">TIKTOK</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
            <p>&copy; 2026 MANDAFORNIA LIFESTYLE. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <Link href="#">PRIVACY</Link>
              <Link href="#">TERMS</Link>
              <Link href="#">LEGAL</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
