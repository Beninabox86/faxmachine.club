import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Mail, Globe, Cpu, Shield, Zap, ArrowRight, Menu, X } from 'lucide-react';
import { FaxHandshake } from './components/FaxHandshake';
import { CompendiumSection } from './components/CompendiumSection';
import { HardwareGrid } from './components/HardwareGrid';
import { IncomingFax } from './components/IncomingFax';
import { cn } from './lib/utils';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-ink selection:text-paper">
      <div className="noise-bg fixed inset-0 pointer-events-none z-[100]" />
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-ink z-[1000] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[500] border-b border-ink/10 bg-paper/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="font-serif text-2xl font-bold tracking-tighter">
              FAXMACHINE.CLUB
            </a>
            <div className="hidden md:flex items-center gap-6 font-mono text-[10px] tracking-widest uppercase opacity-60">
              <a href="#medium" className="hover:opacity-100 transition-opacity">Medium</a>
              <a href="#experiment" className="hover:opacity-100 transition-opacity">Experiment</a>
              <a href="#federation" className="hover:opacity-100 transition-opacity">Federation</a>
              <a href="#protocols" className="hover:opacity-100 transition-opacity">Protocols</a>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="#experiment" className="hidden md:flex items-center gap-2 bg-ink text-paper px-4 py-2 rounded-full font-mono text-[10px] tracking-widest uppercase hover:scale-105 transition-transform">
              Join the Club <ArrowRight size={12} />
            </a>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[400] bg-paper pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 font-serif text-4xl">
              <a href="#medium" onClick={() => setIsMenuOpen(false)}>The Medium</a>
              <a href="#experiment" onClick={() => setIsMenuOpen(false)}>The Experiment</a>
              <a href="#federation" onClick={() => setIsMenuOpen(false)}>The Federation</a>
              <a href="#protocols" onClick={() => setIsMenuOpen(false)}>Protocols</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative pt-32 pb-24 border-b border-ink/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-[11px] tracking-[0.3em] uppercase opacity-50 mb-6"
            >
              First Edition Compendium — 2026
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-7xl md:text-9xl font-medium tracking-tighter leading-[0.85] mb-8"
            >
              The Quiet <br />
              <span className="italic">Machine.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-serif text-xl md:text-2xl opacity-70 max-w-xl leading-relaxed mb-12"
            >
              A handbook for those who would rather dial than scroll. On the preservation of obsolete machines and the discipline of thinking against the grain.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a href="#experiment" className="bg-ink text-paper px-8 py-4 rounded-full font-serif text-lg hover:scale-105 transition-transform flex items-center gap-3">
                Join the Experiment <ArrowRight size={18} />
              </a>
              <a href="/faxmachine_compendium.pdf" target="_blank" rel="noopener noreferrer" className="border border-ink/20 px-8 py-4 rounded-full font-serif text-lg hover:bg-ink/5 transition-colors">
                Read the Compendium
              </a>
            </motion.div>
          </div>
          
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="relative aspect-square bg-ink/5 rounded-2xl overflow-hidden flex items-center justify-center p-12"
            >
              <div className="scanline" />
              <div className="absolute inset-0 border-[20px] border-paper z-10" />
              <img 
                src="https://picsum.photos/seed/fax/800/800?grayscale" 
                alt="Vintage Fax Machine"
                className="w-full h-full object-cover fax-dither opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-12 left-12 right-12 z-20">
                <FaxHandshake />
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <div id="medium">
          <CompendiumSection 
            number="01"
            chapter="Chapter One"
            title="The Machine as Medium"
            subtitle="In which a nineteenth-century invention becomes a twenty-first-century philosophy"
            content="The facsimile machine is, at its core, a translator. It reads a page the way a pianist reads a score—scanning left to right, line by line, converting visual information into a language that can travel.\n\nA photocell detects the presence of black or white on the page and encodes each as a distinct signal. These signals are modulated for transmission across a telephone line: a dedicated, circuit-switched connection that predates the packet-switched architecture of the internet by more than a century."
            quote="The fax machine does not suggest. It does not curate, recommend, or optimize. It receives what is sent and delivers what is received. In an age of algorithmic mediation, this is a radical act."
          />
        </div>

        <div id="experiment">
          <CompendiumSection 
            number="02"
            chapter="Chapter Two"
            title="The Experiment"
            subtitle="One hundred strangers, fifty-two questions, and the discipline of anonymity"
            content="The Fax Club Experiment began with a provocation: What happens when you strip away identity and force one hundred people to think against the grain for a year?\n\nEvery Friday, a single question arrived by fax. Participants responded anonymously through an online portal, where their answers were attributed only to a number. No names. No photographs. No professional titles. Just a thought, standing on its own."
            quote="By removing the burden of identity, we found that people could finally say what they actually believed rather than what they thought they should believe."
            quoteAuthor="David Hieatt"
          />
        </div>

        {/* Technical Specs Section */}
        <section className="py-24 bg-ink text-paper overflow-hidden relative">
          <div className="noise-bg absolute inset-0 opacity-10" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
              <div className="lg:col-span-8">
                <div className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-50 mb-4">Technical Implementation</div>
                <h2 className="font-serif text-5xl md:text-7xl font-medium tracking-tight">Analog Hardware, <br />Modern Infrastructure.</h2>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="font-serif text-lg opacity-60 italic mb-4">"A bridge has been built."</p>
                <div className="flex justify-end gap-2">
                  <div className="w-2 h-2 rounded-full bg-modem-green animate-pulse" />
                  <div className="w-2 h-2 rounded-full bg-modem-green/30" />
                  <div className="w-2 h-2 rounded-full bg-modem-green/30" />
                </div>
              </div>
            </div>
            
            <HardwareGrid />
          </div>
        </section>

        <div id="federation">
          <CompendiumSection 
            number="03"
            chapter="Chapter Three"
            title="The Federated Mirror"
            subtitle="How a decentralized network became the digital expression of an analog philosophy"
            content="The physical fax machine provides the Faxmachine.club with its soul. The Fediverse provides its skeleton. The Fediverse—a portmanteau of “federated” and “universe”—is a constellation of independently operated servers that communicate through a shared protocol called ActivityPub.\n\nThis architecture mirrors the philosophy of the fax network itself. Just as a fax transmission is a point-to-point connection between two parties who have agreed to communicate, federation is an opt-in relationship between two servers."
            quote="Scale is not a prerequisite for sovereignty. A server of fifty people has the same structural autonomy as a server of fifty thousand."
          />
        </div>

        <div id="privacy">
          <CompendiumSection 
            number="04"
            chapter="Chapter Five"
            title="The Privacy of Plastic Jaws"
            subtitle="On surveillance, sanctuary, and the radical act of choosing your audience"
            content="There is a particular satisfaction in watching a document emerge from a fax machine. The paper slides out slowly, line by line, from what one member affectionately calls the “plastic jaws” of the device.\n\nNone of it has been scanned by an advertising algorithm. None of it has been indexed, categorized, or fed into a recommendation engine. It exists in exactly two places: the sender’s outbox and the receiver’s hands."
            quote="We imagine we are casting a wrench in the surveillance state."
          />
        </div>

        <div id="protocols">
          <section className="py-24 border-t border-ink/10">
            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-16">
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-50 mb-4">Chapter Six</div>
                <h2 className="font-serif text-5xl md:text-6xl font-medium">Operational Protocols</h2>
                <p className="font-serif italic text-xl opacity-60 mt-4">A practical guide for the new member, physical and digital</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="space-y-8">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest border-b border-ink/10 pb-2">For the Physical Node</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-serif text-xl font-medium mb-2">Hardware</h4>
                      <p className="font-serif text-ink/70 leading-relaxed">A consumer-grade fax machine—thermal or inkjet—is sufficient. Thermal machines are cheaper and more reliable but produce documents that fade over time.</p>
                    </div>
                    <div>
                      <h4 className="font-serif text-xl font-medium mb-2">Connectivity</h4>
                      <p className="font-serif text-ink/70 leading-relaxed">A dedicated analog telephone line remains the gold standard. For those without access, a T.38-compatible VoIP adapter provides a workable alternative.</p>
                    </div>
                    <div>
                      <h4 className="font-serif text-xl font-medium mb-2">Supplies</h4>
                      <p className="font-serif text-ink/70 leading-relaxed">Stock paper and ink sufficient for the fifty-two-week cycle. Running out mid-question is a failure of preparation, not technology.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest border-b border-ink/10 pb-2">For the Digital Instance</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-serif text-xl font-medium mb-2">Server</h4>
                      <p className="font-serif text-ink/70 leading-relaxed">A Linux-based cloud server with a minimum of four gigabytes of RAM is sufficient for a small Mastodon instance.</p>
                    </div>
                    <div>
                      <h4 className="font-serif text-xl font-medium mb-2">Domain</h4>
                      <p className="font-serif text-ink/70 leading-relaxed">Register a unique domain and configure DNS records. The domain is your address in the Fediverse; choose it with care.</p>
                    </div>
                    <div>
                      <h4 className="font-serif text-xl font-medium mb-2">Moderation</h4>
                      <p className="font-serif text-ink/70 leading-relaxed">Establish community rules before you open registration. Commit to responding to reports within hours, not days.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-ink text-paper py-24 relative overflow-hidden">
        <div className="noise-bg absolute inset-0 opacity-10" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-6xl md:text-8xl font-medium tracking-tighter leading-none mb-8">
                Dial, <br />Don't Scroll.
              </h2>
              <p className="font-serif text-xl opacity-60 max-w-md leading-relaxed">
                The most radical technology is often the simplest, and the most powerful network is often the smallest.
              </p>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-end lg:items-end">
              <div className="space-y-4 text-right">
                <div className="font-mono text-[10px] tracking-widest uppercase opacity-40">Contact / Transmission</div>
                <a href="mailto:hello@faxmachine.club" className="font-serif text-2xl hover:opacity-80 transition-opacity">hello@faxmachine.club</a>
                <div className="font-mono text-[10px] tracking-widest uppercase opacity-40 mt-8">Location</div>
                <div className="font-serif text-2xl">Federated Web / PSTN</div>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-paper/10 flex flex-col md:row justify-between items-center gap-8">
            <div className="font-mono text-[9px] tracking-[0.3em] uppercase opacity-30">
              © 2026 FAXMACHINE.CLUB — Set in Times and Helvetica.
            </div>
            <div className="flex gap-8 font-mono text-[9px] tracking-widest uppercase opacity-50">
              <a href="#privacy" className="hover:opacity-100 transition-opacity">Privacy</a>
              <a href="#protocols" className="hover:opacity-100 transition-opacity">Terms</a>
              <a href="#medium" className="hover:opacity-100 transition-opacity">Manifesto</a>
            </div>
          </div>
        </div>
      </footer>

      <IncomingFax />
    </div>
  );
}
