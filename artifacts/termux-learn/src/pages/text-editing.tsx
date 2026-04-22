import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, FileText, Pencil } from "lucide-react";
import { Layout } from "@/components/layout";

type Item = {
  num: number;
  title: string;
  desc: string;
  code?: string;
};

type Editor = {
  key: string;
  name: string;
  tag: string;
  intro: string;
  items: Item[];
};

const EDITORS: Editor[] = [
  {
    key: "nano",
    name: "Nano Editor",
    tag: "BEGINNER",
    intro:
      "Nano ek simple terminal text editor hai jo beginners ke liye best hai. Mouse jaisa feel nahi hota — sab kuch keyboard se hota hai. Quick file edit, config tweak ya note likhne ke liye perfect.",
    items: [
      {
        num: 1,
        title: "Nano kya hai",
        desc: "Beginner-friendly terminal editor. Modes ka jhamela nahi — file open karo, type karo, save karo.",
      },
      {
        num: 2,
        title: "Install",
        desc: "Termux me ek hi command se install ho jaata hai.",
        code: "pkg install nano",
      },
      {
        num: 3,
        title: "File open / create",
        desc: "Agar file exist nahi karti to nano usse khud bana deta hai.",
        code: "nano file.txt",
      },
      {
        num: 4,
        title: "Interface samajh",
        desc: "Top par file ka naam, beech me text area, niche shortcuts (^X, ^O, etc.) — ^ ka matlab Ctrl key.",
      },
      {
        num: 5,
        title: "Basic writing",
        desc: "Seedha type karte raho — koi mode change nahi karna padta.",
      },
      {
        num: 6,
        title: "Save commands",
        desc: "Save karne ke liye Ctrl+O dabao, fir Enter se confirm.",
        code: "Ctrl + O   → save\nEnter      → confirm",
      },
      {
        num: 7,
        title: "Exit",
        desc: "Editor band karne ke liye Ctrl+X.",
        code: "Ctrl + X",
      },
      {
        num: 8,
        title: "Cut / Paste",
        desc: "Pure line ko cut aur paste karna.",
        code: "Ctrl + K   → cut line\nCtrl + U   → paste line",
      },
      {
        num: 9,
        title: "Search",
        desc: "File me text dhundhna.",
        code: "Ctrl + W   → search",
      },
      {
        num: 10,
        title: "Replace",
        desc: "Ek text ko doosre se replace karna.",
        code: "Ctrl + \\   → replace",
      },
      {
        num: 11,
        title: "Line jump",
        desc: "Direct line number par jaana.",
        code: "Ctrl + _   → go to line",
      },
      {
        num: 12,
        title: "Undo / Redo (limited)",
        desc: "Nano me undo strong nahi hai — Alt+U undo aur Alt+E redo basic level par chalta hai.",
        code: "Alt + U    → undo\nAlt + E    → redo",
      },
      {
        num: 13,
        title: "Useful options",
        desc: "Commands ke saath flag dene se nano alag mode me khulta hai.",
        code: "nano -l file.txt   → line numbers ke saath\nnano -B file.txt   → backup file bana ke",
      },
      {
        num: 14,
        title: "Exit without save",
        desc: "Ctrl+X dabao, fir 'N' press karke save skip karo.",
        code: "Ctrl + X   → fir 'N'",
      },
      {
        num: 15,
        title: "Advantages",
        desc: "Easy, fast aur beginner-friendly. Quick edits ke liye Linux/Termux ka default jaisa hai.",
      },
      {
        num: 16,
        title: "Disadvantages",
        desc: "Advanced coding ke liye weak — syntax highlighting basic, plugins limited.",
      },
      {
        num: 17,
        title: "Real use cases",
        desc: "Config files edit karna, scripts me chhote changes karna, quick notes likhna.",
      },
      {
        num: 18,
        title: "Practice commands",
        desc: "In files ko nano me kholke practice karo.",
        code: "nano test.txt\nnano index.php\nnano script.sh",
      },
      {
        num: 19,
        title: "Tips",
        desc: "Hamesha Ctrl+O se save karna mat bhulo. Exit se pehle changes verify kar lo.",
      },
      {
        num: 20,
        title: "Summary",
        desc: "Nano = Simple + Fast + Basic editing. Quick fix ke liye best.",
      },
    ],
  },
  {
    key: "vim",
    name: "Vim Editor",
    tag: "PRO",
    intro:
      "Vim ek advanced text editor hai jo developers aur hackers daily use karte hain. Modes ka system thoda confusing lagta hai shuru me, par ek baar haath set ho jaye to terminal me sabse fast editor.",
    items: [
      {
        num: 1,
        title: "Vim kya hai",
        desc: "Powerful modal editor — programming, server editing aur hacking tools ke config ke liye must.",
      },
      {
        num: 2,
        title: "Install",
        desc: "Termux me single command se install.",
        code: "pkg install vim",
      },
      {
        num: 3,
        title: "File open",
        desc: "File ko open karne ke liye.",
        code: "vim file.txt",
      },
      {
        num: 4,
        title: "Modes (IMPORTANT)",
        desc: "Vim ka core concept — kis mode me ho us hisab se keys ka matlab badalta hai.",
        code: "Normal  → commands ke liye (default)\nInsert  → typing ke liye\nVisual  → text select karne ke liye",
      },
      {
        num: 5,
        title: "Insert mode",
        desc: "Typing shuru karne ke liye Normal mode se Insert me jaana hota hai.",
        code: "i   → cursor par insert start\na   → cursor ke baad append",
      },
      {
        num: 6,
        title: "Save file",
        desc: "Sirf save karne ke liye :w command.",
        code: ":w",
      },
      {
        num: 7,
        title: "Save + Exit",
        desc: "Save karke turant exit.",
        code: ":wq",
      },
      {
        num: 8,
        title: "Exit without save",
        desc: "Force exit without save.",
        code: ":q!",
      },
      {
        num: 9,
        title: "Navigation keys",
        desc: "Arrow keys ki jagah hjkl use hota hai — fingers home row par rahte hain.",
        code: "h → left\nl → right\nj → down\nk → up",
      },
      {
        num: 10,
        title: "Delete commands",
        desc: "Line ya word delete karna.",
        code: "dd → poori line delete\ndw → ek word delete",
      },
      {
        num: 11,
        title: "Copy / Paste",
        desc: "Vim me copy ko 'yank' bolte hain.",
        code: "yy → line copy (yank)\np  → paste",
      },
      {
        num: 12,
        title: "Undo / Redo",
        desc: "Strong undo/redo.",
        code: "u       → undo\nCtrl+r  → redo",
      },
      {
        num: 13,
        title: "Search",
        desc: "File me text dhundhna.",
        code: "/text   → search\nn       → next match\nN       → previous match",
      },
      {
        num: 14,
        title: "Replace",
        desc: "Pure file me old ko new se replace.",
        code: ":%s/old/new/g",
      },
      {
        num: 15,
        title: "Line numbers",
        desc: "Side me line numbers chalu karna.",
        code: ":set number",
      },
      {
        num: 16,
        title: "Jump to line",
        desc: "Direct line number par jump.",
        code: ":10   → line 10 par jaa",
      },
      {
        num: 17,
        title: "File close",
        desc: "Sirf close (changes nahi to direct).",
        code: ":q",
      },
      {
        num: 18,
        title: "Advanced features",
        desc: "Vim ki real power — repeated tasks aur multi-file editing me dikhti hai.",
        code: "macros\nplugins\nsyntax highlight\nmulti file editing",
      },
      {
        num: 19,
        title: "Configuration file",
        desc: "Vim ki settings yahan likhi jaati hain.",
        code: "~/.vimrc",
      },
      {
        num: 20,
        title: "Advantages",
        desc: "Bahut powerful, fast coding, professional tool — har Linux server par pehle se mil jaata hai.",
      },
      {
        num: 21,
        title: "Disadvantages",
        desc: "Seekhna mushkil, beginners modes me confuse ho jaate hain.",
      },
      {
        num: 22,
        title: "Real use",
        desc: "Programming, server editing, hacking tools ka config tune karna.",
      },
      {
        num: 23,
        title: "Practice commands",
        desc: "In files par roz practice karo.",
        code: "vim test.txt\nvim script.php\nvim config.conf",
      },
      {
        num: 24,
        title: "Beginner tip",
        desc: "Pehle Nano par 1-2 hafta haath set karo, fir Vim shuru karo. Direct Vim se start karoge to frustration jaldi aayega.",
      },
    ],
  },
];

