export type TermuxToolItem = {
  id: number;
  title: string;
  slug: string;
  href?: string;
};

const HREF_OVERRIDES: Record<number, string> = {
  1: "/linux-commands",
  2: "/file-management",
  3: "/terminal-use",
  4: "/programming",
  5: "/simple-scripts",
  6: "/text-editing",
  7: "/package-install",
  8: "/basic-automation",
  9: "/terminal-games",
};

export type TermuxToolCategory = {
  title: string;
  range: string;
  emoji: string;
  items: TermuxToolItem[];
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[()/.,'"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const make = (start: number, titles: string[]): TermuxToolItem[] =>
  titles.map((title, i) => {
    const id = start + i;
    return {
      id,
      title,
      slug: `${id}-${slugify(title)}`,
      ...(HREF_OVERRIDES[id] ? { href: HREF_OVERRIDES[id] } : {}),
    };
  });

export const TERMUX_TOOL_CATEGORIES: TermuxToolCategory[] = [
  {
    title: "Basic Level",
    range: "1–10",
    emoji: "BASIC",
    items: make(1, [
      "Linux commands sikhna",
      "File management (copy, move, delete)",
      "Terminal use karna",
      "Programming (Python, PHP, JS)",
      "Simple scripts banana",
      "Text editing (nano/vim)",
      "Package install karna",
      "Basic automation",
      "Terminal games",
      "CLI practice",
    ]),
  },
  {
    title: "Development Level",
    range: "11–20",
    emoji: "DEV",
    items: make(11, [
      "Website banana (HTML/CSS/JS)",
      "PHP server run karna",
      "Localhost hosting",
      "MySQL database use karna",
      "API banana",
      "GitHub projects clone karna",
      "Node.js apps run karna",
      "Backend development",
      "Code compile (C/C++)",
      "Full dev environment setup",
    ]),
  },
  {
    title: "Tools & Automation",
    range: "21–30",
    emoji: "AUTO",
    items: make(21, [
      "Automation scripts",
      "Web scraping",
      "Telegram bots",
      "Cron jobs (auto tasks)",
      "Bulk processing scripts",
      "CLI tools banana",
      "Custom commands banana",
      "Data processing",
      "Logs handling",
      "Task scheduling",
    ]),
  },
  {
    title: "Networking & Servers",
    range: "31–40",
    emoji: "NET",
    items: make(31, [
      "SSH connection",
      "VPS control",
      "Remote server manage",
      "FTP/SFTP use",
      "Proxy server setup",
      "VPN setup",
      "Port forwarding",
      "Network scanning",
      "Local server hosting",
      "Tunneling via Ngrok",
    ]),
  },
  {
    title: "Ethical Hacking Basics",
    range: "41–50",
    emoji: "ETH",
    items: make(41, [
      "Network scanning",
      "Vulnerability testing",
      "Password testing",
      "Wordlist creation",
      "SQL testing",
      "Basic penetration testing",
      "Info gathering",
      "OSINT basics",
      "Security tools run karna",
      "Ethical hacking practice",
    ]),
  },
  {
    title: "Intermediate Hacking",
    range: "51–60",
    emoji: "INT",
    items: make(51, [
      "Kali NetHunter setup",
      "Metasploit use karna",
      "Exploit testing",
      "Web vulnerability scan",
      "Subdomain enumeration",
      "Bug bounty basics",
      "Login testing",
      "API testing",
      "Session testing",
      "Basic exploit understanding",
    ]),
  },
  {
    title: "Advanced Skills",
    range: "61–70",
    emoji: "ADV",
    items: make(61, [
      "Bash scripting advanced",
      "Python automation",
      "Encryption / hashing",
      "Log analysis",
      "Reverse engineering (basic)",
      "APK analysis",
      "Secure coding",
      "Multi-session terminal",
      "Custom tool development",
      "AI scripts run karna",
    ]),
  },
  {
    title: "Pro Level",
    range: "71–80",
    emoji: "PRO",
    items: make(71, [
      "Reverse proxy",
      "Phishing simulation (training only)",
      "Advanced recon",
      "Web app pentesting",
      "Packet crafting",
      "Exploit chaining",
      "Hash cracking",
      "Keylogger simulation (ethical)",
      "Android pentesting",
      "Load testing",
    ]),
  },
  {
    title: "Expert Level",
    range: "81–90",
    emoji: "EXP",
    items: make(81, [
      "GitHub automation",
      "Full recon framework",
      "Automation pipeline",
      "Multi-user environment",
      "Container lab",
      "Security tool development",
      "Personal cyber lab",
      "OSINT advanced",
      "Threat tracking",
      "CLI mastery",
    ]),
  },
  {
    title: "Master Level",
    range: "91–100",
    emoji: "MSTR",
    items: make(91, [
      "Bug bounty automation (HackerOne etc.)",
      "Recon frameworks build",
      "Exploit chain testing",
      "Custom dashboards",
      "Auto report generation",
      "VPS + Termux combo",
      "Dark web monitoring (legal)",
      "Social engineering awareness",
      "Full automation workflow",
      "Personal cyber brand",
    ]),
  },
  {
    title: "Ultimate Level",
    range: "101–112",
    emoji: "ULT",
    items: make(101, [
      "Full security workflow",
      "AI-powered hacking scripts",
      "Custom Linux environment",
      "Zero-day research (advanced)",
      "Red team simulation",
      "Blue team defense",
      "Threat intelligence system",
      "Secure server deployment",
      "Automation frameworks",
      "Open-source contribution",
      "Cyber security portfolio",
      "Own ethical hacking platform",
    ]),
  },
];

export const ALL_TERMUX_TOOLS: TermuxToolItem[] =
  TERMUX_TOOL_CATEGORIES.flatMap((c) => c.items);

export const findTermuxTool = (slug: string) =>
  ALL_TERMUX_TOOLS.find((t) => t.slug === slug);
