import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, FileCode2 } from "lucide-react";
import { Layout } from "@/components/layout";

type Script = { title: string; desc: string; code: string };
type Group = {
  tag: string;
  title: string;
  range: string;
  note: string;
  items: Script[];
};

const GROUPS: Group[] = [
  {
    tag: "BASIC",
    title: "Basic",
    range: "1–20",
    note: "Print, input, file, OS — Python ki neev pakki karne wale chhote scripts.",
    items: [
      {
        title: "Hello world",
        desc: "Pehla program — screen par message print.",
        code: `print("Hello Hacker")`,
      },
      {
        title: "User input script",
        desc: "User se input lekar greet karna.",
        code: `name = input("Tera naam? ")\nprint("Hi", name)`,
      },
      {
        title: "Calculator (basic)",
        desc: "Do number ka +, -, *, / karna.",
        code: `a = float(input("a: "))\nb = float(input("b: "))\nop = input("op (+,-,*,/): ")\nprint({"+":a+b,"-":a-b,"*":a*b,"/":a/b}[op])`,
      },
      {
        title: "Even / Odd checker",
        desc: "Number even hai ya odd batayega.",
        code: `n = int(input("n: "))\nprint("Even" if n % 2 == 0 else "Odd")`,
      },
      {
        title: "Random number generator",
        desc: "1 se 100 ke beech random number.",
        code: `import random\nprint(random.randint(1, 100))`,
      },
      {
        title: "Guess game",
        desc: "User secret number guess kare.",
        code: `import random\nn = random.randint(1, 10)\nwhile True:\n    g = int(input("Guess: "))\n    if g == n: print("Right!"); break\n    print("Up" if g < n else "Down")`,
      },
      {
        title: "Countdown timer",
        desc: "Diye gaye seconds tak ulta count.",
        code: `import time\nt = int(input("seconds: "))\nwhile t > 0:\n    print(t); time.sleep(1); t -= 1\nprint("Done")`,
      },
      {
        title: "File read / write",
        desc: "Text file me likhna aur padhna.",
        code: `open("out.txt","w").write("Hello\\nWorld")\nprint(open("out.txt").read())`,
      },
      {
        title: "Directory list",
        desc: "Current folder ki saari files dikhana.",
        code: `import os\nfor f in os.listdir("."):\n    print(f)`,
      },
      {
        title: "Ping script",
        desc: "Kisi host ko 4 baar ping karna.",
        code: `import os\nos.system("ping -c 4 google.com")`,
      },
      {
        title: "System info",
        desc: "OS aur kernel ki info nikalna.",
        code: `import platform\nprint(platform.system(), platform.release(), platform.machine())`,
      },
      {
        title: "Wordlist generator",
        desc: "Diye gaye words se simple wordlist banana.",
        code: `words = ["admin", "root", "test"]\nopen("wl.txt","w").write("\\n".join(words))`,
      },
      {
        title: "Password generator",
        desc: "Random strong password banana.",
        code: `import random, string\nchars = string.ascii_letters + string.digits + "@#$%"\nprint("".join(random.choice(chars) for _ in range(12)))`,
      },
      {
        title: "File rename script",
        desc: "Ek file ka naam badalna.",
        code: `import os\nos.rename("old.txt", "new.txt")`,
      },
      {
        title: "Port checker",
        desc: "Diya gaya port open hai ya nahi.",
        code: `import socket\ns = socket.socket()\ns.settimeout(2)\nprint("OPEN" if s.connect_ex(("127.0.0.1", 22)) == 0 else "CLOSED")`,
      },
      {
        title: "URL opener",
        desc: "Browser me URL kholna.",
        code: `import webbrowser\nwebbrowser.open("https://google.com")`,
      },
      {
        title: "Message repeater",
        desc: "Ek message N baar print karna.",
        code: `msg = input("msg: ")\nn = int(input("n: "))\nfor _ in range(n): print(msg)`,
      },
      {
        title: "Random color picker",
        desc: "Random hex color print karna.",
        code: `import random\nprint("#" + "".join(random.choice("0123456789ABCDEF") for _ in range(6)))`,
      },
      {
        title: "Folder creator",
        desc: "Naya folder banana (already ho to skip).",
        code: `import os\nos.makedirs("new_folder", exist_ok=True)`,
      },
      {
        title: "File viewer",
        desc: "File ka content terminal me dikhana.",
        code: `print(open("notes.txt").read())`,
      },
    ],
  },
  {
    tag: "INTER",
    title: "Intermediate",
    range: "21–40",
    note: "Network checks, login system, search tools — chhote real-life utilities.",
    items: [
      {
        title: "Website status checker",
        desc: "URL ka HTTP status code check karna.",
        code: `import requests\nr = requests.get("https://example.com")\nprint(r.status_code)`,
      },
      {
        title: "Email slicer",
        desc: "Email se username aur domain alag karna.",
        code: `e = input("email: ")\nu, d = e.split("@")\nprint("user:", u, "domain:", d)`,
      },
      {
        title: "Password strength checker",
        desc: "Length aur variety se strength batana.",
        code: `p = input("pw: ")\nscore = sum([any(c.islower() for c in p), any(c.isupper() for c in p), any(c.isdigit() for c in p), len(p) >= 8])\nprint(["weak","ok","good","strong"][score-1])`,
      },
      {
        title: "Log analyzer",
        desc: "Log file me 'error' wali lines count karna.",
        code: `lines = open("app.log").readlines()\nprint("errors:", sum("error" in l.lower() for l in lines))`,
      },
      {
        title: "Bulk file creator",
        desc: "Ek saath 10 empty files banana.",
        code: `for i in range(10):\n    open(f"file_{i}.txt","w").close()`,
      },
      {
        title: "CPU info script",
        desc: "CPU count aur load info.",
        code: `import os, multiprocessing\nprint("cores:", multiprocessing.cpu_count())\nprint("load:", os.getloadavg())`,
      },
      {
        title: "Internet checker",
        desc: "Net chal raha hai ya nahi check karna.",
        code: `import socket\ntry:\n    socket.create_connection(("8.8.8.8", 53), 3)\n    print("ONLINE")\nexcept: print("OFFLINE")`,
      },
      {
        title: "Simple chatbot",
        desc: "Keyword based reply dene wala bot.",
        code: `while True:\n    msg = input("you: ").lower()\n    if msg in ("bye","exit"): break\n    print("bot:", "hi!" if "hi" in msg else "samjha nahi")`,
      },
      {
        title: "Number operations",
        desc: "Square, cube aur factorial nikalna.",
        code: `import math\nn = int(input("n: "))\nprint("sq:", n*n, "cube:", n**3, "fact:", math.factorial(n))`,
      },
      {
        title: "CLI menu tool",
        desc: "Menu se option choose karna.",
        code: `print("1. Hi\\n2. Bye")\nc = input("> ")\nprint("Hello!" if c == "1" else "Goodbye!")`,
      },
      {
        title: "Login system",
        desc: "Username aur password verify karna.",
        code: `users = {"admin": "1234"}\nu = input("user: "); p = input("pw: ")\nprint("OK" if users.get(u) == p else "FAIL")`,
      },
      {
        title: "Notes saver",
        desc: "Notes ko file me append karna.",
        code: `note = input("note: ")\nopen("notes.txt","a").write(note + "\\n")`,
      },
      {
        title: "File search tool",
        desc: "Folder me file dhundhna.",
        code: `import os\nfor root, _, files in os.walk("."):\n    for f in files:\n        if "config" in f: print(os.path.join(root, f))`,
      },
      {
        title: "Username generator",
        desc: "Naam + random number se username.",
        code: `import random\nname = input("name: ")\nprint(name + str(random.randint(100, 999)))`,
      },
      {
        title: "Disk usage checker",
        desc: "Disk ka total / free space.",
        code: `import shutil\nt, u, f = shutil.disk_usage("/")\nprint("free:", f // (1024**3), "GB")`,
      },
      {
        title: "Folder size checker",
        desc: "Folder ke andar saari files ka total size.",
        code: `import os\ntotal = sum(os.path.getsize(os.path.join(r,f)) for r,_,fs in os.walk(".") for f in fs)\nprint("size MB:", round(total/1024/1024, 2))`,
      },
      {
        title: "Backup script",
        desc: "Folder ka zip backup banana.",
        code: `import shutil\nshutil.make_archive("backup", "zip", "my_folder")`,
      },
      {
        title: "Multi ping",
        desc: "List ke saare hosts ko ping karna.",
        code: `import os\nfor h in ["google.com", "8.8.8.8", "github.com"]:\n    os.system(f"ping -c 1 {h}")`,
      },
      {
        title: "Quote generator",
        desc: "Random motivational quote print.",
        code: `import random\nquotes = ["Code daily.", "Errors teach.", "Build, don't watch."]\nprint(random.choice(quotes))`,
      },
      {
        title: "CLI menu system",
        desc: "Looping menu jab tak exit na ho.",
        code: `while True:\n    c = input("1=hi 2=bye q=quit: ")\n    if c == "q": break\n    print("hi" if c == "1" else "bye")`,
      },
    ],
  },
  {
    tag: "ADV-BEG",
    title: "Advanced Beginner",
    range: "41–60",
    note: "JSON, OTP, automation aur file organizer — real toolkit ka starter.",
    items: [
      {
        title: "JSON read / write",
        desc: "Dictionary ko JSON file me save aur read.",
        code: `import json\ndata = {"name": "Bob", "age": 21}\njson.dump(data, open("d.json","w"))\nprint(json.load(open("d.json")))`,
      },
      {
        title: "Custom wordlist generator",
        desc: "Naam + saal milake wordlist banana.",
        code: `name = "bob"\nwl = [name + str(y) for y in range(1990, 2010)]\nopen("wl.txt","w").write("\\n".join(wl))`,
      },
      {
        title: "File delete tool",
        desc: "File delete karna agar exist kare.",
        code: `import os\nf = "old.txt"\nif os.path.exists(f): os.remove(f)`,
      },
      {
        title: "Directory cleaner",
        desc: "Folder ki saari .tmp files delete.",
        code: `import os, glob\nfor f in glob.glob("*.tmp"): os.remove(f)`,
      },
      {
        title: "Time script",
        desc: "Current date aur time print.",
        code: `from datetime import datetime\nprint(datetime.now().strftime("%Y-%m-%d %H:%M:%S"))`,
      },
      {
        title: "OTP generator",
        desc: "6-digit random OTP banana.",
        code: `import random\nprint("".join(str(random.randint(0,9)) for _ in range(6)))`,
      },
      {
        title: "URL downloader",
        desc: "URL se file download karna.",
        code: `import urllib.request\nurllib.request.urlretrieve("https://example.com/file.txt", "file.txt")`,
      },
      {
        title: "Text search in file",
        desc: "File me word dhundh ke line numbers dena.",
        code: `for i, line in enumerate(open("notes.txt"), 1):\n    if "hacker" in line: print(i, line.strip())`,
      },
      {
        title: "Random data generator",
        desc: "Random naam + age ka set.",
        code: `import random\nnames = ["bob","alice","raj"]\nprint(random.choice(names), random.randint(18, 40))`,
      },
      {
        title: "Auto repeater",
        desc: "Command ko har 2 sec repeat karna.",
        code: `import time\nwhile True:\n    print("running...")\n    time.sleep(2)`,
      },
      {
        title: "To-do list CLI",
        desc: "Tasks add/list karna.",
        code: `tasks = []\nwhile True:\n    c = input("a=add l=list q=quit: ")\n    if c == "q": break\n    if c == "a": tasks.append(input("task: "))\n    if c == "l": print(tasks)`,
      },
      {
        title: "File organizer",
        desc: "Extension ke hisab se files folder me move.",
        code: `import os, shutil\nfor f in os.listdir("."):\n    if f.endswith(".jpg"):\n        os.makedirs("img", exist_ok=True)\n        shutil.move(f, "img/" + f)`,
      },
      {
        title: "Wordlist saver",
        desc: "User se inputs lekar wordlist save karna.",
        code: `wl = []\nwhile True:\n    w = input("word (q=quit): ")\n    if w == "q": break\n    wl.append(w)\nopen("wl.txt","w").write("\\n".join(wl))`,
      },
      {
        title: "Alarm script",
        desc: "Diye gaye seconds baad beep / message.",
        code: `import time\ntime.sleep(int(input("sec: ")))\nprint("\\a ALARM!")`,
      },
      {
        title: "Folder backup",
        desc: "Folder ko timestamp ke saath copy karna.",
        code: `import shutil, time\nshutil.copytree("data", "data_" + time.strftime("%Y%m%d"))`,
      },
      {
        title: "Username checker",
        desc: "Username allowed list me hai ya nahi.",
        code: `allowed = ["admin","bob","alice"]\nu = input("user: ")\nprint("OK" if u in allowed else "NO")`,
      },
      {
        title: "Text uppercase tool",
        desc: "Diya hua text uppercase me convert.",
        code: `print(input("text: ").upper())`,
      },
      {
        title: "Table generator",
        desc: "Diye gaye number ka table.",
        code: `n = int(input("n: "))\nfor i in range(1, 11): print(f"{n} x {i} = {n*i}")`,
      },
      {
        title: "Line counter",
        desc: "File me total lines count.",
        code: `print(sum(1 for _ in open("notes.txt")))`,
      },
      {
        title: "Menu calculator",
        desc: "Menu se operation choose karke calc.",
        code: `a, b = float(input("a: ")), float(input("b: "))\nops = {"1":a+b, "2":a-b, "3":a*b, "4":a/b}\nprint(ops[input("1+ 2- 3* 4/: ")])`,
      },
    ],
  },
  {
    tag: "ADV",
    title: "Advanced",
    range: "61–80",
    note: "Encryption, multi-URL checker, file tools — pro level mini utilities.",
    items: [
      {
        title: "IP ping list checker",
        desc: "List ke har IP ko ping karke status.",
        code: `import os\nfor ip in ["8.8.8.8","1.1.1.1","9.9.9.9"]:\n    r = os.system(f"ping -c 1 -W 1 {ip} > /dev/null")\n    print(ip, "UP" if r == 0 else "DOWN")`,
      },
      {
        title: "Notes reader",
        desc: "Saari notes file padhna.",
        code: `print(open("notes.txt").read())`,
      },
      {
        title: "File extension finder",
        desc: "Diye gaye extension ki saari files.",
        code: `import os\nfor f in os.listdir("."):\n    if f.endswith(".py"): print(f)`,
      },
      {
        title: "Random name picker",
        desc: "List me se random naam choose karna.",
        code: `import random\nprint(random.choice(["bob","alice","raj","sara"]))`,
      },
      {
        title: "Disk space checker",
        desc: "Total, used aur free space.",
        code: `import shutil\nt,u,f = shutil.disk_usage("/")\nprint(f"total={t//1e9:.0f}GB used={u//1e9:.0f}GB free={f//1e9:.0f}GB")`,
      },
      {
        title: "Simple encryption",
        desc: "Caesar cipher se text encrypt karna.",
        code: `text = input("text: ")\nshift = 3\nprint("".join(chr((ord(c)+shift)%256) for c in text))`,
      },
      {
        title: "Decryption tool",
        desc: "Caesar cipher se decrypt.",
        code: `text = input("enc: ")\nshift = 3\nprint("".join(chr((ord(c)-shift)%256) for c in text))`,
      },
      {
        title: "Multi URL checker",
        desc: "List ke saare URLs ka status check.",
        code: `import requests\nfor u in ["https://google.com","https://github.com"]:\n    print(u, requests.get(u).status_code)`,
      },
      {
        title: "File sort by size",
        desc: "Folder ki files ko size ke order me dikhana.",
        code: `import os\nfiles = [(f, os.path.getsize(f)) for f in os.listdir(".") if os.path.isfile(f)]\nfor f,s in sorted(files, key=lambda x: x[1], reverse=True): print(s, f)`,
      },
      {
        title: "Log writer",
        desc: "Timestamp ke saath log line likhna.",
        code: `from datetime import datetime\nopen("app.log","a").write(f"[{datetime.now()}] event\\n")`,
      },
      {
        title: "Bulk file renamer",
        desc: "Saari .txt files ko number wise rename.",
        code: `import os\nfor i, f in enumerate([x for x in os.listdir(".") if x.endswith(".txt")], 1):\n    os.rename(f, f"file_{i}.txt")`,
      },
      {
        title: "Word counter",
        desc: "File me total words count.",
        code: `print(len(open("notes.txt").read().split()))`,
      },
      {
        title: "Nested folder creator",
        desc: "Multiple level deep folder banana.",
        code: `import os\nos.makedirs("a/b/c/d", exist_ok=True)`,
      },
      {
        title: "File copy tool",
        desc: "File ko ek se dusri jagah copy.",
        code: `import shutil\nshutil.copy("a.txt", "backup/a.txt")`,
      },
      {
        title: "Random list generator",
        desc: "10 random numbers ki list.",
        code: `import random\nprint([random.randint(1, 100) for _ in range(10)])`,
      },
      {
        title: "Timer script",
        desc: "Diye time tak countdown + done.",
        code: `import time\nfor i in range(5, 0, -1):\n    print(i); time.sleep(1)\nprint("Time up!")`,
      },
      {
        title: "Username wordlist tool",
        desc: "Naam + suffix milake wordlist banana.",
        code: `name = "bob"\nwl = [name + s for s in ["123","2024","@","_x"]]\nopen("wl.txt","w").write("\\n".join(wl))`,
      },
      {
        title: "File exists checker",
        desc: "File hai ya nahi check karna.",
        code: `import os\nprint("YES" if os.path.exists("notes.txt") else "NO")`,
      },
      {
        title: "Reverse text",
        desc: "String ko ulta print karna.",
        code: `print(input("text: ")[::-1])`,
      },
      {
        title: "Password list checker",
        desc: "Password wordlist ke against check karna.",
        code: `target = "1234"\nfor pw in open("wl.txt"):\n    if pw.strip() == target:\n        print("FOUND:", pw); break`,
      },
    ],
  },
];

