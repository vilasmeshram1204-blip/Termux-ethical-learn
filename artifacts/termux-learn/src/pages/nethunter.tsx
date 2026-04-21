import { motion } from "framer-motion";
import { Shield, Smartphone, Monitor, Skull } from "lucide-react";
import { Layout } from "@/components/layout";
import { CodeBlock } from "@/components/code-block";

export default function NethunterPage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        
        {/* Header */}
        <div className="mb-12 border-b border-border pb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 text-secondary mb-4">
              <Shield size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono text-white">Kali <span className="text-secondary glow-text-cyan">Nethunter</span></h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Kali Linux ka mobile version. Android devices ke liye banaya gaya ultimate penetration testing platform. Seekho kaise isko apne phone par set up karte hain.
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
              <Smartphone className="text-secondary" />
              <h2 className="text-2xl font-bold font-mono text-white">1. Rootless Installation</h2>
            </div>
            <div className="prose prose-invert max-w-none text-gray-300">
              <p>
                Agar tumhara phone root nahi hai, tab bhi tum Nethunter chala sakte ho (Nethunter Rootless). Iske liye Termux ka use hota hai. Sabse pehle Termux me ye setup run karo:
              </p>
              
              <CodeBlock 
                title="Install wget"
                code={`$ pkg install wget -y`} 
              />

              <p>
                Uske baad Nethunter ka install script download aur run karo:
              </p>

              <CodeBlock 
                title="Download & Run Script"
                code={`$ wget -O install-nethunter-termux https://offs.ec/2MceZWr\n$ chmod +x install-nethunter-termux\n$ ./install-nethunter-termux`} 
              />

              <p className="text-sm text-muted-foreground mt-4">
                * Note: Ye process download aur extract hone me time lega (1-2 GB data lag sakta hai). Patience rakho aur internet connection stable rakho.
              </p>
            </div>
          </motion.section>

          {/* Section 2 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Monitor className="text-secondary" />
              <h2 className="text-2xl font-bold font-mono text-white">2. KeX Desktop Setup</h2>
            </div>
            <div className="prose prose-invert max-w-none text-gray-300">
              <p>
                Nethunter CLI ke alawa, tum pura GUI (Desktop) bhi chala sakte ho VNC ke through. Isko KeX bolte hain.
              </p>
              
              <p>Sabse pehle Nethunter me KeX password set karo:</p>
              <CodeBlock 
                title="Set KeX Password"
                code={`$ nethunter kex passwd`} 
              />

              <p>KeX server start karne ke liye:</p>
              <CodeBlock 
                title="Start KeX"
                code={`$ nethunter kex &`} 
              />

              <div className="bg-card border border-border p-6 rounded-lg mt-6">
                <h4 className="text-white font-bold mb-2">GUI Connect Kaise Karein?</h4>
                <ol className="list-decimal pl-4 space-y-2 text-muted-foreground text-sm">
                  <li>Play Store se "NetHunter KeX" app ya koi bhi VNC Viewer download karo.</li>
                  <li>Address me <code>localhost:5901</code> daalo.</li>
                  <li>Jo password tumne upar set kiya tha, wo enter karo.</li>
                  <li>Boom! Tumhara Kali Desktop phone par ready hai.</li>
                </ol>
              </div>
            </div>
          </motion.section>

          {/* Section 3 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Skull className="text-secondary" />
              <h2 className="text-2xl font-bold font-mono text-white">3. Popular Tools</h2>
            </div>
            <div className="prose prose-invert max-w-none text-gray-300">
              <p>
                Nethunter me Kali Linux ke lagbhag saare tools chalte hain. Kuch popular tools jo tum try kar sakte ho:
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="border border-border bg-background p-4 rounded hover:border-secondary/50 transition-colors">
                  <h4 className="text-secondary font-mono font-bold mb-1">Nmap</h4>
                  <p className="text-sm text-muted-foreground">Network scanning aur host discovery ke liye sabse best tool.</p>
                </div>
                <div className="border border-border bg-background p-4 rounded hover:border-secondary/50 transition-colors">
                  <h4 className="text-secondary font-mono font-bold mb-1">Metasploit</h4>
                  <p className="text-sm text-muted-foreground">Vulnerabilities find aur exploit karne ka framework.</p>
                </div>
                <div className="border border-border bg-background p-4 rounded hover:border-secondary/50 transition-colors">
                  <h4 className="text-secondary font-mono font-bold mb-1">Wireshark</h4>
                  <p className="text-sm text-muted-foreground">Network traffic analyse karne ke liye GUI tool (KeX me chalega).</p>
                </div>
                <div className="border border-border bg-background p-4 rounded hover:border-secondary/50 transition-colors">
                  <h4 className="text-secondary font-mono font-bold mb-1">Hydra</h4>
                  <p className="text-sm text-muted-foreground">Fast network logon cracker. Brute force tests ke liye.</p>
                </div>
              </div>
            </div>
          </motion.section>

        </div>
      </div>
    </Layout>
  );
}
