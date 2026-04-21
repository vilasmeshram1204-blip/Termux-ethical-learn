import { Link } from "wouter";
import { motion } from "framer-motion";
import { Terminal, Shield, ChevronRight, Zap, Code, Lock, Send } from "lucide-react";
import { Layout } from "@/components/layout";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-home.png" 
            alt="Cyberpunk terminal grid" 
            className="w-full h-full object-cover opacity-20 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background"></div>
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                System Ready // Learn Ethical Hacking
              </div>
              <h1 className="text-5xl md:text-7xl font-bold font-sans tracking-tight mb-6 text-white">
                Hack like a pro. <br />
                <span className="text-primary glow-text">Mobile se.</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
                Bade laptops ya mehnge courses ki zarurat nahi. Tumhare Android phone me hi ek powerful hacking lab chhupi hai. Termux aur Kali Nethunter seekho, bilkul free aur Hindi me.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/termux" className="px-8 py-4 bg-primary text-black font-bold rounded hover:bg-primary/90 transition-all glow-box flex items-center gap-2 group">
                  <Terminal size={20} />
                  Start Termux
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/nethunter" className="px-8 py-4 bg-transparent text-secondary border border-secondary font-bold rounded hover:bg-secondary/10 transition-all flex items-center gap-2 group">
                  <Shield size={20} />
                  Nethunter Setup
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Learn Section */}
      <section className="py-24 bg-card/50 relative border-y border-border">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold font-mono text-white mb-4">
              <span className="text-primary">&gt;</span> Kyu Seekhein?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ethical hacking ka future mobile hai. Yahan tumhe practical skills milengi jo real world me kaam aati hain.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "100% Free Knowledge",
                desc: "Cybersec education sabka haq hai. Yahan koi hidden charges ya premium courses nahi hain. Sab kuch khula hai.",
                color: "text-primary"
              },
              {
                icon: Code,
                title: "Hindi/Hinglish Me",
                desc: "Complex topics ko simple bhasha me samjhaya gaya hai. Aise jaise koi dost tumhe terminal use karna sikha raha ho.",
                color: "text-secondary"
              },
              {
                icon: Lock,
                title: "Real Ethical Hacking",
                desc: "Sahi rasta chuno. Hum black-hat hacking promote nahi karte. Systems ko secure karna seekho, unhe todna nahi.",
                color: "text-accent"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background border border-border p-6 rounded-lg hover:border-primary/50 transition-colors group"
              >
                <div className={`w-12 h-12 rounded bg-card flex items-center justify-center mb-4 border border-border group-hover:border-primary/30 transition-colors ${feature.color}`}>
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-mono">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pathways Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            
            {/* Termux Path */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col h-full"
            >
              <div className="mb-6 rounded-lg overflow-hidden border border-border aspect-video relative group">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors"></div>
                <img src="/hero-termux.png" alt="Termux App" className="w-full h-full object-cover" />
              </div>
              <h2 className="text-3xl font-bold font-mono text-white mb-4">
                <span className="text-primary glow-text">Termux</span> Mastery
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed flex-1">
                Termux tumhare phone ko ek chote Linux PC me badal deta hai. Bina root ke, tum bash commands, package managers, aur basic scripts run kar sakte ho. Shuruwat yahin se hoti hai.
              </p>
              <ul className="space-y-3 mb-8 font-mono text-sm text-gray-300">
                <li className="flex items-center gap-2"><CheckIcon color="primary" /> Basic Linux Commands</li>
                <li className="flex items-center gap-2"><CheckIcon color="primary" /> Package Management (apt/pkg)</li>
                <li className="flex items-center gap-2"><CheckIcon color="primary" /> Python, Git & Scripts setup</li>
              </ul>
              <Link href="/termux" className="inline-flex items-center gap-2 text-primary hover:text-white font-mono transition-colors border border-primary/30 px-6 py-3 rounded hover:bg-primary/10 w-max">
                Explore Termux <ChevronRight size={16} />
              </Link>
            </motion.div>

            {/* Nethunter Path */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col h-full"
            >
              <div className="mb-6 rounded-lg overflow-hidden border border-border aspect-video relative group">
                <div className="absolute inset-0 bg-secondary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors"></div>
                <img src="/hero-nethunter.png" alt="Kali Nethunter" className="w-full h-full object-cover" />
              </div>
              <h2 className="text-3xl font-bold font-mono text-white mb-4">
                <span className="text-secondary glow-text-cyan">Kali Nethunter</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed flex-1">
                Jab basics clear ho jayein, tab enter karo Kali Nethunter ki duniya me. Ye advanced penetration testing platform hai jo tumhare phone par chalta hai.
              </p>
              <ul className="space-y-3 mb-8 font-mono text-sm text-gray-300">
                <li className="flex items-center gap-2"><CheckIcon color="secondary" /> Rootless / Rooted Installation</li>
                <li className="flex items-center gap-2"><CheckIcon color="secondary" /> KeX Desktop Environment</li>
                <li className="flex items-center gap-2"><CheckIcon color="secondary" /> Pentesting Tools & Labs</li>
              </ul>
              <Link href="/nethunter" className="inline-flex items-center gap-2 text-secondary hover:text-white font-mono transition-colors border border-secondary/30 px-6 py-3 rounded hover:bg-secondary/10 w-max">
                Explore Nethunter <ChevronRight size={16} />
              </Link>
            </motion.div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-border bg-[#050806]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto border border-primary/20 p-10 rounded-xl bg-card/30 backdrop-blur-sm glow-box relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
            <Terminal size={48} className="mx-auto text-primary mb-6 opacity-80" />
            <h2 className="text-3xl font-bold text-white mb-4 font-mono">Join the Collective</h2>
            <p className="text-muted-foreground mb-8">
              Akele seekhne me problem aati hai? Telegram community join karo jahan hazaro dusre hackers apne doubts clear karte hain.
            </p>
            <a 
              href="https://t.me/nethunt_official" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded hover:bg-gray-200 transition-colors"
            >
              <Send size={18} /> Open Telegram
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

function CheckIcon({ color }: { color: 'primary' | 'secondary' }) {
  const colorClass = color === 'primary' ? 'text-primary' : 'text-secondary';
  return <ChevronRight size={16} className={colorClass} />;
}
