"use client";

import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import { History, ShieldCheck, Globe, Star, Zap } from "lucide-react";
import TypingAnimation from "@/components/magicui/typing-animation";
import { BorderBeam } from "@/components/magicui/border-beam";

export default function HeritagePage() {
  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={100} />
      
      <div className="container px-4 mx-auto relative z-10">
        <header className="max-w-4xl mb-32">
          <BlurFade delay={0.1}>
            <span className="text-gold font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Official Identity</span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
              The <span className="text-maroon">Collective</span> <br/> DNA
            </h1>
          </BlurFade>
          <BlurFade delay={0.3}>
            <p className="mt-8 text-xl md:text-2xl text-muted-foreground font-medium leading-tight">
              Founded in 2024, our mission has always been to protect the integrity of the hobby. 
              From the first graded comic to the latest 1/6 scale masterpiece.
            </p>
          </BlurFade>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          {[
            {
              year: "2024",
              title: "The Genesis Hub",
              desc: "Started as a small group of verified collectors in Texas, dedicated to fighting the surge of bootleg figures in the US market.",
              icon: History
            },
            {
              year: "2025",
              title: "Official Accreditation",
              desc: "Became a tier-1 licensed partner for major global studios, ensuring direct-to-collector authenticity for every archive drop.",
              icon: ShieldCheck
            }
          ].map((milestone, idx) => (
            <BlurFade key={idx} delay={0.4 + (idx * 0.1)}>
              <div className="p-12 bg-card border border-border rounded-[3rem] relative overflow-hidden h-full">
                <div className="text-6xl font-black text-maroon/10 absolute top-8 right-12">{milestone.year}</div>
                <milestone.icon className="w-12 h-12 text-maroon mb-8" />
                <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter">{milestone.title}</h3>
                <p className="text-muted-foreground text-lg font-medium leading-relaxed">{milestone.desc}</p>
                <BorderBeam duration={8} />
              </div>
            </BlurFade>
          ))}
        </div>

        <section className="py-32 border-t border-border">
          <BlurFade inView>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">Core Principles</h2>
              <TypingAnimation 
                text="Authenticity. Precision. Heritage." 
                className="text-gold font-black uppercase tracking-[0.2em] text-sm"
                duration={150}
              />
            </div>
          </BlurFade>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "ZERO BOOTLEG", icon: ShieldCheck, desc: "Rigorous 5-point physical authentication for every item." },
              { title: "GLOBAL LOGISTICS", icon: Globe, desc: "Strategic US hubs ensuring pristine delivery state." },
              { title: "COLLECTOR FIRST", icon: Star, desc: "Competitive pricing model designed for true hobbyists." }
            ].map((p, i) => (
              <BlurFade key={i} delay={0.2 * i} inView>
                <div className="flex flex-col items-center text-center gap-6">
                  <div className="p-6 bg-maroon/5 rounded-3xl">
                    <p.icon className="w-10 h-10 text-maroon" />
                  </div>
                  <h4 className="text-xl font-black tracking-tight uppercase">{p.title}</h4>
                  <p className="text-muted-foreground font-medium">{p.desc}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
