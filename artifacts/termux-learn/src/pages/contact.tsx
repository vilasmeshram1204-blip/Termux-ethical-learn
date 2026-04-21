import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, Github, Youtube } from "lucide-react";
import { Layout } from "@/components/layout";
import { useToast } from "@/hooks/use-toast";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message System Offline",
        description: "Website forms are currently unmonitored. Please reach out directly on Telegram for a quick response.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold font-mono text-white mb-4">
            Connect with <span className="text-primary glow-text">Us</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Doubt hai? Naya tool suggest karna hai? Ya bas community se connect hona hai? Niche diye gaye platforms par hume join karo.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Direct Links */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <h2 className="text-xl font-bold text-white font-mono mb-6">Our Networks</h2>
            
            <a 
              href="https://t.me/nethunt_official" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-4 p-6 bg-card border border-border rounded-xl hover:border-[#0088cc]/50 hover:bg-[#0088cc]/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-[#0088cc]/10 flex items-center justify-center text-[#0088cc] group-hover:scale-110 transition-transform">
                <MessageSquare size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#0088cc] transition-colors">Telegram Community</h3>
                <p className="text-sm text-muted-foreground">Join our active group for real-time doubts.</p>
              </div>
            </a>

            <a 
              href="https://www.youtube.com/@TermuxNethunter" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-4 p-6 bg-card border border-border rounded-xl hover:border-red-500/50 hover:bg-red-500/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                <Youtube size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-red-500 transition-colors">YouTube Channel</h3>
                <p className="text-sm text-muted-foreground">Video tutorials aur practical guides dekho.</p>
              </div>
            </a>

            <a 
              href="https://github.com/termux" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-4 p-6 bg-card border border-border rounded-xl hover:border-white/50 hover:bg-white/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Github size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">GitHub</h3>
                <p className="text-sm text-muted-foreground">Open source tools aur scripts explore karo.</p>
              </div>
            </a>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-card border border-border p-8 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px]"></div>
              
              <h2 className="text-xl font-bold text-white font-mono mb-6 flex items-center gap-2">
                <Mail className="text-primary" size={20} /> Leave a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-mono text-muted-foreground mb-1">Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-background border border-border rounded px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-mono text-sm"
                    placeholder="guest_user"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-mono text-muted-foreground mb-1">Email (optional)</label>
                  <input 
                    type="email" 
                    className="w-full bg-background border border-border rounded px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-mono text-sm"
                    placeholder="null@void.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-mono text-muted-foreground mb-1">Message</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full bg-background border border-border rounded px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-mono text-sm resize-none"
                    placeholder="Enter your message here..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-black font-bold py-3 rounded font-mono hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <Send size={18} /> Execute Submit
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </Layout>
  );
}
