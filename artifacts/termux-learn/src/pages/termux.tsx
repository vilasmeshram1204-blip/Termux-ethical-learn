import { motion } from "framer-motion";
import { Link } from "wouter";
import { Terminal, AlertTriangle, Download, Package, Settings, Wrench, ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout";
import { CodeBlock } from "@/components/code-block";

export default function TermuxPage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        
        {/* Header */}
        <div className="mb-12 border-b border-border pb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 text-primary mb-4">
              <Terminal size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">Termux <span className="text-primary">101</span></h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Termux ek powerful terminal emulator hai jo Android par bina root ke Linux environment provide karta hai. Ye ethical hacking ka pehla kadam hai.
            </p>
          </motion.div>
        </div>

        <div className="space-y-16">
          {/* Section 1 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Download className="text-primary" />
              <h2 className="text-2xl font-bold font-mono text-white">1. Installation Guide</h2>
            </div>
            <div className="prose prose-invert max-w-none text-gray-300">
              <p>
                <strong>Important:</strong> Google Play Store wala Termux version ab update nahi hota aur usme bohot errors aate hain. Hamesha F-Droid ya GitHub se latest version download karo.
              </p>
              
              <div className="bg-destructive/10 border border-destructive/30 p-4 rounded-lg my-6 flex gap-4">
                <AlertTriangle className="text-destructive shrink-0 mt-1" />
                <div>
                  <h4 className="text-destructive font-bold mb-1">Play Store Avoid Karo!</h4>
                  <p className="text-sm text-destructive/80 mb-0">
                    Play store par purana version hai jo repo errors dega. F-droid se download karna best practice hai.
                  </p>
                </div>
              </div>

              <h3>Download Links:</h3>
              <ul>
                <li><a href="https://f-droid.org/en/packages/com.termux/" target="_blank" rel="noreferrer" className="text-primary hover:underline">F-Droid Termux Page</a></li>
                <li><a href="https://github.com/termux/termux-app/releases" target="_blank" rel="noreferrer" className="text-primary hover:underline">GitHub Releases</a></li>
              </ul>
            </div>
          </motion.section>

          {/* Section 2 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Settings className="text-primary" />
              <h2 className="text-2xl font-bold font-mono text-white">2. First Steps & Setup</h2>
            </div>
            <div className="prose prose-invert max-w-none text-gray-300">
              <p>
                Install karne ke baad, sabse pehle apni repositories ko update aur upgrade karna zaruri hai. Isse naye tools install karne me error nahi aayega.
              </p>
              
              <CodeBlock 
                title="Update & Upgrade"
                code={`$ pkg update -y\n$ pkg upgrade -y`} 
              />

              <p>
                Termux ko storage permission dena zaruri hai taaki wo tumhare phone ke files access kar sake:
              </p>

              <CodeBlock 
                title="Storage Setup"
                code={`$ termux-setup-storage`} 
              />
              <p className="text-sm text-muted-foreground mt-2">
                * Is command ke baad screen par ek popup aayega, "Allow" par click karo. Uske baad tum <code>cd ~/storage</code> karke phone ki files access kar sakte ho.
              </p>
            </div>
          </motion.section>

          {/* Section 3 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Package className="text-primary" />
              <h2 className="text-2xl font-bold font-mono text-white">3. Essential Packages</h2>
            </div>
            <div className="prose prose-invert max-w-none text-gray-300">
              <p>
                Hacking tools aur scripts run karne ke liye tumhe kuch basic packages chahiye honge. Inko install karlo:
              </p>
              
              <CodeBlock 
                title="Install Basic Tools"
                code={`$ pkg install git python python2 nano curl wget -y`} 
              />

              <h3 className="mt-8">Basic Commands Reference:</h3>
              <div className="overflow-x-auto border border-border rounded-lg bg-card">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-background border-b border-border">
                      <th className="p-4 font-mono text-primary">Command</th>
                      <th className="p-4 font-mono text-white">Use (Hindi)</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm text-muted-foreground">
                    <tr className="border-b border-border hover:bg-white/5 transition-colors">
                      <td className="p-4 font-mono text-gray-300">pwd</td>
                      <td className="p-4">Current directory (folder) check karne ke liye ki tum kahan ho.</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-white/5 transition-colors">
                      <td className="p-4 font-mono text-gray-300">ls</td>
                      <td className="p-4">Folder ke andar kya files hain, unki list dekhne ke liye.</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-white/5 transition-colors">
                      <td className="p-4 font-mono text-gray-300">cd [folder]</td>
                      <td className="p-4">Ek folder se dusre folder me jaane ke liye. Peeche aane ke liye <code>cd ..</code></td>
                    </tr>
                    <tr className="border-b border-border hover:bg-white/5 transition-colors">
                      <td className="p-4 font-mono text-gray-300">clear</td>
                      <td className="p-4">Terminal screen ko saaf karne ke liye.</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors">
                      <td className="p-4 font-mono text-gray-300">git clone [url]</td>
                      <td className="p-4">GitHub se kisi tool ya script ko download karne ke liye.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </motion.section>

          {/* Section 4 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="bg-[#0a0f0d] border border-primary/20 p-8 rounded-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full"></div>
            <h2 className="text-2xl font-bold font-mono text-white mb-4 flex items-center gap-2">
              <span className="text-primary glow-text">_</span> Ethical Guidelines
            </h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Termux ek tool hai, iska use kaise karna hai wo tum par depend karta hai. Hamesha yaad rakho:
            </p>
            <ul className="space-y-2 text-muted-foreground font-mono text-sm">
              <li>1. Bina permission kisi system ko target mat karo.</li>
              <li>2. Education aur learning ke liye apani khud ki lab banao.</li>
              <li>3. Phishing aur scams se dur raho, ye illegal hain.</li>
              <li>4. "With great power comes great responsibility."</li>
            </ul>
          </motion.section>

          {/* Termux Tool Lerning CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="flex justify-center pt-4"
          >
            <Link href="/termux-tools">
              <a className="group inline-flex items-center gap-3 px-8 py-4 rounded-lg bg-primary text-black font-bold font-mono border border-primary hover:bg-primary/90 transition-all shadow-[0_0_30px_-5px_hsl(var(--primary))]">
                <Wrench size={18} />
                Termux Tool Lerning
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </Link>
          </motion.div>

        </div>
      </div>
    </Layout>
  );
}
