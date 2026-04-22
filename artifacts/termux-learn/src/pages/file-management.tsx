import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, FolderTree } from "lucide-react";
import { Layout } from "@/components/layout";

type Cmd = { cmd: string; desc: string; example: string };
type Group = {
  tag: string;
  title: string;
  note?: string;
  items: Cmd[];
};

const GROUPS: Group[] = [
  {
    tag: "COPY",
    title: "Copy (कॉपी)",
    note: "File ya folder ko ek jagah se dusri jagah copy karne ke liye.",
    items: [
      {
        cmd: "cp",
        desc: "Simple copy — file ko dusri jagah copy karta hai.",
        example: "cp notes.txt /sdcard/Backup/",
      },
      {
        cmd: "rsync",
        desc: "Smart copy — sirf changed parts copy karta hai, sync ke liye best.",
        example: "rsync -avh src/ /sdcard/Backup/src/",
      },
      {
        cmd: "scp",
        desc: "Secure copy — SSH ke through doosre device par copy.",
        example: "scp file.txt user@192.168.1.10:/home/user/",
      },
      {
        cmd: "install",
        desc: "Copy + permission set ek hi command me.",
        example: "install -m 755 script.sh /usr/local/bin/",
      },
    ],
  },
  {
    tag: "MOVE",
    title: "Move / Rename",
    note: "File ko hatana ya naam badalna.",
    items: [
      {
        cmd: "mv",
        desc: "Move ya rename — same command dono kaam karta hai.",
        example: "mv old.txt new.txt",
      },
    ],
  },
  {
    tag: "DEL",
    title: "Delete",
    note: "Files ya empty folders hatana.",
    items: [
      {
        cmd: "rm",
        desc: "File delete karta hai (recover nahi hoti).",
        example: "rm note.txt",
      },
      {
        cmd: "rmdir",
        desc: "Sirf empty folder delete karta hai.",
        example: "rmdir old_folder",
      },
      {
        cmd: "unlink",
        desc: "Single file ka link hatata hai (rm jaisa hi).",
        example: "unlink temp.log",
      },
    ],
  },
  {
    tag: "SECURE",
    title: "Secure Delete",
    note: "Data ko aise mitana ki recover na ho.",
    items: [
      {
        cmd: "shred",
        desc: "File ko overwrite karke delete karta hai.",
        example: "shred -u -n 3 secret.txt",
      },
      {
        cmd: "wipe",
        desc: "Multiple pass me secure delete karta hai.",
        example: "wipe -rf old_folder/",
      },
    ],
  },
  {
    tag: "BULK",
    title: "Bulk Operations",
    note: "Bahut saari files par ek saath kaam karne ke liye.",
    items: [
      {
        cmd: "find",
        desc: "Conditions ke saath files dhundhta hai.",
        example: "find . -name '*.log' -size +10M",
      },
      {
        cmd: "xargs",
        desc: "Pichle command ka output agle command me input ki tarah deta hai.",
        example: "find . -name '*.tmp' | xargs rm",
      },
      {
        cmd: "rename",
        desc: "Pattern ke hisab se ek saath bahut files rename karta hai.",
        example: "rename 's/.txt$/.bak/' *.txt",
      },
    ],
  },
  {
    tag: "ARCHIVE",
    title: "Archive / Backup",
    note: "Files ko pack karke chhota karna ya backup banana.",
    items: [
      {
        cmd: "tar",
        desc: "Multiple files ko ek archive me pack/unpack.",
        example: "tar -cvf backup.tar folder/",
      },
      {
        cmd: "gzip",
        desc: "File ko compress karta hai (.gz banata hai).",
        example: "gzip file.txt",
      },
      {
        cmd: "gunzip",
        desc: ".gz file ko wapas extract karta hai.",
        example: "gunzip file.txt.gz",
      },
      {
        cmd: "zip",
        desc: ".zip archive banata hai (Windows me bhi khulta hai).",
        example: "zip out.zip a.txt b.txt",
      },
      {
        cmd: "unzip",
        desc: ".zip file ko extract karta hai.",
        example: "unzip out.zip -d extracted/",
      },
    ],
  },
  {
    tag: "REMOTE",
    title: "File Transfer (Remote)",
    note: "File ek device se doosre device par bhejna.",
    items: [
      {
        cmd: "scp",
        desc: "SSH ke through secure file transfer.",
        example: "scp file.txt user@ip:/home/user/",
      },
      {
        cmd: "sftp",
        desc: "Interactive secure FTP — server me ghus ke files manage karo.",
        example: "sftp user@192.168.1.10",
      },
      {
        cmd: "ftp",
        desc: "Purana FTP client — plain text transfer (secure nahi).",
        example: "ftp ftp.example.com",
      },
      {
        cmd: "nc",
        desc: "Netcat — kisi bhi port par data bhejne/lene ka tool.",
        example: "nc -lvp 1234 > received.bin",
      },
    ],
  },
  {
    tag: "LOWLEVEL",
    title: "Low-Level Copy",
    note: "Bit-by-bit raw copy ya disk image banane ke liye.",
    items: [
      {
        cmd: "dd",
        desc: "Disk ya partition ka exact image banata hai.",
        example: "dd if=/dev/sdb of=disk.img bs=4M",
      },
      {
        cmd: "dcfldd",
        desc: "Forensic-grade dd — hash + progress bhi deta hai.",
        example: "dcfldd if=/dev/sdb of=disk.img hash=sha256",
      },
      {
        cmd: "pv",
        desc: "Pipe me data ka progress dikhata hai.",
        example: "pv big.iso | dd of=/dev/sdb",
      },
      {
        cmd: "cpio",
        desc: "List ke through files ko archive me copy karta hai.",
        example: "find . | cpio -ov > backup.cpio",
      },
    ],
  },
  {
    tag: "STRUCT",
    title: "File Structure",
    note: "Folder banana aur structure dekhna.",
    items: [
      {
        cmd: "mkdir",
        desc: "Naya folder banata hai.",
        example: "mkdir tools",
      },
      {
        cmd: "mkdir -p",
        desc: "Nested folders ek hi command me bana deta hai.",
        example: "mkdir -p projects/web/src",
      },
      {
        cmd: "tree",
        desc: "Folder structure tree format me dikhata hai.",
        example: "tree -L 2 ~/",
      },
    ],
  },
  {
    tag: "LINK",
    title: "Links (Shortcut)",
    note: "Files ke shortcut (link) banane ke liye.",
    items: [
      {
        cmd: "ln",
        desc: "Hard link banata hai (same data ka doosra naam).",
        example: "ln file.txt copy.txt",
      },
      {
        cmd: "ln -s",
        desc: "Symbolic link (shortcut) banata hai.",
        example: "ln -s /sdcard/Download dl",
      },
    ],
  },
  {
    tag: "INFO",
    title: "File Info / Size",
    note: "File ki details aur disk usage dekhna.",
    items: [
      {
        cmd: "stat",
        desc: "File ki poori detail (size, time, permission).",
        example: "stat report.pdf",
      },
      {
        cmd: "du",
        desc: "Folder ya file ka size dikhata hai.",
        example: "du -sh /sdcard/Download",
      },
      {
        cmd: "df",
        desc: "Disk free space dikhata hai.",
        example: "df -h",
      },
      {
        cmd: "ls",
        desc: "Files list karta hai.",
        example: "ls -lh",
      },
      {
        cmd: "file",
        desc: "File ka actual type batata hai.",
        example: "file image.png",
      },
    ],
  },
  {
    tag: "PERM",
    title: "Permissions / Ownership",
    note: "Permission aur owner change karna.",
    items: [
      {
        cmd: "chmod",
        desc: "File ki permission badalta hai.",
        example: "chmod 600 secret.txt",
      },
      {
        cmd: "chown",
        desc: "File ka owner change karta hai.",
        example: "chown bob notes.txt",
      },
      {
        cmd: "chgrp",
        desc: "File ka group change karta hai.",
        example: "chgrp dev project/",
      },
    ],
  },
  {
    tag: "TRASH",
    title: "Safe Delete / Trash",
    note: "Recycle bin jaisa system — galti se delete ho to wapas la sako.",
    items: [
      {
        cmd: "trash-put",
        desc: "File ko trash me bhejta hai (rm ki jagah).",
        example: "trash-put old.txt",
      },
      {
        cmd: "trash-list",
        desc: "Trash me kya kya hai dikhata hai.",
        example: "trash-list",
      },
      {
        cmd: "trash-restore",
        desc: "Trash se file wapas laata hai.",
        example: "trash-restore",
      },
      {
        cmd: "gio trash",
        desc: "GNOME tool — file ko trash me bhejne ke liye.",
        example: "gio trash file.txt",
      },
    ],
  },
  {
    tag: "MON",
    title: "Monitoring / Usage",
    note: "Kaunsa file kaun use kar raha hai dekhne ke liye.",
    items: [
      {
        cmd: "lsof",
        desc: "Open files aur unhe use karne wale process dikhata hai.",
        example: "lsof | grep .log",
      },
      {
        cmd: "fuser",
        desc: "Kaunsa process file/port use kar raha hai batata hai.",
        example: "fuser -v /var/log/syslog",
      },
      {
        cmd: "watch",
        desc: "Command ko bar-bar chala ke live dikhata hai.",
        example: "watch -n 2 ls -lh",
      },
      {
        cmd: "inotifywait",
        desc: "File ya folder me real-time changes detect karta hai.",
        example: "inotifywait -m ./uploads",
      },
    ],
  },
  {
    tag: "DIFF",
    title: "Comparison",
    note: "Do files ka content compare karna.",
    items: [
      {
        cmd: "diff",
        desc: "Do text files ka difference dikhata hai.",
        example: "diff old.txt new.txt",
      },
      {
        cmd: "cmp",
        desc: "Byte-by-byte compare karta hai (binary ke liye).",
        example: "cmp a.bin b.bin",
      },
    ],
  },
  {
    tag: "UTIL",
    title: "Special Utilities",
    note: "Path se file naam ya folder naam nikalne ke liye.",
    items: [
      {
        cmd: "basename",
        desc: "Path se sirf file naam nikalta hai.",
        example: "basename /sdcard/Download/song.mp3",
      },
      {
        cmd: "dirname",
        desc: "Path se sirf folder ka path nikalta hai.",
        example: "dirname /sdcard/Download/song.mp3",
      },
    ],
  },
  {
    tag: "TERMUX",
    title: "Termux Specific",
    note: "Sirf Termux app me kaam karne wale commands.",
    items: [
      {
        cmd: "termux-setup-storage",
        desc: "Phone ke internal storage (/sdcard) ka access deta hai.",
        example: "termux-setup-storage",
      },
      {
        cmd: "termux-open",
        desc: "File ko phone ke default app me kholta hai.",
        example: "termux-open photo.jpg",
      },
      {
        cmd: "termux-share",
        desc: "File ko Android share menu se share karta hai.",
        example: "termux-share -a send notes.txt",
      },
    ],
  },
];

export default function FileManagementPage() {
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
              <FolderTree size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">
                File <span className="text-primary">Management</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Complete file management commands — copy, move, delete, secure
              delete, archive, remote transfer, low-level copy, links,
              permissions, monitoring se lekar Termux specific tools tak. Har
              command ka kaam Hinglish me samjhaaya hai aur ek live example
              bhi diya hai.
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
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono px-2 py-1 rounded border border-primary/40 text-primary bg-primary/5">
                  {g.tag}
                </span>
                <h2 className="text-2xl font-bold font-mono text-white">
                  {g.title}
                </h2>
              </div>
              {g.note && (
                <p className="text-sm text-muted-foreground mb-5 ml-1">
                  {g.note}
                </p>
              )}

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
            <span className="text-primary">tip:</span> rm -rf jaisi commands
            extremely khatarnak hoti hain — pehle test folder me try karo, fir
            asli data par chalao.
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