const ROADMAP = [
  "Python basics (variables, if-else, loops, functions)",
  "File handling (open, read, write)",
  "OS module (os, shutil, glob)",
  "Requests / API (HTTP calls)",
  "Automation (cron, schedulers, scripts combine)",
];

const COMBOS = [
  "Mini Termux Toolkit",
  "File Manager CLI",
  "Password Tool",
  "Automation Scripts Pack",
  "Ethical Hacking Toolkit (basic)",
];

export default function SimpleScriptsPage() {
  let runningId = 0;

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
              <FileCode2 size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">
                Simple <span className="text-primary">Scripts 1–80</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Basic se Advanced tak 80 ready-to-run Python scripts — har ek
              ka kaam Hinglish me samjhaaya hai aur full working code bhi diya
              hai. Termux me copy-paste karke turant chala sakte ho.
            </p>
          </motion.div>
        </div>

        <div className="space-y-12">
          {GROUPS.map((g, gi) => (
            <motion.section
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.02 * gi }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono px-2 py-1 rounded border border-primary/40 text-primary bg-primary/5">
                  {g.tag}
                </span>
                <h2 className="text-2xl font-bold font-mono text-white">
                  {g.title}
                </h2>
                <span className="text-sm font-mono text-muted-foreground">
                  ({g.range})
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-5 ml-1">
                {g.note}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {g.items.map((it) => {
                  runningId += 1;
                  return (
                    <div
                      key={`${g.title}-${runningId}`}
                      className="rounded-lg border border-border bg-card/40 hover:border-primary/50 transition-colors overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-border bg-background/40">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                            #{String(runningId).padStart(2, "0")}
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
                        <pre className="bg-[#05080a] border border-border rounded p-2.5 text-xs font-mono text-gray-200 overflow-x-auto leading-relaxed">
                          {it.code}
                        </pre>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-primary/30 rounded-xl p-6 bg-[#0a0f0d]"
          >
            <h3 className="text-xl font-bold font-mono text-white mb-3">
              Inhe combine karke kya bana sakte ho
            </h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {COMBOS.map((c) => (
                <span
                  key={c}
                  className="text-xs font-mono px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary"
                >
                  {c}
                </span>
              ))}
            </div>

            <h3 className="text-xl font-bold font-mono text-white mb-3">
              Seekhne ka sahi roadmap
            </h3>
            <ol className="space-y-2 mb-6">
              {ROADMAP.map((r, i) => (
                <li
                  key={r}
                  className="flex items-start gap-3 text-sm text-gray-300"
                >
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-primary/40 text-primary bg-primary/5 shrink-0 mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{r}</span>
                </li>
              ))}
            </ol>

            <div className="pt-5 border-t border-border text-sm text-muted-foreground font-mono space-y-1">
              <p>
                <span className="text-primary">pro tip:</span> Copy mat karo —
                khud modify karo. Combine karoge tabhi project banega.
              </p>
              <p>Practice = skill.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
