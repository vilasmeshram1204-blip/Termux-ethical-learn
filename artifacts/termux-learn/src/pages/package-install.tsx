import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Package, Zap } from "lucide-react";
import { Layout } from "@/components/layout";

type Item = {
  num: number;
  title: string;
  what: string;
  code?: string;
  uses: string[];
  pro?: string;
  note?: string;
};

type Group = {
  tag: string;
  title: string;
  intro: string;
  items: Item[];
};

const GROUPS: Group[] = [
  {
    tag: "CORE",
    title: "Core apt commands",
    intro:
      "Roz lagne wale 10 commands — inhi se 90% kaam ho jaata hai. Pehle inhe pakka karo.",
    items: [
      {
        num: 1,
        title: "apt update — package list refresh",
        what: "Server se latest package list fetch karta hai. Naya install karne se pehle hamesha ye chalao.",
        code: "apt update",
        uses: [
          "Naya package install karne se pehle.",
          "'Unable to locate package' error fix karta hai.",
          "Daily ek baar chalana best practice.",
        ],
      },
      {
        num: 2,
        title: "apt upgrade — system upgrade",
        what: "Pehle se installed packages ko latest version par le aata hai — security patches aur bug fixes ke liye.",
        code: "apt upgrade",
        pro: "apt upgrade -y   # confirm skip",
        uses: [
          "Hacking tools ko latest version me rakhne ke liye.",
          "Python / Node.js update karne ke liye.",
        ],
      },
      {
        num: 3,
        title: "apt install — naya package install",
        what: "Sabse important command — koi bhi tool install karne ke liye.",
        code: "apt install package_name\napt install git",
        uses: [
          "git → GitHub se code clone karne ke liye.",
          "python → scripting aur tools.",
          "php → web development.",
          "Dependencies apne aap install ho jaati hain.",
        ],
      },
      {
        num: 4,
        title: "apt remove — package uninstall",
        what: "Software uninstall karta hai par config files chhod deta hai.",
        code: "apt remove package_name",
        uses: ["Storage free karne ke liye.", "Unused tools hatane ke liye."],
        note: "Config files delete nahi hoti — re-install karoge to settings wapas mil jaayegi.",
      },
      {
        num: 5,
        title: "apt purge — full clean uninstall",
        what: "Package + uske config files dono delete kar deta hai.",
        code: "apt purge package_name",
        uses: ["Buggy software hatana.", "Tool ka clean reinstall karna."],
      },
      {
        num: 6,
        title: "apt autoremove — extra cleanup",
        what: "Wo dependencies hata deta hai jo ab kisi kaam ki nahi hain.",
        code: "apt autoremove",
        uses: ["Storage clean karne ke liye.", "Old leftover files hatane ke liye."],
      },
      {
        num: 7,
        title: "apt clean — cache clean",
        what: "Pehle download kiye gaye .deb files ka cache delete karta hai.",
        code: "apt clean",
        uses: ["Storage save karne ke liye.", "Junk hatane ke liye."],
      },
      {
        num: 8,
        title: "apt search — package dhundhna",
        what: "Keyword se package dhundhne ke liye — naam yaad nahi to ye use karo.",
        code: "apt search keyword\napt search hydra",
        uses: ["Exact naam yaad nahi ho.", "Similar packages dekhne ke liye."],
      },
      {
        num: 9,
        title: "apt show — package info",
        what: "Install karne se pehle package ki version, size aur dependencies dekhne ke liye.",
        code: "apt show package_name",
        uses: ["Version aur size check karna.", "Dependency samajhna."],
      },
      {
        num: 10,
        title: "apt list --installed",
        what: "Currently installed sare packages list karta hai.",
        code: "apt list --installed | head -20",
        uses: ["Kya install hai check karna.", "System audit karna."],
      },
    ],
  },
  {
    tag: "INTER",
    title: "Intermediate apt tricks",
    intro:
      "Multiple install, fix broken packages, version lock — productivity ke liye.",
    items: [
      {
        num: 11,
        title: "Multiple packages install",
        what: "Ek hi command me bahut saare packages install karna.",
        code: "apt install git python nodejs -y",
        uses: ["Time save.", "Bulk install — naya setup ke liye perfect."],
      },
      {
        num: 12,
        title: "apt reinstall",
        what: "Broken ya corrupted package ko wapas install karta hai.",
        code: "apt install --reinstall package_name",
        uses: ["Broken package fix.", "Missing files repair."],
      },
      {
        num: 13,
        title: "apt install -f (fix)",
        what: "Broken dependencies ko thik karta hai.",
        code: "apt install -f",
        uses: ["Install errors solve karna.", "Half-installed packages clean karna."],
      },
      {
        num: 14,
        title: "apt depends",
        what: "Package kis-kis ke upar depend karta hai dikhata hai.",
        code: "apt depends package_name",
        uses: ["Dependency tree samajhna.", "Advanced troubleshooting."],
      },
      {
        num: 15,
        title: "apt download",
        what: "Package install nahi karega — sirf .deb file download karega.",
        code: "apt download package_name",
        uses: ["Offline install ke liye.", "Backup banane ke liye."],
      },
      {
        num: 16,
        title: "apt-mark hold — version lock",
        what: "Package ko upgrade hone se rok deta hai.",
        code: "apt-mark hold package_name",
        uses: ["Stable version lock karna.", "Auto-update se bachana."],
      },
      {
        num: 17,
        title: "apt-mark unhold — lock hatana",
        what: "Pehle hold kiya hua package ab update ho sakta hai.",
        code: "apt-mark unhold package_name",
        uses: ["Updates dobara allow karna."],
      },
    ],
  },
  {
    tag: "DPKG",
    title: "dpkg — low-level tool",
    intro:
      "apt internally dpkg ka use karta hai. Manual .deb install aur file-level inspection ke liye dpkg use hota hai.",
    items: [
      {
        num: 18,
        title: "dpkg -i — manual install",
        what: ".deb file ko direct install karta hai (jab repo me na ho).",
        code: "dpkg -i file.deb",
        uses: ["External package install.", "GitHub se download kiya gaya .deb file install."],
      },
      {
        num: 19,
        title: "dpkg -L — files location",
        what: "Package ki saari files kahan-kahan installed hain ye dikhata hai.",
        code: "dpkg -L package_name",
        uses: ["Files location pata karna.", "Configuration file dhundhna."],
      },
      {
        num: 20,
        title: "dpkg -S — file kis package se hai",
        what: "Diya gaya file kaunsa package install kiya tha ye batata hai.",
        code: "dpkg -S /usr/bin/python",
        uses: ["File ka package source dhundhna.", "Conflict troubleshooting."],
      },
      {
        num: 21,
        title: "dpkg --verify — integrity check",
        what: "Package ki files corrupt to nahi hui ye check karta hai.",
        code: "dpkg --verify package_name",
        uses: ["File integrity verify karna.", "Tampered files detect karna."],
      },
    ],
  },
  {
    tag: "SYS",
    title: "System utilities aur combos",
    intro:
      "Repo change karna, logs check karna, automation aur full system update — power user tricks.",
    items: [
      {
        num: 22,
        title: "which — binary location",
        what: "Command kis path se chal raha hai ye batata hai.",
        code: "which python\nwhich nmap",
        uses: ["Conflicts debug karna.", "Multiple versions identify karna."],
      },
      {
        num: 23,
        title: "Update + Upgrade combo",
        what: "Ek hi line me list refresh + sab packages update.",
        code: "apt update && apt upgrade -y",
        uses: ["Full system update.", "Daily/weekly maintenance."],
      },
      {
        num: 24,
        title: "termux-change-repo",
        what: "Termux ke mirror server ko change karta hai — slow download fix karne ke liye.",
        code: "termux-change-repo",
        uses: ["Slow connection theek karna.", "Tezz mirror choose karna."],
      },
      {
        num: 25,
        title: "Install history logs",
        what: "Kya kya install/remove kiya gaya — pura record yahan milta hai.",
        code: "cat $PREFIX/var/log/apt/history.log",
        uses: ["Install history dekhna.", "Audit / debug karna."],
      },
      {
        num: 26,
        title: "Script automation",
        what: "Ek shell script me sare commands likh ke ek baar me run.",
        code: "# setup.sh me likho\napt update && apt upgrade -y\napt install git python nodejs -y\n\n# fir chalao\nbash setup.sh",
        uses: ["Naya phone setup karne par time bachana.", "Reproducible setup."],
      },
      {
        num: 27,
        title: "Build from source",
        what: "GitHub se source code laake khud build karna — jab repo me package na ho.",
        code: "git clone https://github.com/user/tool.git\ncd tool\nmake && make install",
        uses: ["Custom tools install karna.", "Latest GitHub version chalana."],
      },
      {
        num: 28,
        title: "Environment check",
        what: "System variables (PATH, HOME etc.) dekhne ke liye.",
        code: "printenv\necho $PATH",
        uses: ["PATH issues debug karna.", "Custom env vars verify karna."],
      },
      {
        num: 29,
        title: "Force remove (stuck package)",
        what: "Jab normal remove kaam na kare to force remove use karte hain.",
        code: "dpkg --remove --force-remove-reinstreq package_name",
        uses: ["Stuck / broken package hatana.", "Last resort cleanup."],
        note: "Ye thoda risky hai — dependencies break ho sakti hain. Sirf jab bahut zaruri ho.",
      },
      {
        num: 30,
        title: "Full cleanup combo",
        what: "Unused dependencies + cache dono ek saath clean.",
        code: "apt autoremove && apt clean",
        uses: ["Storage optimize karna.", "Periodic maintenance."],
      },
    ],
  },
];

