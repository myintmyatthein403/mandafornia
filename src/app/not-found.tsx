"use client";

import Link from "next/link";
import { ArrowLeft, Ghost } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import { Meteors } from "@/components/magicui/meteors";
import { BorderBeam } from "@/components/magicui/border-beam";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={100} />
      <Meteors number={20} />
      
      <div className="max-w-2xl w-full text-center relative z-10 space-y-12">
        <BlurFade delay={0.1}>
          <div className="relative inline-block">
            <div className="text-[12rem] md:text-[18rem] font-black tracking-tighter leading-none text-maroon/10">404</div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Ghost className="w-24 h-24 text-maroon animate-bounce" />
            </div>
          </div>
        </BlurFade>

        <div className="space-y-4">
          <BlurFade delay={0.3}>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-foreground">Lost in the Archive</h1>
          </BlurFade>
          <BlurFade delay={0.5}>
            <p className="text-muted-foreground text-lg md:text-xl font-medium max-w-md mx-auto">
              The heritage piece or page you're looking for doesn't exist in the 2026 collection.
            </p>
          </BlurFade>
        </div>

        <BlurFade delay={0.7}>
          <Link 
            href="/" 
            className="inline-flex items-center gap-3 px-12 py-5 bg-foreground text-background font-black rounded-2xl hover:scale-105 transition-transform relative overflow-hidden group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            RETURN TO ARCHIVE
            <BorderBeam size={80} duration={4} />
          </Link>
        </BlurFade>
      </div>
    </main>
  );
}