const COMPARISON = [
  {
    point: "Learning curve",
    nano: "Bahut easy — 5 min me chalu.",
    vim: "Mushkil — proper practice maangta hai.",
  },
  {
    point: "Modes",
    nano: "Koi mode nahi.",
    vim: "Normal / Insert / Visual modes.",
  },
  {
    point: "Speed (expert)",
    nano: "Average.",
    vim: "Bahut fast (keyboard-only navigation).",
  },
  {
    point: "Best use",
    nano: "Quick edits, config tweak, notes.",
    vim: "Coding, server editing, large files.",
  },
  {
    point: "Customization",
    nano: "Limited (.nanorc).",
    vim: "Bahut deep (~/.vimrc + plugins).",
  },
];

export default function TextEditingPage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <Link href="/termux-tools">
          <a className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 font-mono">
            <ArrowLeft size={14} /> back to Termux tools
          </a>
        </Link>

        <div className="mb-12 border-b border-border pb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 text-primary mb-4">
              <Pencil size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">
                Text Editing — <span className="text-primary">Nano &amp; Vim</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Termux me sabse zaruri 2 text editors — Nano (simple, beginner)
              aur Vim (powerful, pro). Dono ka complete guide ek hi page par —
              install, shortcuts, modes, real use cases aur tips.
            </p>
          </motion.div>
        </div>

        <div className="space-y-16">
          {EDITORS.map((ed) => (
            <section key={ed.key}>
              {/* Editor header */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <FileText size={22} className="text-primary" />
                  <span className="text-xs font-mono px-2 py-1 rounded border border-primary/40 text-primary bg-primary/5">
                    {ed.tag}
                  </span>
                  <h2 className="text-3xl font-bold font-mono text-white">
                    {ed.name}
                  </h2>
                </div>
                <p className="text-base text-gray-300 leading-relaxed">
                  {ed.intro}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {ed.items.map((it, i) => (
                  <motion.div
                    key={`${ed.key}-${it.num}`}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: 0.01 * i }}
                    className="rounded-lg border border-border bg-card/40 hover:border-primary/50 transition-colors overflow-hidden"
                  >
                    <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-border bg-background/40">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                          #{String(it.num).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-primary text-sm truncate">
                          {it.title}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {it.desc}
                      </p>
                      {it.code && (
                        <pre className="bg-[#05080a] border border-border rounded p-2.5 text-xs font-mono text-gray-200 overflow-x-auto leading-relaxed">
                          {it.code}
                        </pre>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          ))}

          {/* Comparison table */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold font-mono text-white mb-5">
              Nano vs Vim — Quick Compare
            </h2>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead className="bg-background/60 text-left font-mono text-primary">
                  <tr>
                    <th className="px-4 py-3 border-b border-border">Point</th>
                    <th className="px-4 py-3 border-b border-border">Nano</th>
                    <th className="px-4 py-3 border-b border-border">Vim</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr
                      key={row.point}
                      className="border-b border-border/60 last:border-b-0"
                    >
                      <td className="px-4 py-3 font-mono text-white align-top">
                        {row.point}
                      </td>
                      <td className="px-4 py-3 text-gray-300 align-top">
                        {row.nano}
                      </td>
                      <td className="px-4 py-3 text-gray-300 align-top">
                        {row.vim}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#0a0f0d] border border-primary/20 p-6 rounded-xl text-sm text-muted-foreground font-mono space-y-2"
          >
            <p>
              <span className="text-primary">final summary:</span> Nano = Simple
              editing. Vim = Professional editing.
            </p>
            <p>
              Beginner roadmap: Nano par confidence banao → fir Vim ke modes
              seekho → 1 mahine me Vim me bhi comfortable ho jaoge.
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
