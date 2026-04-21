import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Terminal, Shield, User, Mail, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home", icon: Terminal },
    { href: "/termux", label: "Termux", icon: Terminal },
    { href: "/nethunter", label: "Nethunter", icon: Shield },
    { href: "/about", label: "About", icon: User },
    { href: "/contact", label: "Contact", icon: Mail },
  ];

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-background/80 backdrop-blur-md border-primary/20 shadow-[0_4px_30px_rgba(0,255,0,0.1)]"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded bg-primary/10 border border-primary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-colors">
              <Terminal size={18} strokeWidth={2.5} />
            </div>
            <div className="font-mono font-bold text-lg tracking-tight">
              <span className="text-white">Termux</span>
              <span className="text-primary glow-text">Learn</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const active = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-mono text-sm transition-colors hover:text-primary ${
                    active ? "text-primary glow-text" : "text-muted-foreground"
                  }`}
                >
                  <span className="text-primary/50 mr-1 opacity-0 transition-opacity" style={{ opacity: active ? 1 : 0 }}>{'>'}</span>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-foreground hover:text-primary transition-colors"
            onClick={() => setIsOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed right-0 top-0 bottom-0 w-64 bg-card border-l border-primary/20 z-50 md:hidden shadow-[-10px_0_30px_rgba(0,255,0,0.1)] p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <div className="font-mono font-bold text-lg text-primary">Menu</div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-muted-foreground hover:text-primary transition-colors p-2"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                {navLinks.map((link) => {
                  const active = location === link.href;
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center gap-3 font-mono text-base p-3 rounded-md transition-all ${
                        active 
                          ? "bg-primary/10 text-primary border border-primary/30" 
                          : "text-muted-foreground hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon size={18} className={active ? "text-primary" : ""} />
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-auto pt-6 border-t border-border">
                <p className="text-xs text-muted-foreground font-mono">
                  &gt; terminal_ready
                  <span className="inline-block w-2 h-3 bg-primary ml-1 animate-pulse"></span>
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
