"use client";

import { Hammer, HardHat, Construction, AlertTriangle } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import { Meteors } from "@/components/magicui/meteors";
import { BorderBeam } from "@/components/magicui/border-beam";
import Link from "next/link";

export default function UnderConstruction() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={100} />
      <Meteors number={25} />
      
      <div className="max-w-3xl w-full text-center relative z-10 space-y-12">
        <BlurFade delay={0.1}>
          <div className="w-24 h-24 bg-maroon/10 text-maroon rounded-3xl flex items-center justify-center mx-auto mb-8 rotate-12">
            <Construction className="w-12 h-12" />
          </div>
        </BlurFade>

        <div className="space-y-6">
          <BlurFade delay={0.3}>
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-foreground leading-none">
              Crafting <br/> <span className="text-gold italic">Heritage</span>
            </h1>
          </BlurFade>
          <BlurFade delay={0.5}>
            <p className="text-muted-foreground text-xl md:text-2xl font-medium max-w-xl mx-auto leading-tight">
              This archive section is currently being hand-crafted by our Mandalay artisans. 
            </p>
          </BlurFade>
        </div>

        <BlurFade delay={0.7}>
          <div className="inline-block p-10 bg-card border border-border rounded-[3rem] relative overflow-hidden text-left max-w-md w-full">
            <BorderBeam duration={10} size={200} />
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-maroon flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-black uppercase tracking-widest text-xs mb-2">Artisan Status</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                  We are currently optimizing the ancient silk textures and palace motifs for 2026 deployment. Please check back shortly.
                </p>
              </div>
            </div>
          </div>
        </BlurFade>

        <BlurFade delay={0.9}>
          <Link 
            href="/" 
            className="inline-block text-[10px] font-black uppercase tracking-[0.4em] text-maroon hover:text-foreground transition-colors underline underline-offset-8"
          >
            RETURN TO SAFE ZONE
          </Link>
        </BlurFade>
      </div>
    </main>
  );
}
