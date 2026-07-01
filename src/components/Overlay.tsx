'use client';

import { motion, Variants } from 'framer-motion';
import { ArrowDown, Check, ChevronDown, Plus, Play } from 'lucide-react';
import { useState } from 'react';

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Overlay() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div id="main-scroll-container" className="w-full flex flex-col relative">
      
      {/* 01 HERO SECTION */}
      <section className="section-hero h-screen w-full flex items-center justify-center relative pointer-events-none">
        <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.05, scale: 1 }}
            transition={{ duration: 2 }}
            className="text-huge font-syncopate font-bold text-center pointer-events-none tracking-tighter whitespace-nowrap"
          >
            TERRA
          </motion.h1>
        </div>
        
        <div className="z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center justify-end pb-24 h-full">
          <motion.div 
            initial="hidden" animate="visible" variants={fadeIn}
            className="text-center space-y-6 pointer-events-auto"
          >
            <h2 className="text-xl md:text-2xl font-syncopate tracking-[0.2em] text-accent">TERRA SILHOUETTE</h2>
            <p className="text-sm md:text-base text-text-secondary max-w-md mx-auto uppercase tracking-widest">
              A minimalist, handcrafted footwear experience inspired by nature.
            </p>
            <button className="mt-8 px-8 py-4 border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-300 font-syncopate text-xs tracking-widest uppercase flex items-center gap-4 mx-auto group">
              DISCOVER NATURE <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* 02 ORIGIN STORY */}
      <section className="section-origin min-h-screen w-full flex items-center relative py-32">
        <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
            className="pointer-events-auto"
          >
            <span className="text-accent font-syncopate text-sm tracking-widest mb-4 block">02 // ORIGIN</span>
            <h2 className="text-5xl md:text-7xl font-bold font-syncopate leading-tight mb-8">BORN FROM<br />EARTH.</h2>
            <p className="text-text-secondary text-lg leading-relaxed max-w-md font-light">
              Inspired by raw landscapes and natural textures, the Terra silhouette blends sustainable materials with an organic, ergonomic design. It is a seamless extension of the natural world.
            </p>
          </motion.div>
          <div>{/* Empty space for 3D model */}</div>
        </div>
      </section>

      {/* 03 MATERIALS */}
      <section className="section-materials min-h-screen w-full flex items-center relative py-32 justify-end">
        <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>{/* Empty space for 3D model */}</div>
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
            className="pointer-events-auto text-right"
          >
            <span className="text-accent font-syncopate text-sm tracking-widest mb-4 block">03 // MATERIALS</span>
            <h2 className="text-5xl md:text-7xl font-bold font-syncopate leading-tight mb-8">NATURAL<br />ESSENCE.</h2>
            
            <div className="flex flex-col gap-6 items-end mt-12">
              {[
                { title: 'VEGAN LEATHER', desc: 'Plant-based leather alternative sourced from mushroom mycelium.' },
                { title: 'ORGANIC COTTON', desc: 'Breathable, unbleached cotton lining for maximum comfort.' },
                { title: 'RECYCLED RUBBER', desc: 'Outsole forged from reclaimed tires, providing ultimate grip.' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-end">
                  <h3 className="text-xl font-syncopate font-bold text-accent">{item.title}</h3>
                  <p className="text-text-secondary max-w-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 04 TECHNOLOGY */}
      <section className="section-tech min-h-screen w-full flex items-center justify-center relative py-32 pointer-events-auto">
        <div className="w-full max-w-7xl mx-auto px-6 flex flex-col items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16">
            <span className="text-accent font-syncopate text-sm tracking-widest mb-4 block">04 // ECO-TECH</span>
            <h2 className="text-4xl md:text-6xl font-bold font-syncopate">CRAFTED WITH CARE</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {[
              { title: 'BIODEGRADABLE', desc: 'Designed to return to the earth without leaving a trace.' },
              { title: 'NATURAL DYES', desc: 'Colored using root extracts, free from harsh chemicals.' },
              { title: 'ZERO WASTE', desc: 'Manufactured with 100% renewable energy and closed-loop systems.' }
            ].map((tech, i) => (
              <div key={i} className="glass p-8 rounded-xl hover:bg-white/5 transition-all duration-500 transform hover:-translate-y-2 border border-white/5 hover:border-accent/30">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                  <span className="text-accent font-syncopate text-xs">0{i+1}</span>
                </div>
                <h3 className="text-xl font-syncopate font-bold mb-4">{tech.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{tech.desc}</p>
              </div>
            ))}
          </div>

          {/* EXTRA CONTENT BLOCK TO FILL EMPTINESS */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} 
            className="w-full mt-32 border border-white/10 rounded-2xl bg-primary/40 backdrop-blur-md p-12 text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <h3 className="text-3xl font-syncopate font-bold mb-6 text-white">THE DEVELOPER</h3>
            <p className="text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
              This interactive 3D cinematic experience was crafted to push the boundaries of modern web technologies. Follow my journey or explore the open-source code behind this project.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
              <a 
                href="https://instagram.com/chriz__3656" 
                target="_blank" rel="noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-syncopate text-xs tracking-widest text-white transition-all hover:scale-105"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16.11 7.618a1.18 1.18 0 1 0-1.636-1.636 1.18 1.18 0 0 0 1.636 1.636z"/><circle cx="12" cy="12" r="4"/></svg> @CHRIZ__3656
              </a>
              <a 
                href="https://github.com/chriz-3656/3d-shoe-premium" 
                target="_blank" rel="noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-accent hover:bg-accent-dark border border-accent rounded-full font-syncopate text-xs tracking-widest text-white transition-all hover:scale-105"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg> SOURCE CODE
              </a>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 05 GLOW SYSTEM & 06 EXPLODED VIEW */}
      <section className="section-glow min-h-screen w-full flex items-center justify-center relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-accent/5 z-0" style={{ mixBlendMode: 'screen' }}></div>
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
          className="text-center z-10 pointer-events-auto"
        >
          <span className="text-accent font-syncopate text-sm tracking-widest mb-4 block glow-text">05 // PURITY</span>
          <h2 className="text-6xl md:text-8xl font-bold font-syncopate leading-tight text-white glow-text">RAW.</h2>
        </motion.div>
      </section>

      {/* 07 360 EXPERIENCE */}
      <section className="section-360 min-h-[120vh] w-full flex flex-col items-center justify-between relative py-32 pointer-events-auto">
        <div className="w-full max-w-7xl mx-auto px-6 text-center">
           <span className="text-accent font-syncopate text-sm tracking-widest mb-4 block">06 // TACTILE</span>
           <h2 className="text-4xl md:text-5xl font-bold font-syncopate">EXPLORE EVERY THREAD</h2>
           <p className="text-text-tertiary mt-4 font-inter">Drag to rotate. Scroll to zoom.</p>
        </div>
        {/* The canvas sits behind this and is interactive */}
        <div className="h-[60vh] w-full cursor-grab active:cursor-grabbing"></div>
      </section>

      {/* 09 SPECIFICATIONS */}
      <section className="section-specs py-32 w-full bg-primary relative z-20 pointer-events-auto">
        <div className="w-full max-w-7xl mx-auto px-6">
           <span className="text-accent font-syncopate text-sm tracking-widest mb-12 block text-center">07 // SPECIFICATIONS</span>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/10 py-12">
             {[
               { label: 'WEIGHT', value: '310g' },
               { label: 'MATERIAL', value: 'VEGAN LEATHER' },
               { label: 'DYE', value: 'NATURAL EXTRACTS' },
               { label: 'ORIGIN', value: 'EARTH' }
             ].map((spec, i) => (
               <div key={i} className="flex flex-col items-center text-center border-r border-white/10 last:border-0">
                 <span className="text-text-tertiary text-xs font-syncopate mb-2">{spec.label}</span>
                 <span className="text-xl md:text-2xl font-syncopate font-bold text-white">{spec.value}</span>
               </div>
             ))}
           </div>
           
           <div className="mt-24 max-w-3xl mx-auto">
             <span className="text-accent font-syncopate text-sm tracking-widest mb-8 block text-center">08 // FAQ</span>
             <div className="space-y-4">
               {[
                 { q: 'ARE THE MATERIALS FULLY SUSTAINABLE?', a: 'Yes. Every component is sourced ethically, prioritizing natural, biodegradable, and recycled materials.' },
                 { q: 'HOW DO I CARE FOR VEGAN LEATHER?', a: 'Wipe with a damp cloth and natural soap. Avoid harsh chemicals.' },
                 { q: 'IS THE PACKAGING ECO-FRIENDLY?', a: 'We use 100% recycled cardboard and soy-based inks for all packaging.' }
               ].map((faq, i) => (
                 <div key={i} className="border border-white/10 rounded-lg overflow-hidden bg-primary/20">
                   <button 
                     onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                     className="w-full flex items-center justify-between p-6 text-left"
                   >
                     <span className="font-syncopate font-bold text-sm text-white">{faq.q}</span>
                     <ChevronDown className={`transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`} size={16} />
                   </button>
                   <div className={`overflow-hidden transition-all duration-300 px-6 ${activeFaq === i ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                     <p className="text-text-secondary text-sm leading-relaxed">{faq.a}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* 12 FINAL CTA */}
      <section className="section-cta min-h-screen w-full flex flex-col items-center justify-center relative py-32 bg-transparent z-20 pointer-events-auto overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80 pointer-events-none"></div>
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
          className="text-center z-10 w-full px-6"
        >
          <h2 className="text-huge font-bold font-syncopate leading-tight mb-12 text-outline hover:text-white transition-colors duration-700 cursor-pointer">
            STEP INTO<br />NATURE.
          </h2>
          <button className="px-12 py-6 bg-white text-primary font-syncopate text-sm tracking-widest font-bold hover:bg-accent transition-colors duration-500 flex items-center gap-4 mx-auto">
            PRE-ORDER NOW <Play size={14} fill="currentColor" />
          </button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-12 border-t border-white/10 bg-primary z-20 relative pointer-events-auto">
        <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-syncopate font-bold text-xl tracking-widest text-white">TERRA</span>
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-text-tertiary font-inter">THIS IS A DEMO WEBSITE CREATED BY chriz-3656</span>
            <span className="text-xs text-text-tertiary font-inter">email: chrizmonsaji@gmail.com</span>
          </div>
          <div className="flex gap-8 text-xs font-syncopate tracking-wider text-text-tertiary">
            <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
            <a href="#" className="hover:text-white transition-colors">TWITTER</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
