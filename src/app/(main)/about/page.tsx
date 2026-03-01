"use client";

import BlurFade from "@/components/magicui/blur-fade";
import Particles from "@/components/magicui/particles";
import { Globe, MapPin, Mail, ShieldCheck, Award } from "lucide-react";
import GradualSpacing from "@/components/magicui/gradual-spacing";
import { BorderBeam } from "@/components/magicui/border-beam";

export default function AboutPage() {
  return (
    <main className="min-h-screen py-24 bg-background relative overflow-hidden">
      <Particles className="absolute inset-0 z-0" quantity={100} />
      
      <div className="container px-4 mx-auto relative z-10">
        <header className="text-center mb-32">
          <BlurFade delay={0.1}>
            <GradualSpacing 
              text="ABOUT THE COLLECTIVE"
              className="text-4xl md:text-7xl font-black tracking-tighter uppercase mb-6"
            />
          </BlurFade>
          <BlurFade delay={0.3}>
            <p className="max-w-2xl mx-auto text-muted-foreground text-lg md:text-xl font-medium">
              The premier US destination for high-end figures, CGC graded comics, and official collector apparel. 
              Built by collectors, for collectors.
            </p>
          </BlurFade>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
          {[
            { title: "OFFICIAL PARTNERS", icon: Award, value: "50+", desc: "Global licenses including major studios." },
            { title: "US LOGISTICS", icon: Globe, value: "2 HUBS", desc: "Texas and California distribution centers." },
            { title: "VERIFIED ITEMS", icon: ShieldCheck, value: "100%", desc: "Guaranteed authentic or 2x money back." }
          ].map((stat, i) => (
            <BlurFade key={i} delay={0.4 + (i * 0.1)}>
              <div className="p-10 bg-card border border-border rounded-[2.5rem] text-center relative overflow-hidden group">
                <BorderBeam duration={6} delay={i * 2} />
                <stat.icon className="w-10 h-10 text-maroon mx-auto mb-6 transition-transform group-hover:scale-110" />
                <div className="text-5xl font-black text-foreground mb-2 tracking-tighter">{stat.value}</div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold mb-4">{stat.title}</h4>
                <p className="text-muted-foreground font-medium text-sm">{stat.desc}</p>
              </div>
            </BlurFade>
          ))}
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-32 border-t border-border">
          <BlurFade inView>
            <div className="space-y-8">
              <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">Our US Presence</h2>
              <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                Strategically positioned across the United States to serve the domestic collector community. 
                Our Texas hub handles high-volume apparel and general figures, while our California archive 
                specializes in high-value graded comics and limited-run statues.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-2xl border border-border">
                  <MapPin className="w-5 h-5 text-maroon" />
                  <span className="font-black text-xs uppercase tracking-widest text-foreground">Austin, Texas — Southern Distribution</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-2xl border border-border">
                  <MapPin className="w-5 h-5 text-maroon" />
                  <span className="font-black text-xs uppercase tracking-widest text-foreground">Irvine, California — Premium Archive & Grading</span>
                </div>
              </div>
            </div>
          </BlurFade>
          
          <BlurFade inView delay={0.2}>
            <div className="aspect-square bg-moat rounded-[3rem] p-12 flex flex-col justify-center relative overflow-hidden group shadow-2xl">
              <BorderBeam size={200} duration={10} />
              <div className="relative z-10 space-y-6">
                <h3 className="text-3xl font-black text-white uppercase tracking-tighter">Contact the Archive</h3>
                <p className="text-white/60 font-medium">Have questions about a specific graded comic or figure release?</p>
                <div className="flex flex-col gap-4">
                  <a href="mailto:official@collectivearchive.us" className="flex items-center gap-3 text-gold font-black uppercase tracking-widest text-xs hover:translate-x-2 transition-transform">
                    <Mail className="w-4 h-4" /> official@collectivearchive.us
                  </a>
                  <a href="#" className="flex items-center gap-3 text-gold font-black uppercase tracking-widest text-xs hover:translate-x-2 transition-transform">
                    <Globe className="w-4 h-4" /> support.collectivearchive.us
                  </a>
                </div>
              </div>
            </div>
          </BlurFade>
        </section>
      </div>
    </main>
  );
}
