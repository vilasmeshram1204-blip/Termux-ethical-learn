import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, TerminalSquare, AlertTriangle } from "lucide-react";
import { Layout } from "@/components/layout";

type Cmd = { cmd: string; desc: string; example: string };
type Section = {
  num: number;
  title: string;
  intro: string;
  items: Cmd[];
  warn?: string;
};

const SECTIONS: Section[] = [
  {
    num: 1,
    title: "Terminal kya hai?",
    intro:
      "Terminal ek text-based system control hai. GUI (mouse-clicks) ki jagah hum yahan seedha command type karke computer ko order dete hain. Linux, Termux aur Kali Linux — sab me yahi terminal use hota hai. Jitna terminal pe haath chalega, utna hi tum 'real' user banoge.",
    items: [],
  },
  {
    num: 2,
    title: "Basic Commands",
    intro:
      "Terminal me roz lagne wale starter commands — kahan ho, kya files hain, folder kaise badle, screen kaise saaf karein.",
    items: [
      { cmd: "pwd", desc: "Current location dikhata hai (kahan ho).", example: "pwd" },
      { cmd: "ls", desc: "Current folder ki files list karta hai.", example: "ls" },
      { cmd: "ls -l", desc: "Files ko details (size, time, permission) ke saath dikhata hai.", example: "ls -l" },
      { cmd: "ls -a", desc: "Hidden files (jo . se start hoti hain) bhi dikhata hai.", example: "ls -a" },
      { cmd: "cd folder", desc: "Diye gaye folder me ghusne ke liye.", example: "cd Download" },
      { cmd: "cd ..", desc: "Ek step peeche (parent folder) jaane ke liye.", example: "cd .." },
      { cmd: "cd ~", desc: "Seedha home directory me jaane ke liye.", example: "cd ~" },
      { cmd: "clear", desc: "Terminal screen saaf karta hai.", example: "clear" },
      { cmd: "exit", desc: "Terminal session band kar deta hai.", example: "exit" },
      { cmd: "history", desc: "Tumne pehle jo commands chalaye, sab dikhata hai.", example: "history | tail -20" },
    ],
  },
  {
    num: 3,
    title: "File / Folder Management",
    intro:
      "Files aur folders banane, hatane, copy/move karne ke commands.",
    items: [
      { cmd: "mkdir folder", desc: "Naya folder banata hai.", example: "mkdir tools" },
      { cmd: "rmdir folder", desc: "Sirf empty folder delete karta hai.", example: "rmdir tools" },
      { cmd: "touch file.txt", desc: "Khali file banata hai (ya time update karta hai).", example: "touch notes.txt" },
      { cmd: "rm file.txt", desc: "File delete karta hai (recover nahi hoti).", example: "rm notes.txt" },
      { cmd: "rm -rf folder", desc: "Folder + sab kuch zabardasti delete — bahut khatarnak.", example: "rm -rf old_folder" },
      { cmd: "cp file new", desc: "File ki copy banata hai.", example: "cp a.txt b.txt" },
      { cmd: "mv file folder", desc: "Move ya rename karta hai.", example: "mv old.txt new.txt" },
    ],
    warn: "rm -rf bina soche mat chalao — galat path par chala to data wapas nahi aata.",
  },
  {
    num: 4,
    title: "File View",
    intro:
      "File ka content padhne ke liye alag-alag tareeke — chhoti file, badi log, live updates.",
    items: [
      { cmd: "cat file.txt", desc: "Pure file ka content ek baar me dikhata hai.", example: "cat /etc/os-release" },
      { cmd: "less file.txt", desc: "Badi file ko scroll karke padhne ke liye.", example: "less big.log" },
      { cmd: "head file.txt", desc: "File ki shuru ki 10 lines dikhata hai.", example: "head -n 5 app.log" },
      { cmd: "tail file.txt", desc: "File ki aakhri 10 lines dikhata hai.", example: "tail -n 20 app.log" },
      { cmd: "tail -f log.txt", desc: "Log ko live (real-time) dekhne ke liye.", example: "tail -f /var/log/syslog" },
      { cmd: "nl file.txt", desc: "Line numbers ke saath file dikhata hai.", example: "nl script.sh" },
      { cmd: "wc file.txt", desc: "File ki lines, words, characters count karta hai.", example: "wc -l app.log" },
      { cmd: "file file.txt", desc: "Asal file type batata hai (text, binary, image).", example: "file image.png" },
    ],
  },
  {
    num: 5,
    title: "Search & Filter",
    intro:
      "Files dhundhna aur unke andar text dhundhna — analyst aur hacker dono ki rotina.",
    items: [
      { cmd: "find . -name file.txt", desc: "Current folder ke andar file dhundhta hai.", example: "find / -name '*.conf'" },
      { cmd: "locate file.txt", desc: "Pre-built database se fast search.", example: "locate bashrc" },
      { cmd: "grep \"text\" file.txt", desc: "File me diya gaya text dhundhta hai.", example: "grep 'error' app.log" },
      { cmd: "grep -r \"text\" .", desc: "Folder ke saari files me text search.", example: "grep -r 'TODO' ./src" },
      { cmd: "sort file.txt", desc: "Lines ko alphabetical order me sort karta hai.", example: "sort names.txt" },
      { cmd: "uniq file.txt", desc: "Lagatar duplicate lines hata deta hai.", example: "sort f.txt | uniq" },
      { cmd: "cut -d \":\" -f1 file.txt", desc: "Column nikalta hai (yahan : delimiter aur 1st field).", example: "cut -d ':' -f1 /etc/passwd" },
    ],
  },
  {
    num: 6,
    title: "Advanced Text Tools",
    intro:
      "Text ko process aur edit karne ke do power tools — data analysis aur scripting me bahut kaam ke.",
    items: [
      { cmd: "awk '{print $1}' file.txt", desc: "Har line ka pehla word print karta hai (column extractor).", example: "awk '{print $1}' /etc/passwd" },
      { cmd: "sed 's/old/new/g' file.txt", desc: "File me 'old' ki jagah 'new' likh deta hai.", example: "sed -i 's/error/ERR/g' app.log" },
    ],
  },
  {
    num: 7,
    title: "Permissions",
    intro:
      "Linux me har file ki permissions hoti hain — kaun read/write/execute kar sakta hai. chmod aur chown se ye control hoti hain.",
    items: [
      { cmd: "ls -l", desc: "File ki permissions aur owner dikhata hai.", example: "ls -l script.sh" },
      { cmd: "chmod 777 file", desc: "Sab ko full access — production me avoid karo.", example: "chmod 777 file.txt" },
      { cmd: "chmod +x file.sh", desc: "Script ko executable banata hai.", example: "chmod +x script.sh" },
      { cmd: "chown user:user file", desc: "File ka owner aur group change karta hai.", example: "chown bob:bob app.py" },
    ],
  },
  {
    num: 8,
    title: "Process Control",
    intro:
      "Chal rahe processes (programs) ko dekhna aur band karna.",
    items: [
      { cmd: "ps aux", desc: "Pura system ke chal rahe processes list karta hai.", example: "ps aux | grep python" },
      { cmd: "top", desc: "Live processes monitor — CPU/RAM use dikhata hai.", example: "top" },
      { cmd: "htop", desc: "Top ka colorful version, navigate karna easy.", example: "htop" },
      { cmd: "kill PID", desc: "Process ko softly band karta hai.", example: "kill 1234" },
      { cmd: "kill -9 PID", desc: "Zabardasti (force) process band karta hai.", example: "kill -9 1234" },
    ],
  },
  {
    num: 9,
    title: "Networking",
    intro:
      "Network info dekhne, ping karne aur internet se data fetch karne ke commands.",
    items: [
      { cmd: "ifconfig", desc: "Network interfaces aur IP addresses dikhata hai.", example: "ifconfig" },
      { cmd: "ping google.com", desc: "Server tak network reach check karta hai.", example: "ping -c 4 google.com" },
      { cmd: "netstat -tuln", desc: "Open ports aur listening services dikhata hai.", example: "netstat -tuln" },
      { cmd: "ss -tuln", desc: "Netstat ka faster modern version.", example: "ss -tuln" },
      { cmd: "curl site.com", desc: "URL ka content terminal me laata hai (API ke liye best).", example: "curl https://api.github.com" },
      { cmd: "wget link", desc: "File download karta hai.", example: "wget https://site.com/file.zip" },
    ],
  },
  {
    num: 10,
    title: "Package Management",
    intro:
      "Software install/update/remove karne ke liye Termux aur Kali (Debian-based) me apt use hota hai.",
    items: [
      { cmd: "apt update", desc: "Package list refresh karta hai.", example: "apt update" },
      { cmd: "apt upgrade", desc: "Installed packages update karta hai.", example: "apt upgrade -y" },
      { cmd: "apt install git", desc: "Naya package install karta hai.", example: "apt install git -y" },
      { cmd: "apt remove git", desc: "Package uninstall karta hai.", example: "apt remove git" },
      { cmd: "apt list --installed", desc: "Pehle se installed packages dikhata hai.", example: "apt list --installed" },
    ],
  },
  {
    num: 11,
    title: "Compression",
    intro:
      "Files ko zip/tar me pack/unpack karne ke commands — backup aur transfer ke liye.",
    items: [
      { cmd: "zip -r file.zip folder/", desc: "Folder ko .zip me pack karta hai.", example: "zip -r project.zip src/" },
      { cmd: "unzip file.zip", desc: ".zip file ko extract karta hai.", example: "unzip project.zip" },
      { cmd: "tar -cvf file.tar folder/", desc: "Folder ka .tar archive banata hai.", example: "tar -cvf data.tar folder/" },
      { cmd: "tar -xvf file.tar", desc: ".tar file extract karta hai.", example: "tar -xvf data.tar" },
      { cmd: "tar -czvf file.tar.gz folder/", desc: "tar + gzip — chhota compressed archive banata hai.", example: "tar -czvf backup.tar.gz folder/" },
    ],
  },
  {
    num: 12,
    title: "Remote Access",
    intro:
      "Doosre computer/server me ghus ke kaam karne ke liye SSH use hota hai.",
    items: [
      { cmd: "ssh user@ip", desc: "Remote server me secure login.", example: "ssh root@192.168.1.10" },
      { cmd: "ssh-keygen", desc: "SSH key pair (private + public) banata hai.", example: "ssh-keygen -t ed25519" },
    ],
  },
  {
    num: 13,
    title: "Pipes & Redirection",
    intro:
      "Output ko file me bhejna ya ek command ka output doosre command ko dena — yahi se terminal ki real power start hoti hai.",
    items: [
      { cmd: "ls > file.txt", desc: "Output file me likhta hai (overwrite).", example: "ls > files.txt" },
      { cmd: "ls >> file.txt", desc: "Output file me add karta hai (append).", example: "date >> log.txt" },
      { cmd: "cat file | grep admin", desc: "Pipe — output agle command me bhejta hai.", example: "cat /etc/passwd | grep root" },
      { cmd: "command > out.txt 2> err.txt", desc: "Normal output aur error alag-alag files me.", example: "ls /xyz > out.txt 2> err.txt" },
    ],
  },
  {
    num: 14,
    title: "Scripting (Automation)",
    intro:
      "Multiple commands ko ek script file me likh ke ek hi click me run karna.",
    items: [
      { cmd: "nano script.sh", desc: "Editor me script file banana/edit karna.", example: "nano hello.sh" },
      { cmd: "echo \"Hello\"", desc: "Screen par text print karta hai.", example: "echo 'Hello Hacker'" },
      { cmd: "date", desc: "Current date aur time print karta hai.", example: "date" },
      { cmd: "bash script.sh", desc: "Likhi hui script ko run karta hai.", example: "bash hello.sh" },
    ],
  },
  {
    num: 15,
    title: "Loops & Conditions",
    intro:
      "Bash me bhi loops aur if-else hote hain — automation ka dimaag yahi hai.",
    items: [
      { cmd: "for loop", desc: "Diye gaye items par bar-bar kaam karta hai.", example: "for i in {1..5}; do echo $i; done" },
      { cmd: "if condition", desc: "Condition true ho to hi command chalata hai.", example: "if [ -f file.txt ]; then echo yes; fi" },
    ],
  },
  {
    num: 16,
    title: "Cron Jobs",
    intro:
      "Auto-scheduled tasks — daily backup, hourly script, etc. cron handle karta hai.",
    items: [
      { cmd: "crontab -e", desc: "Apne scheduled tasks edit karne ke liye.", example: "crontab -e" },
      { cmd: "crontab -l", desc: "Currently scheduled cron jobs list karta hai.", example: "crontab -l" },
    ],
  },
  {
    num: 17,
    title: "Environment",
    intro:
      "Environment variables system-wide settings hoti hain — PATH, HOME, etc.",
    items: [
      { cmd: "echo $HOME", desc: "Home directory ka path dikhata hai.", example: "echo $HOME" },
      { cmd: "echo $PATH", desc: "System kahan-kahan se commands dhundhta hai.", example: "echo $PATH" },
      { cmd: "export PATH=$PATH:/tools", desc: "PATH me naya folder add karta hai.", example: "export PATH=$PATH:/data/data/com.termux/files/home/bin" },
    ],
  },
  {
    num: 18,
    title: "Advanced Tricks",
    intro:
      "Productivity badhane ke chhote-chhote jugaad — alias, watch, background jobs.",
    items: [
      { cmd: "alias", desc: "Lambi command ka chhota shortcut banata hai.", example: "alias update='apt update && apt upgrade'" },
      { cmd: "watch -n 1 date", desc: "Command ko har 1 second par bar-bar chalata hai.", example: "watch -n 1 free -m" },
      { cmd: "jobs", desc: "Background me chal rahe jobs dikhata hai.", example: "jobs" },
      { cmd: "fg", desc: "Background job ko foreground me laata hai.", example: "fg %1" },
      { cmd: "command &", desc: "Command ko background me run karta hai.", example: "ping google.com &" },
    ],
  },
  {
    num: 19,
    title: "Powerful Combos",
    intro:
      "Pipe + filter + action — yehi real terminal mastery hai. Ek line me bahut bada kaam.",
    items: [
      {
        cmd: "ps aux | grep python | awk '{print $2}' | xargs kill -9",
        desc: "Saare python processes dhundh ke unhe ek saath kill kar deta hai.",
        example: "ps aux | grep python | awk '{print $2}' | xargs kill -9",
      },
      {
        cmd: "cat log.txt | grep error | sort | uniq > result.txt",
        desc: "Log me saari unique error lines nikal ke result.txt me save kar deta hai.",
        example: "cat /var/log/syslog | grep error | sort | uniq > result.txt",
      },
    ],
  },
  {
    num: 20,
    title: "System Info",
    intro:
      "System ki health, disk usage aur kernel logs dekhne ke commands.",
    items: [
      { cmd: "uname -a", desc: "Kernel aur system ki full info.", example: "uname -a" },
      { cmd: "df -h", desc: "Disk free space readable format me.", example: "df -h" },
      { cmd: "du -sh *", desc: "Current folder ke har item ka size.", example: "du -sh *" },
      { cmd: "dmesg", desc: "Kernel messages aur boot logs.", example: "dmesg | tail" },
      { cmd: "journalctl", desc: "System ke saare service logs.", example: "journalctl -xe" },
    ],
  },
  {
    num: 21,
    title: "Security",
    intro:
      "File ko encrypt/decrypt karke safe rakhne ke liye.",
    items: [
      { cmd: "gpg -c file.txt", desc: "File ko password se encrypt karta hai.", example: "gpg -c secret.txt" },
      { cmd: "openssl enc -aes-256-cbc", desc: "AES-256 se file encrypt karta hai.", example: "openssl enc -aes-256-cbc -in file.txt -out file.enc" },
    ],
  },
  {
    num: 22,
    title: "Server Control",
    intro:
      "Web server jaise Apache install karke chalu/band/auto-start karna.",
    items: [
      { cmd: "apt install apache2", desc: "Apache web server install karta hai.", example: "sudo apt install apache2 -y" },
      { cmd: "systemctl start apache2", desc: "Apache service ko start karta hai.", example: "sudo systemctl start apache2" },
      { cmd: "systemctl enable apache2", desc: "Boot ke saath auto-start enable karta hai.", example: "sudo systemctl enable apache2" },
    ],
  },
  {
    num: 23,
    title: "Advanced Tools",
    intro:
      "Pro level pe ye tools daily use hote hain — dev, container, security ke alag-alag domain ke liye.",
    items: [
      { cmd: "git", desc: "Version control — code track karne ka standard tool.", example: "git clone https://github.com/user/repo.git" },
      { cmd: "docker", desc: "Apps ko containers me chalata hai (isolated env).", example: "docker run -it ubuntu bash" },
      { cmd: "nmap", desc: "Network/port scanner — pentesting ka starter tool.", example: "nmap -sV 192.168.1.1" },
      { cmd: "metasploit", desc: "Exploit framework — ethical pentesting ke liye.", example: "msfconsole -q" },
    ],
  },
  {
    num: 24,
    title: "Dangerous Commands",
    intro:
      "Ye commands sirf jaankari ke liye hain — bhulke bhi apne system par mat chalao. System destroy ho jayega.",
    items: [
      { cmd: "rm -rf /", desc: "Pura root filesystem delete karne ki koshish — system khatam.", example: "# kabhi mat chalao" },
      { cmd: ":(){ :|:& };:", desc: "Fork bomb — system me infinite processes bana ke hang kar deta hai.", example: "# sirf reference, run mat karo" },
    ],
    warn: "Ye section sirf awareness ke liye hai. Inhe apne ya kisi aur ke system par chalana illegal aur galat hai.",
  },
  {
    num: 25,
    title: "Real Workflow",
    intro:
      "Ek typical project setup terminal me kaisa dikhta hai — ek line me sab.",
    items: [
      { cmd: "apt update && apt upgrade -y", desc: "System ko latest karta hai.", example: "apt update && apt upgrade -y" },
      { cmd: "apt install git python -y", desc: "Git aur Python install.", example: "apt install git python -y" },
      { cmd: "git clone repo", desc: "GitHub se project laata hai.", example: "git clone https://github.com/user/repo.git" },
      { cmd: "cd repo", desc: "Project folder me ghusta hai.", example: "cd repo" },
      { cmd: "pip install -r requirements.txt", desc: "Project ki dependencies install karta hai.", example: "pip install -r requirements.txt" },
      { cmd: "python main.py", desc: "Project ko run karta hai.", example: "python main.py" },
    ],
  },
];