const FLOW = [
  { step: "01", text: "apt update — list refresh" },
  { step: "02", text: "apt upgrade -y — sab kuch latest" },
  { step: "03", text: "apt install <pkg> — apna tool install" },
  { step: "04", text: "apt autoremove && apt clean — cleanup" },
];

const REAL_USE = [
  { tool: "python", purpose: "Scripting, automation, hacking scripts." },
  { tool: "git", purpose: "GitHub se hacking tools clone karna." },
  { tool: "nodejs", purpose: "Web apps, APIs aur Telegram bots." },
  { tool: "php", purpose: "Web servers aur backend." },
  { tool: "nmap", purpose: "Network scanning aur recon." },
  { tool: "openssh", purpose: "Remote server me SSH login." },
];

export default function PackageInstallPage() {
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
              <Package size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">
                Package <span className="text-primary">Install Guide</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Termux aur Kali Linux me apt aur dpkg ka pura guide — install,
              update, search, remove, fix aur cleanup. 30 commands me sab kuch,
              har ek ka kya kaam aur kab use karna — Hinglish me.
            </p>
          </motion.div>
        </div>

        {/* Best practice flow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 rounded-xl border border-primary/30 bg-[#0a0f0d] p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Zap size={18} className="text-primary" />
            <h2 className="font-mono text-lg text-white">
              Best Practice Flow
            </h2>
          </div>
          <ol className="space-y-2">
            {FLOW.map((f) => (
              <li
                key={f.step}
                className="flex items-start gap-3 text-sm text-gray-300"
              >
                <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-primary/40 text-primary bg-primary/5 shrink-0 mt-0.5">
                  {f.step}
                </span>
                <span>{f.text}</span>
              </li>
            ))}
          </ol>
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
                        {it.what}
                      </p>
                      {it.code && (
                        <pre className="bg-[#05080a] border border-border rounded p-2.5 text-xs font-mono text-gray-200 overflow-x-auto leading-relaxed">
                          {it.code}
                        </pre>
                      )}
                      {it.pro && (
                        <pre className="bg-[#05080a] border border-primary/30 rounded p-2.5 text-xs font-mono text-primary overflow-x-auto">
                          {it.pro}
                        </pre>
                      )}
                      {it.uses.length > 0 && (
                        <ul className="space-y-1.5">
                          {it.uses.map((u, i) => (
                            <li
                              key={i}
                              className="text-xs text-gray-400 leading-relaxed flex gap-2"
                            >
                              <span className="text-primary font-mono shrink-0">
                                ›
                              </span>
                              <span>{u}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {it.note && (
                        <p className="text-xs text-yellow-300/90 border-l-2 border-yellow-400/50 pl-3">
                          {it.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          ))}

          {/* Real life use */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold font-mono text-white mb-5">
              Real Life Use (Termux User)
            </h2>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead className="bg-background/60 text-left font-mono text-primary">
                  <tr>
                    <th className="px-4 py-3 border-b border-border">Tool</th>
                    <th className="px-4 py-3 border-b border-border">Kis liye install karte hain</th>
                  </tr>
                </thead>
                <tbody>
                  {REAL_USE.map((r) => (
                    <tr
                      key={r.tool}
                      className="border-b border-border/60 last:border-b-0"
                    >
                      <td className="px-4 py-3 font-mono text-primary align-top w-32">
                        {r.tool}
                      </td>
                      <td className="px-4 py-3 text-gray-300 align-top">
                        {r.purpose}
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
              <span className="text-primary">final summary:</span> apt = main
              tool. dpkg = low level. update → install → clean = best flow.
            </p>
            <p>
              Naya tool install karne se pehle hamesha apt update chalao —
              90% errors yahin se solve ho jaate hain.
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
