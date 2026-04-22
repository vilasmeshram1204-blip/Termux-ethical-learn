import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Code2, AlertTriangle } from "lucide-react";
import { Layout } from "@/components/layout";

type CodeBlock = { label?: string; code: string };
type Section = {
  num: number;
  title: string;
  intro: string;
  bullets?: string[];
  blocks?: CodeBlock[];
  projects?: string[];
  warn?: string;
};

const SECTIONS: Section[] = [
  {
    num: 1,
    title: "Programming kya hai (Base)",
    intro:
      "Computer ko instructions dena = Programming. Har language alag dikhti hai par core concepts same hote hain — pehle inhe pakka karo, baad me koi bhi language seekhna easy lagega.",
    bullets: [
      "Variables — data store karne ka dabba.",
      "If-Else — condition ke hisab se decision lena.",
      "Loops — same kaam bar-bar karna.",
      "Functions — code ka reusable block.",
      "Arrays / Lists — kai values ek hi variable me.",
    ],
  },
  {
    num: 2,
    title: "First Language — Python (Start Here)",
    intro:
      "Python sabse easy aur powerful starter language hai. Termux me 2 minute me install ho jaati hai aur isi se automation, scripts aur tools banane shuru ho jaate hain.",
    blocks: [
      {
        label: "Install (Termux)",
        code: "apt update\napt upgrade\napt install python",
      },
      {
        label: "Pehla program",
        code: 'print("Hello Hacker")\nname = input("Tera naam? ")\nprint("Hi", name)',
      },
      {
        label: "If-Else",
        code: 'age = int(input("Age? "))\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")',
      },
      {
        label: "Loop + Function",
        code: 'def square(n):\n    return n * n\n\nfor i in range(1, 6):\n    print(i, square(i))',
      },
    ],
    projects: ["Calculator", "Password generator", "File organizer"],
  },
  {
    num: 3,
    title: "Second Language — JavaScript",
    intro:
      "JavaScript browser aur server (Node.js) dono jagah chalti hai. API, websites aur chat apps banane ke liye must hai.",
    blocks: [
      {
        label: "Install Node.js",
        code: "apt install nodejs",
      },
      {
        label: "Variables aur function",
        code: 'const name = "Hacker";\nlet score = 0;\n\nfunction greet(n) {\n  return `Hi ${n}`;\n}\nconsole.log(greet(name));',
      },
      {
        label: "Array + loop",
        code: 'const tools = ["nmap", "hydra", "sqlmap"];\ntools.forEach((t) => console.log(t));',
      },
      {
        label: "Async / fetch",
        code: 'async function getUser() {\n  const res = await fetch("https://api.github.com/users/torvalds");\n  const data = await res.json();\n  console.log(data.name);\n}\ngetUser();',
      },
    ],
    projects: ["API server (Express)", "Chat app (Socket.io)"],
  },
  {
    num: 4,
    title: "Third Language — PHP",
    intro:
      "PHP backend ki classic language hai — login systems, blogs, admin panels. MySQL/MariaDB ke saath best combo banta hai.",
    blocks: [
      {
        label: "Install PHP + MariaDB",
        code: "apt install php mariadb",
      },
      {
        label: "Form handle karna",
        code: '<?php\nif ($_SERVER["REQUEST_METHOD"] === "POST") {\n  $user = $_POST["username"];\n  echo "Welcome $user";\n}\n?>',
      },
      {
        label: "Session start karna",
        code: '<?php\nsession_start();\n$_SESSION["user"] = "bob";\necho $_SESSION["user"];\n?>',
      },
      {
        label: "Database connect",
        code: '<?php\n$db = new mysqli("localhost", "root", "", "mydb");\n$res = $db->query("SELECT * FROM users");\nwhile ($row = $res->fetch_assoc()) {\n  echo $row["name"], "\\n";\n}\n?>',
      },
    ],
    projects: ["Login system", "Blog website", "Admin panel"],
  },
  {
    num: 5,
    title: "Database (Data Handling)",
    intro:
      "Data store karna ho to MariaDB / MySQL seekho. Basic SQL har developer ke liye must hai.",
    blocks: [
      {
        label: "Database aur table banana",
        code: 'CREATE DATABASE mydb;\nUSE mydb;\nCREATE TABLE users (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  name VARCHAR(50),\n  email VARCHAR(100)\n);',
      },
      {
        label: "Data insert / select / delete",
        code: 'INSERT INTO users (name, email) VALUES ("Bob", "bob@x.com");\nSELECT * FROM users;\nDELETE FROM users WHERE id = 1;',
      },
    ],
  },
  {
    num: 6,
    title: "Full Termux Dev Setup",
    intro:
      "Real development ke liye ye essential tools ek saath install kar lo — version control, compiler, editor aur SSH.",
    blocks: [
      {
        label: "Sab ek hi command me",
        code: "apt install git clang make vim tmux openssh",
      },
    ],
    bullets: [
      "git — code version control aur GitHub upload.",
      "clang — C/C++ compiler.",
      "make — build automation tool.",
      "vim — terminal text editor.",
      "tmux — ek hi terminal me multiple sessions.",
      "openssh — remote server me login karne ke liye.",
    ],
  },
  {
    num: 7,
    title: "Cyber Security (Important)",
    intro:
      "Programming + security ka combo bahut powerful hai. Sirf ethical way me seekho — apne lab par hi test karo, kisi ki marzi ke bina kuch nahi.",
    bullets: [
      "SQL Injection — input sanitize na karne se database attack.",
      "XSS (Cross-site Scripting) — page me malicious script inject hona.",
      "Authentication — login, session, password hashing.",
    ],
    blocks: [
      {
        label: "Python: simple port scanner",
        code: 'import socket\n\ntarget = "192.168.1.1"\nfor port in [22, 80, 443, 8080]:\n    s = socket.socket()\n    s.settimeout(1)\n    if s.connect_ex((target, port)) == 0:\n        print(port, "OPEN")\n    s.close()',
      },
      {
        label: "Python: chhota web scanner",
        code: 'import requests\n\nurl = "https://example.com"\nr = requests.get(url)\nprint("Status:", r.status_code)\nprint("Server:", r.headers.get("Server"))',
      },
    ],
    warn: "Cyber security tools sirf un systems par chalao jin par tumhe likhit permission hai.",
  },
  {
    num: 8,
    title: "REAL PROJECTS (sabse zaruri)",
    intro:
      "Theory se kuch nahi banta — projects banao. Levels me badho, har project GitHub par dalo.",
    bullets: [
      "Beginner: Calculator, To-do app",
      "Intermediate: Login system, Blog website",
      "Advanced: REST API, Chat app, Automation tool",
    ],
  },
  {
    num: 9,
    title: "EARNING ROADMAP",
    intro:
      "Skill seekhne ke baad usse paisa kaise banta hai — yahi practical roadmap hai.",
    bullets: [
      "Start: Freelancing (Fiverr, Upwork), local clients ke liye chhote websites.",
      "Advance: Apna SaaS / tools sell karna, Blog + YouTube se passive income.",
    ],
  },
  {
    num: 10,
    title: "30 DAYS PLAN (Follow karo)",
    intro:
      "1 mahine ka realistic plan — har week ek language ya skill par focus.",
    bullets: [
      "Week 1: Python basics + 5 chhote programs.",
      "Week 2: JavaScript basics + 1 mini project.",
      "Week 3: PHP + MySQL + Login system.",
      "Week 4: 1 bada project banao + GitHub par upload karo.",
    ],
  },
  {
    num: 11,
    title: "Advanced Level (Pro banne ke liye)",
    intro:
      "Beginner se Pro tak jaane ke liye ye topics zaroor cover karo.",
    bullets: [
      "APIs — REST, JSON request/response.",
      "JSON — modern data exchange ka standard format.",
      "Networking — HTTP, sockets, ports samajhna.",
      "Linux commands — terminal me confident hona.",
      "Optional: C language — low-level memory aur performance ke liye.",
    ],
    blocks: [
      {
        label: "Example: JSON parse in Python",
        code: 'import json\n\ndata = \'{"name": "Bob", "age": 21}\'\nuser = json.loads(data)\nprint(user["name"])',
      },
    ],
  },
  {
    num: 12,
    title: "Mistakes mat karna",
    intro:
      "Ye 3 galtiyaan 90% beginners karte hain — inse bacho aur safe dur tak chalo.",
    bullets: [
      "Copy-paste coding — bina samjhe code chipkana.",
      "Practice skip karna — sirf padhna, type na karna.",
      "Sirf videos dekhna — haath chalaana zaroori hai.",
      "Daily 1 ghanta code likho — bhale chhota ho.",
      "Errors aaye to Google + ChatGPT use karo, par solution khud type karo.",
    ],
    warn: "Tutorial hell me mat fanso — 1 video dekho, 3 ghanta khud likho.",
  },
  {
    num: 13,
    title: "FINAL MASTER PATH",
    intro:
      "Yehi order follow karoge to confused nahi hoge — har step pichle par based hai.",
    bullets: [
      "1. Python (sochna seekh jaoge)",
      "2. JavaScript (web ke liye)",
      "3. PHP (backend + DB)",
      "4. Database (SQL must)",
      "5. Real Projects (portfolio banao)",
      "6. Cyber Security (specialization)",
    ],
  },
];