const LEVELS = [
  { tag: "BEGINNER", line: "Basic commands seekho — pwd, ls, cd, mkdir, rm." },
  { tag: "INTERMEDIATE", line: "Commands ko combine karna seekho — pipes, redirection." },
  { tag: "ADVANCED", line: "Bash scripting, loops, conditions, functions." },
  { tag: "PRO", line: "Cron jobs, automation, system services manage karna." },
  { tag: "MASTER", line: "Pura system control — server, network, security." },
];

export default function TerminalUsePage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <Link href="/termux-tools">
          <a className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 font-mono">
            <ArrowLeft size={14} /> back to Termux tools
          </a>
        </Link>

        {/* Header */}
        <div className="mb-12 border-b border-border pb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 text-primary mb-4">
              <TerminalSquare size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">
                Terminal <span className="text-primary">Use Karna</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Beginner se Master tak — terminal ke saare important sections ek
              hi page par. Har section me chhota intro, commands ki Hinglish
              detail aur live example diya hai. Niche se shuru karo, upar tak
              sab samajh me aa jayega.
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
                <div className="mb-5 flex items-start gap-2 p-3 rounded border border-red-500/40 bg-red-500/5 text-red-300 text-sm">
                  <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                  <span>{s.warn}</span>
                </div>
              )}

              {s.items.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {s.items.map((it, idx) => (
                    <div
                      key={`${s.num}-${idx}`}
                      className="rounded-lg border border-border bg-card/40 hover:border-primary/50 transition-colors overflow-hidden"
                    >
                      <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-border bg-background/40">
                        <span className="font-mono text-primary text-sm truncate">
                          {it.cmd}
                        </span>
                      </div>
                      <div className="p-4 space-y-3">
                        <p className="text-sm text-gray-300 leading-relaxed">
                          {it.desc}
                        </p>
                        <pre className="bg-[#05080a] border border-border rounded p-2.5 text-xs font-mono text-gray-200 overflow-x-auto">
                          <span className="text-primary">$ </span>
                          {it.example}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.section>
          ))}

          {/* Final summary */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-primary/30 rounded-xl p-6 bg-[#0a0f0d]"
          >
            <h3 className="text-xl font-bold font-mono text-white mb-4">
              Final Summary — Levels of Mastery
            </h3>
            <ul className="space-y-2">
              {LEVELS.map((l) => (
                <li
                  key={l.tag}
                  className="flex items-start gap-3 text-sm text-gray-300"
                >
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-primary/40 text-primary bg-primary/5 shrink-0 mt-0.5">
                    {l.tag}
                  </span>
                  <span>{l.line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-5 border-t border-border text-sm text-muted-foreground font-mono space-y-1">
              <p>
                <span className="text-primary">truth:</span> Terminal = Power.
              </p>
              <p>
                Jitna use karoge utna strong banoge. Real seekhna = practice +
                projects.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
