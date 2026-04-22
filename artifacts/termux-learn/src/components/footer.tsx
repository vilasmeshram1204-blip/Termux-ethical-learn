import { Link } from "wouter";
import { Terminal, Shield, Github, Youtube, Send, Heart, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-primary/20 pt-16 pb-8 relative overflow-hidden mt-20">
      {/* Decorative top border glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="w-8 h-8 rounded bg-primary/10 border border-primary flex items-center justify-center text-primary">
                <Terminal size={18} strokeWidth={2.5} />
              </div>
              <div className="font-mono font-bold text-lg tracking-tight">
                <span className="text-white">Termux</span>
                <span className="text-primary glow-text">Learn</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Cybersecurity education in Hindi. Termux, Nethunter, ethical hacking — sab kuch free aur detailed.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.youtube.com/@TermuxNethunter" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-red-500 hover:border-red-500/50 transition-colors">
                <Youtube size={18} />
              </a>
              <a href="https://t.me/nethunt_official" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-[#0088cc] hover:border-[#0088cc]/50 transition-colors">
                <Send size={18} />
              </a>
              <a href="https://github.com/termux" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-white hover:border-white/50 transition-colors">
                <Github size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-white mb-4 flex items-center gap-2">
              <span className="text-primary">&gt;</span> Termux
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="https://github.com/termux/termux-app" target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <Github size={14} /> Termux App <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="https://wiki.termux.com/wiki/Main_Page" target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <Terminal size={14} /> Official Wiki <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-white mb-4 flex items-center gap-2">
              <span className="text-secondary">&gt;</span> Nethunter
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="https://github.com/offensive-security/kali-nethunter" target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-secondary transition-colors flex items-center gap-2 group">
                  <Github size={14} /> Nethunter Repo <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="https://www.kali.org/docs/nethunter/" target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-secondary transition-colors flex items-center gap-2 group">
                  <Shield size={14} /> Kali Docs <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-white mb-4 flex items-center gap-2">
              <span className="text-primary">&gt;</span> Connect
            </h4>
            <div className="bg-background/50 border border-border p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-3">Koi query hai ya help chahiye? Telegram par message karo.</p>
              <a 
                href="https://t.me/nethunt_official" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 rounded py-2 text-sm font-mono transition-all group"
              >
                <Send size={14} className="group-hover:translate-x-1 transition-transform" /> Message Us
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-mono flex items-center gap-1.5">
            © 2026 Termux Learn. Made with <Heart size={14} className="text-accent fill-accent animate-pulse" /> for hackers.
          </p>
          <div className="flex gap-4">
            <Link href="/about" className="text-xs text-muted-foreground hover:text-white transition-colors">About</Link>
            <Link href="/contact" className="text-xs text-muted-foreground hover:text-white transition-colors">Contact</Link>
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
