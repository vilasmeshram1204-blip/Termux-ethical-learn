import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Construction } from "lucide-react";
import { Layout } from "@/components/layout";
import { findTermuxTool } from "@/data/termux-tools";
import NotFound from "@/pages/not-found";

export default function TermuxToolDetailPage() {
  const [, params] = useRoute("/termux-tools/:slug");
  const slug = params?.slug ?? "";
  const tool = findTermuxTool(slug);

  if (!tool) return <NotFound />;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <Link href="/termux-tools">
          <a className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 font-mono">
            <ArrowLeft size={14} /> back to all tools
          </a>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-border pb-6 mb-10"
        >
          <div className="text-xs font-mono text-primary mb-2">
            #{String(tool.id).padStart(3, "0")}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-mono text-white glow-text">
            {tool.title}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card/40 border border-dashed border-primary/30 rounded-xl p-10 text-center"
        >
          <Construction
            size={42}
            className="text-primary mx-auto mb-4 opacity-80"
          />
          <h2 className="text-xl font-bold font-mono text-white mb-2">
            Content coming soon
          </h2>
          <p className="text-muted-foreground font-mono text-sm">
            $ waiting_for_content --slug {tool.slug}
          </p>
        </motion.div>
      </div>
    </Layout>
  );
}
