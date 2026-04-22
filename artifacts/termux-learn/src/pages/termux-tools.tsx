import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight, Wrench } from "lucide-react";
import { Layout } from "@/components/layout";
import { TERMUX_TOOL_CATEGORIES } from "@/data/termux-tools";

export default function TermuxToolsPage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Header */}
        <div className="mb-12 border-b border-border pb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 text-primary mb-4">
              <Wrench size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">
                Termux Tool <span className="text-primary">Lerning</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Termux ke andar tum 1 se 112 tak kya-kya kar sakte ho — pura
              roadmap, basic se ultimate level tak. Niche kisi bhi button par
              click karke uska detail page kholo.
            </p>
          </motion.div>
        </div>

        <div className="space-y-12">
          {TERMUX_TOOL_CATEGORIES.map((cat, ci) => (
            <motion.section
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.04 * ci }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs font-mono px-2 py-1 rounded border border-primary/40 text-primary bg-primary/5">
                  {cat.emoji}
                </span>
                <h2 className="text-2xl font-bold font-mono text-white">
                  {cat.title}
                </h2>
                <span className="text-sm font-mono text-muted-foreground">
                  ({cat.range})
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cat.items.map((item) => (
                  <Link key={item.id} href={item.href ?? `/termux-tools/${item.slug}`}>
                    <a className="group flex items-center justify-between gap-3 p-4 rounded-lg border border-border bg-card/40 hover:bg-card hover:border-primary/60 transition-all">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-mono text-primary shrink-0 w-8">
                          {String(item.id).padStart(3, "0")}
                        </span>
                        <span className="text-sm text-gray-200 truncate group-hover:text-white">
                          {item.title}
                        </span>
                      </div>
                      <ChevronRight
                        size={16}
                        className="text-muted-foreground group-hover:text-primary shrink-0 transition-colors"
                      />
                    </a>
                  </Link>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </Layout>
  );
}
