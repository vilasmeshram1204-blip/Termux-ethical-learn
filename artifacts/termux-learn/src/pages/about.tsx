import { motion } from "framer-motion";
import { User, Terminal, CheckCircle2 } from "lucide-react";
import { Layout } from "@/components/layout";

export default function AboutPage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center text-primary glow-box">
              <Terminal size={32} />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold font-mono text-center text-white mb-6">
            About <span className="text-primary glow-text">Termux Learn</span>
          </h1>

          <div className="space-y-8 text-gray-300 leading-relaxed text-lg">
            <p>
              Termux Learn ek chota sa initiative hai un sabhi curious minds ke liye jo cybersecurity seekhna chahte hain, par language barrier ya expensive hardware ki wajah se ruk gaye hain.
            </p>
            
            <p>
              India me bohot se students ke paas mehnge laptops nahi hote, par lagbhag sabke paas ek Android smartphone zaroor hota hai. Mera manna hai ki ek sasta Android phone bhi hacking seekhne ke liye kaafi hai agar tumhe pata ho ki tools ka sahi use kaise karna hai.
            </p>

            <div className="bg-card border border-border p-8 rounded-xl my-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <h3 className="text-xl font-bold text-white font-mono mb-3">Hamara Mission</h3>
              <p className="text-muted-foreground">
                Cybersecurity aur ethical hacking ka knowledge sabke liye free, accessible aur samajh aane wali bhasha (Hindi/Hinglish) me provide karna. Hum chahte hain ki agla bada security researcher kisi chote gaon se nikle, apne phone par Termux chalate hue.
              </p>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-bold text-white font-mono mb-6 flex items-center gap-2">
                <CheckCircle2 className="text-primary" />
                Strict Disclaimer
              </h2>
              <div className="bg-destructive/5 border border-destructive/20 p-6 rounded-lg text-sm text-muted-foreground">
                <p className="mb-3">
                  Ye website sirf aur sirf <strong>EDUCATIONAL PURPOSES</strong> ke liye banayi gayi hai. Yahan sikhaye gaye tools aur techniques ka galat istemaal karna (jaise kisi dusre ke system ko bina permission hack karna) ek crime hai.
                </p>
                <p>
                  Agar aap kisi illegal activity me involve hote hain, toh uske zimmedar aap khud honge. Termux Learn team kisi bhi misuse ke liye responsible nahi hai. White-hat hacker bano, systems ko secure karna seekho.
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
