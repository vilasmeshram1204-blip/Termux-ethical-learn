import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Gamepad2, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout";

type Game = {
  num: number;
  name: string;
  emoji: string;
  desc: string;
  install: string;
  run?: string;
  alt?: string;
};

type Section = {
  tag: string;
  title: string;
  intro: string;
  games: Game[];
};

const SECTIONS: Section[] = [
  {
    tag: "CLASSIC",
    title: "Classic & Simple Games",
    intro:
      "Purane bachpan wale games — Snake, Tetris, 2048 — sab terminal me hi chalte hain.",
    games: [
      {
        num: 1,
        name: "Snake",
        emoji: "🐍",
        desc: "Wahi purana Nokia wala Snake game — apple kha kha ke badi karte raho.",
        install: "npm install -g snake-cli\nsnake",
        alt: "pip install curses-snake",
      },
      {
        num: 2,
        name: "Tetris",
        emoji: "🧱",
        desc: "Blocks ko arrange karke poori line complete karni hoti hai. Classic addiction.",
        install: "npm install -g tetris-cli\ntetris",
        alt: "apt install bastet",
      },
      {
        num: 3,
        name: "2048",
        emoji: "🔢",
        desc: "Numbers ko slide karke 2048 tak pohochna — dimaag tez karne ka game.",
        install: "npm install -g 2048-cli\n2048",
      },
    ],
  },
  {
    tag: "PUZZLE",
    title: "Puzzle & Strategy Games",
    intro: "Sudoku aur grid based puzzles — patience aur logic test karne ke liye.",
    games: [
      {
        num: 4,
        name: "Nudoku (Sudoku)",
        emoji: "🧩",
        desc: "Sudoku terminal me — colourful UI ke saath full keyboard control.",
        install: "apt install nudoku\nnudoku",
      },
      {
        num: 5,
        name: "Greed",
        emoji: "🎯",
        desc: "Grid me ghoom ke numbers collect karna — har move me number jitna step lo.",
        install: "apt install greed\ngreed",
      },
    ],
  },
  {
    tag: "RPG",
    title: "Adventure / RPG Games",
    intro:
      "Dungeon, zombies aur full open-world adventures — terminal me bhi possible.",
    games: [
      {
        num: 6,
        name: "Nethack",
        emoji: "⚔️",
        desc: "Bahut famous dungeon adventure game — har bar naya dungeon, naya story.",
        install: "apt install nethack\nnethack",
      },
      {
        num: 7,
        name: "Cataclysm: Dark Days Ahead",
        emoji: "🧟",
        desc: "Zombie survival game — bahut advanced, ghanton chal sakta hai.",
        install: "apt install cataclysm-dda-curses\ncataclysm-dda-curses",
      },
    ],
  },
  {
    tag: "FUN",
    title: "Fun Terminal Tricks",
    intro: "Game nahi par maja bohot — dosto ko impress karne ke liye perfect.",
    games: [
      {
        num: 8,
        name: "Cowsay + Fortune",
        emoji: "🐄",
        desc: "Random funny quotes ek talking cow ke saath — terminal me masti.",
        install: "apt install cowsay fortune",
        run: "fortune | cowsay",
      },
      {
        num: 9,
        name: "SL (Steam Locomotive)",
        emoji: "🚂",
        desc: "Galti se ls ki jagah sl likh do — poori train animation chalti hai. Typing improve karne ka funny tarika.",
        install: "apt install sl",
        run: "sl",
      },
    ],
  },
  {
    tag: "BONUS",
    title: "Bonus — ASCII Star Wars",
    intro: "Bina kuch install kiye — sirf internet aur telnet se Star Wars dekho.",
    games: [
      {
        num: 10,
        name: "ASCII Star Wars",
        emoji: "🎬",
        desc: "Terminal me poori Star Wars Episode IV ASCII animation me chalti hai. Kuch install nahi karna — bas telnet.",
        install: "telnet towel.blinkenlights.nl",
      },
    ],
  },
];

export default function TerminalGamesPage() {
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
              <Gamepad2 size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">
                Terminal <span className="text-primary">Games</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Termux ya Linux terminal me chalne wale 10 best games aur fun
              tricks — Snake, Tetris, 2048, Sudoku, Nethack, Zombie survival
              aur ASCII Star Wars. Boring time ko hacker style me enjoy karo.
            </p>
          </motion.div>
        </div>

        {/* First-time tip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 rounded-xl border border-primary/30 bg-[#0a0f0d] p-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={18} className="text-primary" />
            <h2 className="font-mono text-lg text-white">
              Termux users ke liye pehla step
            </h2>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Game install karne se pehle ek baar ye commands chala lo — warna
            "Unable to locate package" error aa sakta hai.
          </p>
          <pre className="bg-[#05080a] border border-border rounded p-3 text-xs font-mono text-primary overflow-x-auto">
            {`apt update\napt upgrade -y`}
          </pre>
        </motion.div>

        <div className="space-y-12">
          {SECTIONS.map((s, si) => (
            <motion.section
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.03 * si }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono px-2 py-1 rounded border border-primary/40 text-primary bg-primary/5">
                  {s.tag}
                </span>
                <h2 className="text-2xl font-bold font-mono text-white">
                  {s.title}
                </h2>
              </div>
              <p className="text-sm text-muted-foreground mb-5 ml-1">
                {s.intro}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {s.games.map((g) => (
                  <div
                    key={g.num}
                    className="rounded-lg border border-border bg-card/40 hover:border-primary/50 transition-colors overflow-hidden"
                  >
                    <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-border bg-background/40">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                          #{String(g.num).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-primary text-sm truncate">
                          {g.name}
                        </span>
                      </div>
                      <span className="text-base shrink-0" aria-hidden>
                        {g.emoji}
                      </span>
                    </div>
                    <div className="p-4 space-y-3">
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {g.desc}
                      </p>
                      <div>
                        <p className="text-[11px] font-mono text-muted-foreground mb-1">
                          install / run:
                        </p>
                        <pre className="bg-[#05080a] border border-border rounded p-2.5 text-xs font-mono text-gray-200 overflow-x-auto leading-relaxed">
                          {g.install}
                        </pre>
                      </div>
                      {g.run && (
                        <div>
                          <p className="text-[11px] font-mono text-muted-foreground mb-1">
                            try this:
                          </p>
                          <pre className="bg-[#05080a] border border-primary/30 rounded p-2.5 text-xs font-mono text-primary overflow-x-auto">
                            {g.run}
                          </pre>
                        </div>
                      )}
                      {g.alt && (
                        <div>
                          <p className="text-[11px] font-mono text-muted-foreground mb-1">
                            alternative:
                          </p>
                          <pre className="bg-[#05080a] border border-border rounded p-2.5 text-xs font-mono text-gray-300 overflow-x-auto">
                            {g.alt}
                          </pre>
                        </div>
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
              <span className="text-primary">final tip:</span> kuch games
              (jaise nethack, cataclysm) Termux me directly nahi mil sakte —
              fir <span className="text-primary">pkg install</span> ya proot-distro
              (Ubuntu/Debian inside Termux) try karo.
            </p>
            <p>
              Game khelte khelte ye bhi seekho — keyboard navigation, vim
              keys (h j k l), aur terminal shortcuts. Maja bhi, sikhna bhi.
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
