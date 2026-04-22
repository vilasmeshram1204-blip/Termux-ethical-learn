import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, TerminalSquare } from "lucide-react";
import { Layout } from "@/components/layout";

type Cmd = { cmd: string; desc: string; example: string };
type Group = {
  emoji: string;
  title: string;
  range: string;
  items: Cmd[];
};

const GROUPS: Group[] = [
  {
    emoji: "NAV",
    title: "Basic Navigation",
    range: "1–10",
    items: [
      { cmd: "pwd", desc: "Current location dikhata hai", example: "pwd" },
      { cmd: "ls", desc: "Files list", example: "ls" },
      { cmd: "ls -l", desc: "Details ke saath list", example: "ls -l /sdcard" },
      { cmd: "ls -a", desc: "Hidden files bhi dikhata hai", example: "ls -a ~" },
      { cmd: "cd", desc: "Folder change", example: "cd /sdcard/Download" },
      { cmd: "cd ..", desc: "Peeche jaana", example: "cd .." },
      { cmd: "cd ~", desc: "Home directory", example: "cd ~" },
      { cmd: "clear", desc: "Screen saaf", example: "clear" },
      { cmd: "exit", desc: "Terminal band", example: "exit" },
      { cmd: "history", desc: "Purane commands", example: "history | tail -20" },
    ],
  },
  {
    emoji: "FILE",
    title: "File / Folder",
    range: "11–20",
    items: [
      { cmd: "mkdir", desc: "Folder banana", example: "mkdir tools" },
      { cmd: "mkdir -p", desc: "Nested folder banana", example: "mkdir -p a/b/c" },
      { cmd: "rmdir", desc: "Empty folder delete", example: "rmdir tools" },
      { cmd: "rm", desc: "File delete", example: "rm note.txt" },
      { cmd: "rm -rf", desc: "Force delete (danger)", example: "rm -rf old_folder" },
      { cmd: "cp", desc: "Copy", example: "cp a.txt b.txt" },
      { cmd: "cp -r", desc: "Folder copy", example: "cp -r src/ backup/" },
      { cmd: "mv", desc: "Move / rename", example: "mv old.txt new.txt" },
      { cmd: "touch", desc: "Empty file banana", example: "touch index.html" },
      { cmd: "stat", desc: "File info", example: "stat index.html" },
    ],
  },
  {
    emoji: "VIEW",
    title: "File View",
    range: "21–30",
    items: [
      { cmd: "cat", desc: "File content", example: "cat /etc/os-release" },
      { cmd: "tac", desc: "Ulta content", example: "tac log.txt" },
      { cmd: "less", desc: "Scroll karke dekhna", example: "less big.log" },
      { cmd: "more", desc: "Page-wise dekhna", example: "more big.log" },
      { cmd: "head", desc: "Top lines", example: "head -n 5 file.txt" },
      { cmd: "tail", desc: "Last lines", example: "tail -n 10 file.txt" },
      { cmd: "tail -f", desc: "Live log dekhna", example: "tail -f /var/log/syslog" },
      { cmd: "nl", desc: "Line number ke saath", example: "nl script.sh" },
      { cmd: "wc", desc: "Word / line count", example: "wc -l file.txt" },
      { cmd: "file", desc: "File type", example: "file image.png" },
    ],
  },
  {
    emoji: "FIND",
    title: "Search",
    range: "31–40",
    items: [
      { cmd: "find", desc: "File search", example: "find / -name '*.conf'" },
      { cmd: "locate", desc: "Fast search", example: "locate bashrc" },
      { cmd: "grep", desc: "Text search", example: "grep 'error' app.log" },
      { cmd: "grep -i", desc: "Ignore case", example: "grep -i 'error' app.log" },
      { cmd: "grep -r", desc: "Folder mein search", example: "grep -r 'TODO' ./src" },
      { cmd: "awk", desc: "Text processing", example: "awk '{print $1}' file.txt" },
      { cmd: "sed", desc: "Text replace", example: "sed -i 's/old/new/g' file.txt" },
      { cmd: "sort", desc: "Sort data", example: "sort names.txt" },
      { cmd: "uniq", desc: "Duplicate hatana", example: "sort f.txt | uniq" },
      { cmd: "cut", desc: "Column nikalna", example: "cut -d',' -f1 data.csv" },
    ],
  },
  {
    emoji: "SYS",
    title: "System Info",
    range: "41–50",
    items: [
      { cmd: "uname", desc: "System name", example: "uname" },
      { cmd: "uname -a", desc: "Full info", example: "uname -a" },
      { cmd: "whoami", desc: "User", example: "whoami" },
      { cmd: "id", desc: "User id", example: "id" },
      { cmd: "hostname", desc: "Device name", example: "hostname" },
      { cmd: "uptime", desc: "System time", example: "uptime" },
      { cmd: "date", desc: "Date / time", example: "date" },
      { cmd: "cal", desc: "Calendar", example: "cal 2026" },
      { cmd: "arch", desc: "Architecture", example: "arch" },
      { cmd: "free", desc: "RAM info", example: "free -h" },
    ],
  },
  {
    emoji: "PROC",
    title: "Process",
    range: "51–60",
    items: [
      { cmd: "ps", desc: "Processes", example: "ps" },
      { cmd: "ps aux", desc: "All processes", example: "ps aux | grep python" },
      { cmd: "top", desc: "Live processes", example: "top" },
      { cmd: "htop", desc: "Advanced top", example: "htop" },
      { cmd: "kill", desc: "Process band", example: "kill 1234" },
      { cmd: "killall", desc: "Naam se band", example: "killall python" },
      { cmd: "nice", desc: "Priority set", example: "nice -n 10 ./script.sh" },
      { cmd: "renice", desc: "Priority badalna", example: "renice -n 5 -p 1234" },
      { cmd: "bg", desc: "Background", example: "bg %1" },
      { cmd: "fg", desc: "Foreground", example: "fg %1" },
    ],
  },
  {
    emoji: "PKG",
    title: "Packages (Kali Linux / Termux)",
    range: "61–70",
    items: [
      { cmd: "apt update", desc: "List update", example: "apt update" },
      { cmd: "apt upgrade", desc: "Update system", example: "apt upgrade -y" },
      { cmd: "apt install", desc: "Install", example: "apt install nmap -y" },
      { cmd: "apt remove", desc: "Uninstall", example: "apt remove nmap" },
      { cmd: "apt purge", desc: "Full remove", example: "apt purge nmap" },
      { cmd: "apt autoremove", desc: "Unused hatana", example: "apt autoremove" },
      { cmd: "apt search", desc: "Search package", example: "apt search hydra" },
      { cmd: "apt show", desc: "Package info", example: "apt show curl" },
      { cmd: "dpkg -i", desc: "Install .deb", example: "dpkg -i pkg.deb" },
      { cmd: "dpkg -l", desc: "Installed list", example: "dpkg -l | grep ssh" },
    ],
  },
  {
    emoji: "NET",
    title: "Network",
    range: "71–80",
    items: [
      { cmd: "ping", desc: "Internet check", example: "ping -c 4 google.com" },
      { cmd: "ifconfig", desc: "IP info", example: "ifconfig" },
      { cmd: "ip a", desc: "Network info", example: "ip a" },
      { cmd: "netstat", desc: "Connections", example: "netstat -tulnp" },
      { cmd: "ss", desc: "Fast netstat", example: "ss -tulnp" },
      { cmd: "traceroute", desc: "Route trace", example: "traceroute google.com" },
      { cmd: "curl", desc: "API request", example: "curl https://api.github.com" },
      { cmd: "wget", desc: "Download", example: "wget https://site.com/file.zip" },
      { cmd: "ssh", desc: "Remote login", example: "ssh user@192.168.1.10" },
      { cmd: "scp", desc: "File transfer", example: "scp file.txt user@ip:/home" },
    ],
  },
  {
    emoji: "PERM",
    title: "Permission",
    range: "81–90",
    items: [
      { cmd: "chmod", desc: "Permission change", example: "chmod 600 secret.txt" },
      { cmd: "chmod +x", desc: "Executable", example: "chmod +x script.sh" },
      { cmd: "chmod 777", desc: "Full access (avoid in prod)", example: "chmod 777 file" },
      { cmd: "chown", desc: "Owner change", example: "chown user file" },
      { cmd: "chgrp", desc: "Group change", example: "chgrp dev file" },
      { cmd: "umask", desc: "Default permission", example: "umask 022" },
      { cmd: "getfacl", desc: "ACL view", example: "getfacl file" },
      { cmd: "setfacl", desc: "ACL set", example: "setfacl -m u:bob:rw file" },
      { cmd: "ls -l", desc: "Permission dekhna", example: "ls -l script.sh" },
      { cmd: "stat", desc: "Detail", example: "stat script.sh" },
    ],
  },
  {
    emoji: "ZIP",
    title: "Compression",
    range: "91–100",
    items: [
      { cmd: "tar", desc: "Archive", example: "tar -tvf data.tar" },
      { cmd: "tar -xvf", desc: "Extract", example: "tar -xvf data.tar" },
      { cmd: "tar -cvf", desc: "Create", example: "tar -cvf data.tar folder/" },
      { cmd: "gzip", desc: "Compress", example: "gzip file.txt" },
      { cmd: "gunzip", desc: "Extract", example: "gunzip file.txt.gz" },
      { cmd: "zip", desc: "Zip file", example: "zip out.zip a.txt b.txt" },
      { cmd: "unzip", desc: "Unzip", example: "unzip out.zip" },
      { cmd: "rar", desc: "Rar compress", example: "rar a out.rar folder/" },
      { cmd: "unrar", desc: "Extract", example: "unrar x out.rar" },
      { cmd: "7z", desc: "7zip", example: "7z a out.7z folder/" },
    ],
  },
  {
    emoji: "DISK",
    title: "Disk",
    range: "101–110",
    items: [
      { cmd: "df", desc: "Disk space", example: "df" },
      { cmd: "du", desc: "Folder size", example: "du folder/" },
      { cmd: "mount", desc: "Mount disk", example: "mount /dev/sdb1 /mnt" },
      { cmd: "umount", desc: "Unmount", example: "umount /mnt" },
      { cmd: "lsblk", desc: "Disk list", example: "lsblk" },
      { cmd: "fdisk", desc: "Partition", example: "fdisk -l" },
      { cmd: "mkfs", desc: "Format", example: "mkfs.ext4 /dev/sdb1" },
      { cmd: "blkid", desc: "Disk id", example: "blkid" },
      { cmd: "df -h", desc: "Readable space", example: "df -h" },
      { cmd: "du -sh", desc: "Folder size (human)", example: "du -sh /var/log" },
    ],
  },
  {
    emoji: "USER",
    title: "User",
    range: "111–120",
    items: [
      { cmd: "useradd", desc: "User banana", example: "useradd bob" },
      { cmd: "userdel", desc: "Delete user", example: "userdel bob" },
      { cmd: "usermod", desc: "Modify", example: "usermod -aG sudo bob" },
      { cmd: "passwd", desc: "Password set", example: "passwd bob" },
      { cmd: "su", desc: "Switch user", example: "su - bob" },
      { cmd: "sudo", desc: "Admin access", example: "sudo apt update" },
      { cmd: "who", desc: "Logged users", example: "who" },
      { cmd: "w", desc: "Activity", example: "w" },
      { cmd: "groups", desc: "Group info", example: "groups bob" },
      { cmd: "id", desc: "User detail", example: "id bob" },
    ],
  },
  {
    emoji: "ADV",
    title: "Advanced (Aliases, Vars, Pipes)",
    range: "121–130",
    items: [
      { cmd: "alias", desc: "Shortcut banana", example: "alias ll='ls -la'" },
      { cmd: "unalias", desc: "Shortcut hatana", example: "unalias ll" },
      { cmd: "echo", desc: "Print text", example: "echo 'Hello Hacker'" },
      { cmd: "env", desc: "Environment vars", example: "env" },
      { cmd: "export", desc: "Variable set", example: "export PATH=$PATH:/new" },
      { cmd: "source", desc: "Reload file", example: "source ~/.bashrc" },
      { cmd: "watch", desc: "Repeat command", example: "watch -n 2 date" },
      { cmd: "time", desc: "Execution time", example: "time ls -R /" },
      { cmd: "xargs", desc: "Input pass", example: "find . -name '*.tmp' | xargs rm" },
      { cmd: "yes", desc: "Repeat output", example: "yes | apt install pkg" },
    ],
  },
  {
    emoji: "PIPE",
    title: "Redirection & Pipes",
    range: "131–150",
    items: [
      { cmd: ">", desc: "Output write (overwrite)", example: "echo hi > file.txt" },
      { cmd: ">>", desc: "Output append", example: "echo line >> file.txt" },
      { cmd: "<", desc: "Input redirect", example: "sort < list.txt" },
      { cmd: "|", desc: "Pipe — output to next cmd", example: "ls | grep .txt" },
      { cmd: "2>", desc: "Error redirect", example: "cmd 2> err.log" },
      { cmd: "2>&1", desc: "Error ko stdout mein", example: "cmd > out 2>&1" },
      { cmd: "&>", desc: "Sab output ek file mein", example: "cmd &> all.log" },
      { cmd: "/dev/null", desc: "Output discard", example: "cmd > /dev/null" },
      { cmd: "tee", desc: "Output split (screen + file)", example: "ls | tee out.txt" },
      { cmd: "&&", desc: "AND chain", example: "mkdir x && cd x" },
      { cmd: "||", desc: "OR chain", example: "ping -c1 ip || echo down" },
      { cmd: ";", desc: "Sequence", example: "cd /tmp; ls" },
      { cmd: "&", desc: "Background mein run", example: "sleep 100 &" },
      { cmd: "$?", desc: "Pichla exit code", example: "echo $?" },
      { cmd: "$$", desc: "Current shell ka PID", example: "echo $$" },
      { cmd: "!!", desc: "Last command repeat", example: "sudo !!" },
      { cmd: "$(cmd)", desc: "Command substitution", example: "echo $(date)" },
      { cmd: "`cmd`", desc: "Backtick substitution", example: "echo `whoami`" },
      { cmd: "read", desc: "User se input lena", example: "read name" },
      { cmd: "printf", desc: "Formatted print", example: "printf '%s\\n' hello" },
    ],
  },
  {
    emoji: "MIX",
    title: "System Utilities",
    range: "151–160",
    items: [
      { cmd: "sleep", desc: "Delay", example: "sleep 5" },
      { cmd: "reboot", desc: "Restart", example: "sudo reboot" },
      { cmd: "shutdown", desc: "Shutdown", example: "sudo shutdown -h now" },
      { cmd: "logout", desc: "Logout", example: "logout" },
      { cmd: "reset", desc: "Terminal reset", example: "reset" },
      { cmd: "tty", desc: "Terminal name", example: "tty" },
      { cmd: "script", desc: "Session record karna", example: "script session.log" },
      { cmd: "bc", desc: "Calculator", example: "echo '5*4' | bc" },
      { cmd: "expr", desc: "Math", example: "expr 5 + 3" },
      { cmd: "factor", desc: "Factorization", example: "factor 360" },
    ],
  },
  {
    emoji: "HACK",
    title: "Hacking Tools",
    range: "161–170",
    items: [
      { cmd: "nmap", desc: "Network scanner", example: "nmap -sV 192.168.1.1" },
      { cmd: "sqlmap", desc: "SQL injection test", example: "sqlmap -u 'http://x/?id=1'" },
      { cmd: "nikto", desc: "Web vulnerability scan", example: "nikto -h site.com" },
      { cmd: "hydra", desc: "Login brute force", example: "hydra -l user -P pass.txt ssh://ip" },
      { cmd: "john", desc: "Password cracking", example: "john hash.txt" },
      { cmd: "hashcat", desc: "Hash cracking GPU", example: "hashcat -m 0 hash.txt list.txt" },
      { cmd: "aircrack-ng", desc: "WiFi crack", example: "aircrack-ng cap.cap" },
      { cmd: "msfconsole", desc: "Metasploit framework", example: "msfconsole -q" },
      { cmd: "wireshark", desc: "Packet capture GUI", example: "wireshark" },
      { cmd: "tcpdump", desc: "CLI packet sniffer", example: "tcpdump -i any -nn" },
    ],
  },
  {
    emoji: "SCRIPT",
    title: "Scripting (Bash, Loops)",
    range: "171–180",
    items: [
      { cmd: "bash", desc: "Bash shell run", example: "bash script.sh" },
      { cmd: "sh", desc: "Sh shell run", example: "sh script.sh" },
      { cmd: "for", desc: "For loop", example: "for i in 1 2 3; do echo $i; done" },
      { cmd: "while", desc: "While loop", example: "while [ $x -lt 5 ]; do echo $x; done" },
      { cmd: "if", desc: "Condition", example: "if [ -f f ]; then echo yes; fi" },
      { cmd: "case", desc: "Switch case", example: "case $x in 1) echo one;; esac" },
      { cmd: "function", desc: "Function define", example: "greet(){ echo hi $1; }" },
      { cmd: "break", desc: "Loop break", example: "for i in 1 2; do break; done" },
      { cmd: "continue", desc: "Loop skip", example: "for i in 1 2; do continue; done" },
      { cmd: "return", desc: "Function se return", example: "return 0" },
    ],
  },
  {
    emoji: "FMT",
    title: "Formatting Tools",
    range: "181–190",
    items: [
      { cmd: "column", desc: "Columns mein format", example: "cat data | column -t" },
      { cmd: "fold", desc: "Lines wrap", example: "fold -w 50 file.txt" },
      { cmd: "fmt", desc: "Text format", example: "fmt file.txt" },
      { cmd: "pr", desc: "Pages mein print", example: "pr file.txt" },
      { cmd: "tr", desc: "Characters translate", example: "echo abc | tr a-z A-Z" },
      { cmd: "paste", desc: "Lines merge", example: "paste a.txt b.txt" },
      { cmd: "join", desc: "Field par join", example: "join a.txt b.txt" },
      { cmd: "comm", desc: "Sorted files compare", example: "comm a.txt b.txt" },
      { cmd: "diff", desc: "Files ka difference", example: "diff a.txt b.txt" },
      { cmd: "patch", desc: "Patch apply", example: "patch < changes.patch" },
    ],
  },
  {
    emoji: "HW",
    title: "Hardware Info",
    range: "191–200",
    items: [
      { cmd: "lscpu", desc: "CPU info", example: "lscpu" },
      { cmd: "lsusb", desc: "USB devices", example: "lsusb" },
      { cmd: "lspci", desc: "PCI devices", example: "lspci" },
      { cmd: "lshw", desc: "Saari hardware", example: "sudo lshw -short" },
      { cmd: "dmidecode", desc: "System hardware", example: "sudo dmidecode -t memory" },
      { cmd: "hdparm", desc: "Hard disk params", example: "hdparm -I /dev/sda" },
      { cmd: "sensors", desc: "Temperature", example: "sensors" },
      { cmd: "lsmod", desc: "Kernel modules", example: "lsmod" },
      { cmd: "modprobe", desc: "Module load", example: "sudo modprobe ext4" },
      { cmd: "ethtool", desc: "Ethernet info", example: "ethtool eth0" },
    ],
  },
  {
    emoji: "DEEP",
    title: "Deep + Logs",
    range: "201–230",
    items: [
      { cmd: "chmod 755", desc: "rwxr-xr-x permission", example: "chmod 755 script.sh" },
      { cmd: "chmod 644", desc: "rw-r--r-- permission", example: "chmod 644 file.txt" },
      { cmd: "chown user:file", desc: "Owner change", example: "chown bob:bob app.py" },
      { cmd: "chmod -R", desc: "Recursive permission", example: "chmod -R 755 folder" },
      { cmd: "umask 022", desc: "Default permission set", example: "umask 022" },
      { cmd: "getfacl", desc: "ACL view", example: "getfacl file.txt" },
      { cmd: "setfacl", desc: "ACL set", example: "setfacl -m u:bob:rw f" },
      { cmd: "lsattr", desc: "File attributes", example: "lsattr file.txt" },
      { cmd: "chattr", desc: "Attribute change", example: "sudo chattr +i file" },
      { cmd: "stat", desc: "File detail", example: "stat file.txt" },
      { cmd: "top", desc: "Live processes", example: "top" },
      { cmd: "htop", desc: "Advanced top", example: "htop" },
      { cmd: "iotop", desc: "Disk usage process", example: "sudo iotop" },
      { cmd: "vmstat", desc: "Memory stats", example: "vmstat 2 5" },
      { cmd: "mpstat", desc: "CPU stats", example: "mpstat -P ALL" },
      { cmd: "sar", desc: "Performance history", example: "sar -u 2 5" },
      { cmd: "free", desc: "RAM info", example: "free -m" },
      { cmd: "uptime", desc: "Running time", example: "uptime" },
      { cmd: "dstat", desc: "Resource stats live", example: "dstat 2" },
      { cmd: "watch", desc: "Repeat command", example: "watch -n 1 free -m" },
      { cmd: "dmesg", desc: "Kernel logs", example: "dmesg | tail" },
      { cmd: "journalctl", desc: "System logs", example: "journalctl -xe" },
      { cmd: "tail -f", desc: "Live log", example: "tail -f /var/log/syslog" },
      { cmd: "less log", desc: "Log padhna", example: "less /var/log/auth.log" },
      { cmd: "cat log", desc: "Pura log dikhana", example: "cat /var/log/syslog" },
      { cmd: "grep log", desc: "Log mein search", example: "grep error /var/log/syslog" },
      { cmd: "awk log", desc: "Log filter", example: "awk '/error/' syslog" },
      { cmd: "sed log", desc: "Log edit", example: "sed -n '1,50p' syslog" },
      { cmd: "sort log", desc: "Log sort", example: "sort syslog" },
      { cmd: "uniq log", desc: "Duplicate hatana", example: "sort syslog | uniq -c" },
    ],
  },
];

export default function LinuxCommandsPage() {
  let runningId = 0;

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
                Linux Commands <span className="text-primary">1–230</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Linux ki har category ke important commands ek hi jagah —
              navigation se lekar logs tak. Har command ke saath chhota Hinglish
              use guide aur ek live example diya gaya hai.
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
              transition={{ delay: 0.03 * gi }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs font-mono px-2 py-1 rounded border border-primary/40 text-primary bg-primary/5">
                  {g.emoji}
                </span>
                <h2 className="text-2xl font-bold font-mono text-white">
                  {g.title}
                </h2>
                <span className="text-sm font-mono text-muted-foreground">
                  ({g.range})
                </span>
              </div>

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
                            #{String(runningId).padStart(3, "0")}
                          </span>
                          <span className="font-mono text-primary text-sm truncate">
                            {it.cmd}
                          </span>
                        </div>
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
                  );
                })}
              </div>
            </motion.section>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#0a0f0d] border border-primary/20 p-6 rounded-xl text-sm text-muted-foreground font-mono"
          >
            <span className="text-primary">tip:</span> Practice karne ke liye
            commands ko Termux mein khud type karke try karo — copy-paste se
            seekhne ka maza adha rah jaata hai.
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
