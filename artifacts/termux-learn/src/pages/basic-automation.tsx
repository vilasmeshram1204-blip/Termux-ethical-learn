import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Zap, Bot } from "lucide-react";
import { Layout } from "@/components/layout";

type Item = {
  num: number;
  title: string;
  desc: string;
  code?: string;
  example?: string;
};

type Group = {
  tag: string;
  title: string;
  intro: string;
  items: Item[];
};

const GROUPS: Group[] = [
  {
    tag: "INTRO",
    title: "Automation — basics samajho",
    intro:
      "Pehle samajhna zaruri hai ki automation hai kya, kyon karte hain, aur kis kis jagah use hoti hai.",
    items: [
      {
        num: 1,
        title: "Automation kya hai?",
        desc: "Kisi kaam ko bina manual mehnat ke, system ya script ki madad se apne aap karwana — yahi automation hai.",
        example: "Daily 9 baje WhatsApp message bhejna manually vs ek script jo apne aap bhej de.",
      },
      {
        num: 2,
        title: "Automation kyon zaruri hai?",
        desc: "Time bachata hai, repeat hone wale kaam easy karta hai, errors kam karta hai, productivity badhata hai.",
      },
      {
        num: 3,
        title: "Kahan kahan use hota hai?",
        desc: "Mobile apps, websites, servers, Linux/Termux, business processes, data handling — har jagah.",
      },
      {
        num: 4,
        title: "Basic automation ke types",
        desc: "Script-based, task scheduling, API automation, GUI automation — 4 main categories.",
      },
    ],
  },
  {
    tag: "SCRIPT",
    title: "Script-based automation",
    intro:
      "Sabse common type — Bash, Python, PHP scripts likh ke kaam automate karna.",
    items: [
      {
        num: 5,
        title: "Script automation",
        desc: "Python, Bash, PHP jaisi languages me chhote scripts likh ke kaam apne aap karwana.",
      },
      {
        num: 6,
        title: "Bash script example",
        desc: "Simple Bash script — terminal me ek line print karta hai.",
        code: '#!/bin/bash\necho "Hello World"',
        example: "Save as hello.sh, fir chalao: bash hello.sh",
      },
      {
        num: 7,
        title: "Python automation example",
        desc: "Python me automation start karne ka simplest example.",
        code: 'print("Hello Automation")',
        example: "Save as auto.py, fir: python auto.py",
      },
      {
        num: 8,
        title: "PHP automation example",
        desc: "PHP CLI mode me bhi script automation hota hai.",
        code: '<?php\necho "Automation";\n?>',
        example: "php script.php",
      },
    ],
  },
  {
    tag: "SCHED",
    title: "Task scheduling (cron)",
    intro:
      "Time set karke automatic tasks chalana — Linux/Termux ka sabse powerful automation feature.",
    items: [
      {
        num: 9,
        title: "Task scheduling kya hai?",
        desc: "System time set karke tasks apne aap run hote hain — bina aapke chhuye.",
      },
      {
        num: 10,
        title: "Cron job (Linux)",
        desc: "Cron Linux ka built-in scheduler hai — minute, ghanta, din, mahina set kar sakte ho.",
        code: "crontab -e     # editor open\ncrontab -l     # list jobs",
      },
      {
        num: 11,
        title: "Cron syntax",
        desc: "5 fields: minute, hour, day-of-month, month, day-of-week — fir command.",
        code: "* * * * * command\n│ │ │ │ │\n│ │ │ │ └── day of week (0-6)\n│ │ │ └──── month (1-12)\n│ │ └────── day (1-31)\n│ └──────── hour (0-23)\n└────────── minute (0-59)",
      },
      {
        num: 12,
        title: "Example cron",
        desc: "Daily subah 5 baje backup script chalana.",
        code: "0 5 * * * /home/user/backup.sh",
      },
    ],
  },
  {
    tag: "FILE",
    title: "File aur folder automation",
    intro:
      "Files create, copy, move, delete — sab kuch script se. Backup aur cleanup ke liye perfect.",
    items: [
      {
        num: 13,
        title: "File automation",
        desc: "Files apne aap create, move, delete karna — manual click ki zarurat nahi.",
      },
      {
        num: 14,
        title: "File copy",
        desc: "Ek file ko dusri jagah ya naam se copy karna.",
        code: "cp file1.txt file2.txt\ncp -r folder1 folder2   # poora folder",
      },
      {
        num: 15,
        title: "File move",
        desc: "File ko ek folder se dusre folder me bhejna ya rename karna.",
        code: "mv file1.txt folder/\nmv old.txt new.txt",
      },
      {
        num: 16,
        title: "File delete",
        desc: "File hatana — ek file ya pattern wali sab files.",
        code: "rm file.txt\nrm -rf folder/   # poora folder",
      },
      {
        num: 17,
        title: "Folder banana",
        desc: "Naya folder script se banana — date ke naam ka folder bhi possible.",
        code: 'mkdir auto_folder\nmkdir backup_$(date +%F)',
      },
      {
        num: 18,
        title: "Batch processing",
        desc: "Multiple files ek saath process karna — har file par same kaam.",
        code: "for f in *.txt; do\n  echo \"Processing $f\"\ndone",
      },
    ],
  },
  {
    tag: "LOGIC",
    title: "Loops aur conditions",
    intro:
      "Automation ka dimaag — loops aur if/else. Inhi se decisions liye jaate hain.",
    items: [
      {
        num: 19,
        title: "Loop automation",
        desc: "For loop ek hi kaam baar baar karwane ke liye use hota hai.",
      },
      {
        num: 20,
        title: "Python loop",
        desc: "0 se 4 tak number print karna.",
        code: "for i in range(5):\n    print(i)",
      },
      {
        num: 21,
        title: "Condition automation",
        desc: "Agar koi condition true ho to ek kaam, warna dusra — if/else.",
      },
      {
        num: 22,
        title: "If example",
        desc: "Number check karke message print.",
        code: 'x = 15\nif x > 10:\n    print("big")\nelse:\n    print("small")',
      },
    ],
  },
  {
    tag: "API",
    title: "API automation",
    intro:
      "API se data laana ya bhejna script se — har modern app ka backbone.",
    items: [
      {
        num: 23,
        title: "API automation",
        desc: "API se data apne aap fetch karna ya post karna.",
      },
      {
        num: 24,
        title: "API request example",
        desc: "Simple GET request — server se data maangna.",
        code: "GET /data HTTP/1.1\nHost: api.example.com",
      },
      {
        num: 25,
        title: "Python API call",
        desc: "Python ka requests library API call ke liye sabse popular hai.",
        code: 'import requests\n\nr = requests.get("https://api.github.com")\nprint(r.json())',
      },
      {
        num: 26,
        title: "POST request",
        desc: "Server par data bhejne ke liye POST use hota hai.",
        code: 'import requests\n\ndata = {"user": "ankit"}\nr = requests.post("https://httpbin.org/post", data=data)\nprint(r.text)',
      },
      {
        num: 27,
        title: "Authentication automation",
        desc: "Login token apne aap generate karna aur API calls me use karna.",
        code: 'headers = {"Authorization": "Bearer YOUR_TOKEN"}\nrequests.get(url, headers=headers)',
      },
      {
        num: 28,
        title: "Webhook automation",
        desc: "Real-time event trigger — koi event ho to server apne aap call kare.",
        example: "Payment success → automatic email + Telegram alert.",
      },
    ],
  },
  {
    tag: "WEB",
    title: "Web aur browser automation",
    intro:
      "Browser ko script se control karna — testing, scraping aur form fill ke liye.",
    items: [
      {
        num: 29,
        title: "Web automation",
        desc: "Website par auto tasks — login, click, form fill, data extract.",
      },
      {
        num: 30,
        title: "Selenium",
        desc: "Sabse popular browser automation tool — Python, Java sab me chalta hai.",
        code: "pip install selenium",
      },
      {
        num: 31,
        title: "Selenium example",
        desc: "Browser open karke Google search karna.",
        code: 'from selenium import webdriver\n\nd = webdriver.Chrome()\nd.get("https://google.com")\nd.find_element("name", "q").send_keys("termux")',
      },
      {
        num: 32,
        title: "Web scraping",
        desc: "Website se data nikalna — price tracker, news aggregator banane me kaam aata hai.",
      },
      {
        num: 33,
        title: "BeautifulSoup",
        desc: "HTML parse karne ki sabse popular Python library.",
        code: 'from bs4 import BeautifulSoup\n\nsoup = BeautifulSoup(html, "html.parser")\ntitle = soup.find("h1").text',
      },
      {
        num: 34,
        title: "Requests library",
        desc: "HTTP calls karne ke liye Python ki golden library.",
        code: "import requests\nhtml = requests.get(url).text",
      },
    ],
  },
  {
    tag: "MOBILE",
    title: "Mobile / Termux automation",
    intro:
      "Apne mobile ko ek mini server bana do — Termux se automation full power me chalti hai.",
    items: [
      {
        num: 35,
        title: "Mobile automation",
        desc: "Apps ko script se control karna — testing aur repetitive tasks ke liye.",
      },
      {
        num: 36,
        title: "Termux automation",
        desc: "Android terminal me bash/python scripts chalana — Linux jaisa power phone me.",
      },
      {
        num: 37,
        title: "Termux script run",
        desc: "Mobile me ek bash script likh ke chalana.",
        code: 'echo \'echo "Hello from Termux"\' > run.sh\nbash run.sh',
      },
      {
        num: 38,
        title: "Termux API automation",
        desc: "termux-api package se phone ke features control karna — battery, SMS, location.",
        code: "pkg install termux-api\ntermux-battery-status\ntermux-sms-send -n 9999999999 \"Hi\"",
      },
      {
        num: 39,
        title: "Tasker (Android)",
        desc: "Android ka GUI automation app — bina coding ke automation banata hai.",
        example: "Office pohochne par WiFi auto on, ringer silent.",
      },
    ],
  },
  {
    tag: "DATA",
    title: "Data automation",
    intro:
      "CSV, JSON, Excel — har format ko script se handle karna. Reports auto generate.",
    items: [
      {
        num: 40,
        title: "Data automation",
        desc: "CSV, JSON, Excel files apne aap padhna, likhna, transform karna.",
      },
      {
        num: 41,
        title: "CSV automation",
        desc: "Python me CSV file read aur write karna.",
        code: 'import csv\n\nwith open("data.csv") as f:\n    for row in csv.reader(f):\n        print(row)',
      },
      {
        num: 42,
        title: "JSON automation",
        desc: "API ka data JSON me aata hai — Python me directly dict ban jaata hai.",
        code: 'import json\n\ndata = json.loads(\'{"name":"ankit"}\')\nprint(data["name"])',
      },
      {
        num: 43,
        title: "Excel automation (openpyxl)",
        desc: "Spreadsheet apne aap update karna — sales report, attendance sheet.",
        code: 'from openpyxl import load_workbook\n\nwb = load_workbook("file.xlsx")\nws = wb.active\nws["A1"] = "Hello"\nwb.save("file.xlsx")',
      },
      {
        num: 44,
        title: "Report automation",
        desc: "Daily/weekly report apne aap generate karke email/Telegram par bhejna.",
      },
    ],
  },
  {
    tag: "BOT",
    title: "Bots aur messaging",
    intro:
      "WhatsApp, Telegram aur Email — automation ka sabse maza isi me hai.",
    items: [
      {
        num: 45,
        title: "Email automation",
        desc: "Python ke smtplib se apne aap email bhejna.",
        code: 'import smtplib\n\ns = smtplib.SMTP("smtp.gmail.com", 587)\ns.starttls()\ns.login("you@gmail.com", "app_password")\ns.sendmail("from", "to", "Hello")',
      },
      {
        num: 46,
        title: "Notification automation",
        desc: "Alerts apne aap bhejna — server down hote hi WhatsApp ping.",
      },
      {
        num: 47,
        title: "WhatsApp automation",
        desc: "pywhatkit library se WhatsApp message schedule karna.",
        code: 'import pywhatkit\npywhatkit.sendwhatmsg("+91...", "Hi", 14, 30)',
      },
      {
        num: 48,
        title: "Telegram bot",
        desc: "Telegram me apna bot banao — BotFather se token lo, fir python-telegram-bot use karo.",
        code: 'pip install python-telegram-bot\n\nfrom telegram.ext import Updater\nu = Updater("TOKEN")',
      },
      {
        num: 49,
        title: "Chatbot automation",
        desc: "Auto reply system — keyword match karke jawab bhejna.",
      },
      {
        num: 50,
        title: "Trigger automation",
        desc: "Event hone par hi script chale — file change, time, message receive.",
        example: "Naya order aate hi packing slip auto print.",
      },
    ],
  },
  {
    tag: "SYS",
    title: "System aur server automation",
    intro:
      "Server par chalne wale tasks — backup, monitoring, log handling, updates.",
    items: [
      {
        num: 51,
        title: "Backup automation",
        desc: "Auto backup system — daily 2 baje data backup folder me copy.",
        code: '#!/bin/bash\ncp -r /data /backup/$(date +%F)',
      },
      {
        num: 52,
        title: "Database automation",
        desc: "MySQL queries apne aap run karwana — daily report ke liye.",
        code: 'mysql -u root -p db_name < query.sql',
      },
      {
        num: 53,
        title: "SQL automation",
        desc: "Schedule par SELECT/INSERT chalwana — analytics ke liye.",
        code: "SELECT * FROM users WHERE created_at > NOW() - INTERVAL 1 DAY;",
      },
      {
        num: 54,
        title: "Login automation",
        desc: "Auto login system — saved credentials se script login kare.",
      },
      {
        num: 55,
        title: "System monitoring",
        desc: "CPU, RAM auto check — limit cross hote hi alert.",
        code: 'top -bn1 | grep "Cpu"\nfree -h',
      },
      {
        num: 56,
        title: "Log automation",
        desc: "Logs apne aap save aur rotate — purane delete, naye banao.",
        code: '#!/bin/bash\necho "$(date): script ran" >> /var/log/myscript.log',
      },
      {
        num: 57,
        title: "Security automation",
        desc: "Firewall rules apne aap apply — suspicious IP block.",
        code: "iptables -A INPUT -s 1.2.3.4 -j DROP",
      },
      {
        num: 58,
        title: "Update automation",
        desc: "System apne aap update — daily night me.",
        code: "0 3 * * * apt update && apt upgrade -y",
      },
      {
        num: 59,
        title: "Software install/uninstall",
        desc: "Naya server setup karte time ek hi script se sab kuch install.",
        code: "#!/bin/bash\napt install -y git python3 nginx",
      },
    ],
  },
  {
    tag: "GUI",
    title: "GUI automation",
    intro:
      "Mouse aur keyboard ko script se control karna — desktop apps automate karne ke liye.",
    items: [
      {
        num: 60,
        title: "GUI automation",
        desc: "Mouse aur keyboard control — koi bhi desktop app automate kar sakte ho.",
      },
      {
        num: 61,
        title: "PyAutoGUI",
        desc: "Python ki sabse popular GUI automation library.",
        code: 'pip install pyautogui\n\nimport pyautogui\npyautogui.moveTo(100, 100)\npyautogui.click()',
      },
      {
        num: 62,
        title: "Keyboard automation",
        desc: "Auto typing — koi bhi text apne aap type karwana.",
        code: 'pyautogui.typewrite("Hello World", interval=0.1)',
      },
      {
        num: 63,
        title: "Mouse automation",
        desc: "Auto click aur drag — repetitive UI tasks ke liye.",
        code: "pyautogui.click(x=200, y=300)\npyautogui.doubleClick()",
      },
    ],
  },
  {
    tag: "ADV",
    title: "Advanced automation",
    intro:
      "Multi-tasking, async, cloud aur DevOps — production level automation ka world.",
    items: [
      {
        num: 64,
        title: "Multi tasking",
        desc: "Ek saath bahut saare kaam parallel chalana — speed badhana.",
      },
      {
        num: 65,
        title: "Python threading",
        desc: "Threads se parallel tasks chalana.",
        code: 'import threading\n\ndef job(): print("running")\nt = threading.Thread(target=job)\nt.start()',
      },
      {
        num: 66,
        title: "Async automation",
        desc: "asyncio se non-blocking automation — API calls bahut tezz.",
        code: 'import asyncio\n\nasync def main():\n    print("async")\nasyncio.run(main())',
      },
      {
        num: 67,
        title: "Node.js automation",
        desc: "JavaScript backend me automation — Express, Puppeteer popular.",
        code: 'node script.js',
      },
      {
        num: 68,
        title: "Git automation",
        desc: "Push/pull apne aap — daily commit script.",
        code: "#!/bin/bash\ngit add .\ngit commit -m \"auto $(date)\"\ngit push",
      },
      {
        num: 69,
        title: "CI/CD pipeline",
        desc: "Code push hote hi test, build aur deploy apne aap — GitHub Actions, Jenkins.",
      },
      {
        num: 70,
        title: "Docker automation",
        desc: "Container apne aap chalana — same environment har jagah.",
        code: "docker run -d --name myapp -p 80:80 nginx",
      },
      {
        num: 71,
        title: "Cloud automation",
        desc: "AWS, Azure, GCP — cloud par scripts schedule karke chalana.",
      },
      {
        num: 72,
        title: "AWS Lambda",
        desc: "Serverless function — server chalu rakhne ki zarurat nahi.",
      },
      {
        num: 73,
        title: "Firebase automation",
        desc: "Real-time database trigger par function chalana.",
      },
    ],
  },
  {
    tag: "TOOLS",
    title: "Linux text-processing tools",
    intro:
      "awk, sed, grep, find — Linux me text aur file automation ke 4 super powers.",
    items: [
      {
        num: 74,
        title: "awk",
        desc: "Column-based text processing — log files se specific column nikalne ke liye best.",
        code: 'awk \'{print $1}\' file.txt',
      },
      {
        num: 75,
        title: "sed",
        desc: "Text replace aur stream editing — file me find/replace.",
        code: 'sed -i "s/old/new/g" file.txt',
      },
      {
        num: 76,
        title: "grep",
        desc: "Text search — file me ya output me pattern dhundhna.",
        code: 'grep "error" log.txt\ncat log.txt | grep -i "fail"',
      },
      {
        num: 77,
        title: "find",
        desc: "File system me file dhundhna — naam, size ya date se.",
        code: 'find / -name "*.log"\nfind . -mtime -1   # last 24 hrs',
      },
    ],
  },
  {
    tag: "QUALITY",
    title: "Safety, debugging aur optimization",
    intro:
      "Automation likhna easy hai, par safe aur fast banana — yahin pe pro level start hota hai.",
    items: [
      {
        num: 78,
        title: "Automation safety",
        desc: "Errors handle karo — try/except use karo, warna ek galti pura system rok degi.",
        code: 'try:\n    risky_call()\nexcept Exception as e:\n    print("error:", e)',
      },
      {
        num: 79,
        title: "Logging system",
        desc: "Print ki jagah proper logging use karo — kab kya hua sab record me rahe.",
        code: 'import logging\nlogging.basicConfig(filename="app.log", level=logging.INFO)\nlogging.info("started")',
      },
      {
        num: 80,
        title: "Debug automation",
        desc: "Script kahan fail ho rahi hai pata karne ke liye debug mode/print statements.",
        code: 'bash -x script.sh   # bash debug mode',
      },
      {
        num: 81,
        title: "Optimization",
        desc: "Loop me unnecessary kaam mat karo, cache use karo, parallel run karo — speed badhao.",
      },
    ],
  },
];