export default function ProgrammingPage() {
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
              <Code2 size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">
                Programming <span className="text-primary">Master Roadmap</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Termux par Python → JavaScript → PHP → Database → Projects →
              Security ka pura roadmap. Har section me concept, install
              commands aur ready-to-run code examples diye gaye hain.
            </p>
          </motion.div>
        </div>

        <div className="space-y-12">
          {SECTIONS.map((s, si) => (
            <motion.section
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.02 * si }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono px-2 py-1 rounded border border-primary/40 text-primary bg-primary/5">
                  {String(s.num).padStart(2, "0")}
                </span>
                <h2 className="text-2xl font-bold font-mono text-white">
                  {s.title}
                </h2>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed mb-5 ml-1">
                {s.intro}
              </p>

              {s.warn && (
                <div className="mb-5 flex items-start gap-2 p-3 rounded border border-yellow-500/40 bg-yellow-500/5 text-yellow-200 text-sm">
                  <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                  <span>{s.warn}</span>
                </div>
              )}

              {s.bullets && s.bullets.length > 0 && (
                <ul className="space-y-2 mb-5 ml-1">
                  {s.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="text-sm text-gray-300 leading-relaxed flex gap-2"
                    >
                      <span className="text-primary font-mono shrink-0">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {s.blocks && s.blocks.length > 0 && (
                <div className="space-y-3">
                  {s.blocks.map((b, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-border bg-card/40 overflow-hidden"
                    >
                      {b.label && (
                        <div className="px-4 py-2 border-b border-border bg-background/40">
                          <span className="font-mono text-primary text-xs">
                            {b.label}
                          </span>
                        </div>
                      )}
                      <pre className="bg-[#05080a] p-4 text-xs font-mono text-gray-200 overflow-x-auto leading-relaxed">
                        {b.code}
                      </pre>
                    </div>
                  ))}
                </div>
              )}

              {s.projects && s.projects.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.projects.map((p) => (
                    <span
                      key={p}
                      className="text-xs font-mono px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary"
                    >
                      project: {p}
                    </span>
                  ))}
                </div>
              )}
            </motion.section>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#0a0f0d] border border-primary/20 p-6 rounded-xl text-sm text-muted-foreground font-mono"
          >
            <span className="text-primary">final truth:</span> Coding videos se
            nahi, fingers se aati hai. Daily type karo — 6 mahine baad khud
            farak dekhoge.
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
