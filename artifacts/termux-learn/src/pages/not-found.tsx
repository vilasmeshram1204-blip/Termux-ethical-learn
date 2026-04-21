import { Link } from "wouter";
import { Terminal } from "lucide-react";
import { Layout } from "@/components/layout";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center p-8 max-w-md w-full border border-destructive/20 bg-destructive/5 rounded-xl glow-box relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-destructive"></div>
          
          <Terminal className="mx-auto text-destructive mb-6" size={48} />
          
          <div className="font-mono text-destructive text-xl mb-2 font-bold">
            ERROR 404
          </div>
          
          <div className="font-mono text-gray-300 mb-8 bg-background p-4 rounded border border-border text-left">
            <span className="text-primary">$</span> cat /url/path <br/>
            <span className="text-destructive">cat: /url/path: No such file or directory</span><br/>
            <span className="text-primary cursor-blink">_</span>
          </div>

          <p className="text-muted-foreground mb-8">
            Lagta hai tum galat directory me aa gaye ho. Ye page exist nahi karta.
          </p>

          <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-black font-bold font-mono rounded hover:bg-primary/90 transition-colors">
            cd /home
          </Link>
        </div>
      </div>
    </Layout>
  );
}