const TYPES = [
  { name: "Script", desc: "Bash, Python, PHP me chhote scripts.", ex: "backup.sh chalana" },
  { name: "Schedule", desc: "Cron job ya scheduler se time-based.", ex: "daily 5 AM backup" },
  { name: "API", desc: "API calls programmatically.", ex: "weather data fetch" },
  { name: "GUI", desc: "Mouse + keyboard control.", ex: "auto form fill" },
];

export default function BasicAutomationPage() {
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
              <Bot size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">
                Basic <span className="text-primary">Automation</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Termux aur Linux me automation ka pura A-to-Z guide — scripts,
              cron jobs, API, web scraping, bots, GUI control, advanced DevOps.
              80+ topics, har ek ka use case aur code example — Hinglish me.
            </p>
          </motion.div>
        </div>

        {/* Types overview */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {TYPES.map((t) => (
            <div
              key={t.name}
              className="rounded-lg border border-primary/30 bg-[#0a0f0d] p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <Zap size={14} className="text-primary" />
                <span className="font-mono text-primary text-sm">{t.name}</span>
              </div>
              <p className="text-xs text-gray-300 mb-2 leading-relaxed">
                {t.desc}
              </p>
              <p className="text-[11px] text-muted-foreground font-mono">
                ex: {t.ex}
              </p>
            </div>
          ))}
        </motion.div>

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
              </div>
              <p className="text-sm text-muted-foreground mb-5 ml-1">
                {g.intro}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {g.items.map((it) => (
                  <div
                    key={it.num}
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
                      {it.example && (
                        <p className="text-xs text-muted-foreground border-l-2 border-primary/40 pl-3">
                          <span className="text-primary font-mono">ex:</span>{" "}
                          {it.example}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#0a0f0d] border border-primary/20 p-6 rounded-xl text-sm text-muted-foreground font-mono space-y-2"
          >
            <p>
              <span className="text-primary">final tip:</span> automation me
              hamesha logging aur error handling daalo. Bina logs ke debug
              karna nightmare ban jaata hai.
            </p>
            <p>
              Start small — pehle ek bash script, fir cron job, fir Python +
              API. Dheere dheere apna automation empire bana lo.
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
