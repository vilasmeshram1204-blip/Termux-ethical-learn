import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, TerminalSquare } from "lucide-react";
import { Layout } from "@/components/layout";

type Cmd = { cmd: string; desc: string };
type Group = {
  emoji: string;
  title: string;
  range: string;
  items: Cmd[];
  note?: string;
};

const GROUPS: Group[] = [
  {
    emoji: "NAV",
    title: "Basic Navigation",
    range: "1–10",
    items: [
      { cmd: "pwd", desc: "Current location dikhata hai" },
      { cmd: "ls", desc: "Files list" },
      { cmd: "ls -l", desc: "Details ke saath list" },
      { cmd: "ls -a", desc: "Hidden files bhi dikhata hai" },
      { cmd: "cd", desc: "Folder change" },
      { cmd: "cd ..", desc: "Peeche jaana" },
      { cmd: "cd ~", desc: "Home directory" },
      { cmd: "clear", desc: "Screen saaf" },
      { cmd: "exit", desc: "Terminal band" },
      { cmd: "history", desc: "Purane commands" },
    ],
  },
  {
    emoji: "FILE",
    title: "File / Folder",
    range: "11–20",
    items: [
      { cmd: "mkdir", desc: "Folder banana" },
      { cmd: "mkdir -p", desc: "Nested folder banana" },
      { cmd: "rmdir", desc: "Empty folder delete" },
      { cmd: "rm", desc: "File delete" },
      { cmd: "rm -rf", desc: "Force delete (danger)" },
      { cmd: "cp", desc: "Copy" },
      { cmd: "cp -r", desc: "Folder copy" },
      { cmd: "mv", desc: "Move / rename" },
      { cmd: "touch", desc: "Empty file banana" },
      { cmd: "stat", desc: "File info" },
    ],
  },
  {
    emoji: "VIEW",
    title: "File View",
    range: "21–30",
    items: [
      { cmd: "cat", desc: "File content" },
      { cmd: "tac", desc: "Ulta content" },
      { cmd: "less", desc: "Scroll karke dekhna" },
      { cmd: "more", desc: "Page-wise dekhna" },
      { cmd: "head", desc: "Top lines" },
      { cmd: "tail", desc: "Last lines" },
      { cmd: "tail -f", desc: "Live log dekhna" },
      { cmd: "nl", desc: "Line number ke saath" },
      { cmd: "wc", desc: "Word / line count" },
      { cmd: "file", desc: "File type" },
    ],
  },
  {
    emoji: "FIND",
    title: "Search",
    range: "31–40",
    items: [
      { cmd: "find", desc: "File search" },
      { cmd: "locate", desc: "Fast search" },
      { cmd: "grep", desc: "Text search" },
      { cmd: "grep -i", desc: "Ignore case" },
      { cmd: "grep -r", desc: "Folder mein search" },
      { cmd: "awk", desc: "Text processing" },
      { cmd: "sed", desc: "Text replace" },
      { cmd: "sort", desc: "Sort data" },
      { cmd: "uniq", desc: "Duplicate hatana" },
      { cmd: "cut", desc: "Column nikalna" },
    ],
  },
  {
    emoji: "SYS",
    title: "System Info",
    range: "41–50",
    items: [
      { cmd: "uname", desc: "System name" },
      { cmd: "uname -a", desc: "Full info" },
      { cmd: "whoami", desc: "User" },
      { cmd: "id", desc: "User id" },
      { cmd: "hostname", desc: "Device name" },
      { cmd: "uptime", desc: "System time" },
      { cmd: "date", desc: "Date / time" },
      { cmd: "cal", desc: "Calendar" },
      { cmd: "arch", desc: "Architecture" },
      { cmd: "free", desc: "RAM info" },
    ],
  },
  {
    emoji: "PROC",
    title: "Process",
    range: "51–60",
    items: [
      { cmd: "ps", desc: "Processes" },
      { cmd: "ps aux", desc: "All processes" },
      { cmd: "top", desc: "Live processes" },
      { cmd: "htop", desc: "Advanced top" },
      { cmd: "kill", desc: "Process band" },
      { cmd: "killall", desc: "Naam se band" },
      { cmd: "nice", desc: "Priority set" },
      { cmd: "renice", desc: "Priority badalna" },
      { cmd: "bg", desc: "Background" },
      { cmd: "fg", desc: "Foreground" },
    ],
  },
  {
    emoji: "PKG",
    title: "Packages (Kali Linux / Termux)",
    range: "61–70",
    items: [
      { cmd: "apt update", desc: "List update" },
      { cmd: "apt upgrade", desc: "Update system" },
      { cmd: "apt install", desc: "Install" },
      { cmd: "apt remove", desc: "Uninstall" },
      { cmd: "apt purge", desc: "Full remove" },
      { cmd: "apt autoremove", desc: "Unused hatana" },
      { cmd: "apt search", desc: "Search package" },
      { cmd: "apt show", desc: "Package info" },
      { cmd: "dpkg -i", desc: "Install .deb" },
      { cmd: "dpkg -l", desc: "Installed list" },
    ],
  },
  {
    emoji: "NET",
    title: "Network",
    range: "71–80",
    items: [
      { cmd: "ping", desc: "Internet check" },
      { cmd: "ifconfig", desc: "IP info" },
      { cmd: "ip a", desc: "Network info" },
      { cmd: "netstat", desc: "Connections" },
      { cmd: "ss", desc: "Fast netstat" },
      { cmd: "traceroute", desc: "Route trace" },
      { cmd: "curl", desc: "API request" },
      { cmd: "wget", desc: "Download" },
      { cmd: "ssh", desc: "Remote login" },
      { cmd: "scp", desc: "File transfer" },
    ],
  },
  {
    emoji: "PERM",
    title: "Permission",
    range: "81–90",
    items: [
      { cmd: "chmod", desc: "Permission change" },
      { cmd: "chmod +x", desc: "Executable" },
      { cmd: "chmod 777", desc: "Full access" },
      { cmd: "chown", desc: "Owner change" },
      { cmd: "chgrp", desc: "Group change" },
      { cmd: "umask", desc: "Default permission" },
      { cmd: "getfacl", desc: "ACL view" },
      { cmd: "setfacl", desc: "ACL set" },
      { cmd: "ls -l", desc: "Permission dekhna" },
      { cmd: "stat", desc: "Detail" },
    ],
  },
  {
    emoji: "ZIP",
    title: "Compression",
    range: "91–100",
    items: [
      { cmd: "tar", desc: "Archive" },
      { cmd: "tar -xvf", desc: "Extract" },
      { cmd: "tar -cvf", desc: "Create" },
      { cmd: "gzip", desc: "Compress" },
      { cmd: "gunzip", desc: "Extract" },
      { cmd: "zip", desc: "Zip file" },
      { cmd: "unzip", desc: "Unzip" },
      { cmd: "rar", desc: "Rar compress" },
      { cmd: "unrar", desc: "Extract" },
      { cmd: "7z", desc: "7zip" },
    ],
  },
  {
    emoji: "DISK",
    title: "Disk",
    range: "101–110",
    items: [
      { cmd: "df", desc: "Disk space" },
      { cmd: "du", desc: "Folder size" },
      { cmd: "mount", desc: "Mount disk" },
      { cmd: "umount", desc: "Unmount" },
      { cmd: "lsblk", desc: "Disk list" },
      { cmd: "fdisk", desc: "Partition" },
      { cmd: "mkfs", desc: "Format" },
      { cmd: "blkid", desc: "Disk id" },
      { cmd: "df -h", desc: "Readable space" },
      { cmd: "du -sh", desc: "Folder size" },
    ],
  },
  {
    emoji: "USER",
    title: "User",
    range: "111–120",
    items: [
      { cmd: "useradd", desc: "User banana" },
      { cmd: "userdel", desc: "Delete user" },
      { cmd: "usermod", desc: "Modify" },
      { cmd: "passwd", desc: "Password set" },
      { cmd: "su", desc: "Switch user" },
      { cmd: "sudo", desc: "Admin access" },
      { cmd: "who", desc: "Logged users" },
      { cmd: "w", desc: "Activity" },
      { cmd: "groups", desc: "Group info" },
      { cmd: "id", desc: "User detail" },
    ],
  },
  {
    emoji: "ADV",
    title: "Advanced + Pipes",
    range: "121–150",
    note: "131–150 → redirection (>, >>, |, etc.)",
    items: [
      { cmd: "alias", desc: "Shortcut" },
      { cmd: "unalias", desc: "Remove shortcut" },
      { cmd: "echo", desc: "Print text" },
      { cmd: "env", desc: "Environment" },
      { cmd: "export", desc: "Variable set" },
      { cmd: "source", desc: "Reload file" },
      { cmd: "watch", desc: "Repeat command" },
      { cmd: "time", desc: "Execution time" },
      { cmd: "xargs", desc: "Input pass" },
      { cmd: "yes", desc: "Repeat output" },
    ],
  },
  {
    emoji: "MIX",
    title: "Mixed Tools",
    range: "151–200",
    note: "161–170 → hacking tools (nmap, sqlmap etc.) | 171–180 → scripting (bash, loops) | 181–190 → formatting tools | 191–200 → hardware info",
    items: [
      { cmd: "sleep", desc: "Delay" },
      { cmd: "reboot", desc: "Restart" },
      { cmd: "shutdown", desc: "Shutdown" },
      { cmd: "logout", desc: "Logout" },
      { cmd: "reset", desc: "Terminal reset" },
      { cmd: "tty", desc: "Terminal name" },
      { cmd: "script", desc: "Record" },
      { cmd: "bc", desc: "Calculator" },
      { cmd: "expr", desc: "Math" },
      { cmd: "factor", desc: "Factorization" },
    ],
  },
  {
    emoji: "DEEP",
    title: "Deep + Logs",
    range: "201–230",
    items: [
      { cmd: "chmod 755", desc: "Permission" },
      { cmd: "chmod 644", desc: "Permission" },
      { cmd: "chown user:file", desc: "Owner" },
      { cmd: "chmod -R", desc: "Recursive" },
      { cmd: "umask 022", desc: "Default" },
      { cmd: "getfacl", desc: "ACL view" },
      { cmd: "setfacl", desc: "ACL set" },
      { cmd: "lsattr", desc: "Attributes" },
      { cmd: "chattr", desc: "Attribute change" },
      { cmd: "stat", desc: "Detail" },
      { cmd: "top", desc: "Process" },
      { cmd: "htop", desc: "Advanced" },
      { cmd: "iotop", desc: "Disk usage" },
      { cmd: "vmstat", desc: "Memory stats" },
      { cmd: "mpstat", desc: "CPU stats" },
      { cmd: "sar", desc: "Performance" },
      { cmd: "free", desc: "RAM" },
      { cmd: "uptime", desc: "Running time" },
      { cmd: "dstat", desc: "Resource stats" },
      { cmd: "watch", desc: "Repeat" },
      { cmd: "dmesg", desc: "Kernel logs" },
      { cmd: "journalctl", desc: "System logs" },
      { cmd: "tail -f", desc: "Live logs" },
      { cmd: "less log", desc: "Read logs" },
      { cmd: "cat log", desc: "Full logs" },
      { cmd: "grep log", desc: "Search logs" },
      { cmd: "awk log", desc: "Filter logs" },
      { cmd: "sed log", desc: "Edit logs" },
      { cmd: "sort log", desc: "Sort logs" },
      { cmd: "uniq log", desc: "Duplicate hatana" },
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
              use guide diya gaya hai.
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

              <div className="overflow-x-auto border border-border rounded-lg bg-card/40">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-background border-b border-border">
                      <th className="p-3 w-12 font-mono text-primary text-xs">
                        #
                      </th>
                      <th className="p-3 font-mono text-primary text-sm">
                        Command
                      </th>
                      <th className="p-3 font-mono text-white text-sm">
                        Use (Hinglish)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {g.items.map((it) => {
                      runningId += 1;
                      return (
                        <tr
                          key={`${g.title}-${runningId}`}
                          className="border-b border-border last:border-0 hover:bg-white/5 transition-colors"
                        >
                          <td className="p-3 font-mono text-xs text-muted-foreground align-top">
                            {String(runningId).padStart(3, "0")}
                          </td>
                          <td className="p-3 font-mono text-gray-200 align-top whitespace-nowrap">
                            <span className="text-primary">$</span> {it.cmd}
                          </td>
                          <td className="p-3 text-muted-foreground align-top">
                            {it.desc}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {g.note && (
                <p className="mt-3 text-xs font-mono text-muted-foreground/80 pl-1">
                  // {g.note}
                </p>
              )}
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
