import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Layout } from "@/components/layout";

type Section = { title: string; body: string[] };

const SECTIONS: Section[] = [
  {
    title: "1. Introduction",
    body: [
      "Termux Learn ek free educational website hai jo Hindi/Hinglish me Termux, Kali Nethunter aur ethical hacking ki jaankari deti hai. Aapki privacy hamare liye important hai. Ye Privacy Policy batati hai ki ye website kaunsi information collect karti hai aur kaise use karti hai.",
      "Is website ko use karke aap is policy se sehmat hote hain. Agar aap sehmat nahi hain, to please website use mat karein.",
    ],
  },
  {
    title: "2. Konsa Data Collect Hota Hai",
    body: [
      "Termux Learn ek static educational website hai. Hum aapse signup, login, ya personal details (naam, email, phone) directly nahi maangte.",
      "Hum sirf basic technical information collect kar sakte hain — jaise browser type, device type, aur kaunsa page kab visit kiya — taaki website ki performance aur content improve ho sake.",
      "Koi bhi password, banking detail, ya sensitive personal data is website par save nahi hota.",
    ],
  },
  {
    title: "3. Cookies aur Analytics",
    body: [
      "Hum kuch basic cookies aur third-party analytics tools (jaise Google Analytics) use kar sakte hain visitor count aur popular pages samajhne ke liye.",
      "Aap apne browser settings se kabhi bhi cookies block ya delete kar sakte hain. Ismein website ke kuch features properly kaam nahi karenge.",
    ],
  },
  {
    title: "4. Third-Party Links",
    body: [
      "Website par YouTube, Telegram, GitHub aur Termux/Kali documentation jaise third-party links diye gaye hain.",
      "Un websites par jaane ke baad aapki privacy un platforms ki own privacy policy ke under aati hai. Termux Learn unke content ya practices ke liye responsible nahi hai.",
    ],
  },
  {
    title: "5. Educational Content & Disclaimer",
    body: [
      "Is website ka pura content sirf educational aur awareness ke liye hai. Cyber security aur ethical hacking sikhane ka maksad hai — kisi ko hack karna, illegal access lena, ya nuksaan pahunchana nahi.",
      "Aap jo bhi tools, scripts ya techniques yahan se sikhte hain unka use sirf apne devices par ya likhit permission wale systems par karein. Galat use karne ki poori responsibility user ki hai.",
      "Termux Learn kisi bhi misuse, illegal activity ya nuksaan ke liye zimmedaar nahi hoga.",
    ],
  },
  {
    title: "6. Children Privacy",
    body: [
      "Ye website 13 saal se kam ke bachchon ke liye nahi hai. Hum knowingly bachchon se koi personal data collect nahi karte.",
      "Agar aap parent ya guardian hain aur lagta hai aapke bachche ne hamein koi data diya hai, to please humse contact karein — hum use turant remove kar denge.",
    ],
  },
  {
    title: "7. Data Security",
    body: [
      "Website ka content static hai aur HTTPS ke through serve hota hai. Phir bhi, internet par 100% security guarantee dena possible nahi hai.",
      "Aapko apne device, accounts aur passwords ki suraksha khud rakhni chahiye.",
    ],
  },
  {
    title: "8. Policy Changes",
    body: [
      "Hum is Privacy Policy ko time-time par update kar sakte hain. Koi bhi major change is page par publish kiya jayega.",
      "Aapko salah di jaati hai ki aap is page ko thodi-thodi der me check karte rahein.",
    ],
  },
  {
    title: "9. Contact",
    body: [
      "Privacy se related koi sawaal ya request ho to humse Telegram (t.me/nethunt_official) ya YouTube (@TermuxNethunter) par contact karein.",
    ],
  },
];

export default function PrivacyPage() {
  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/">
          <a className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 font-mono">
            <ArrowLeft size={14} /> back to home
          </a>
        </Link>

        <div className="mb-12 border-b border-border pb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 text-primary mb-4">
              <ShieldCheck size={32} />
              <h1 className="text-4xl md:text-5xl font-bold font-mono glow-text text-white">
                Privacy <span className="text-primary">Policy</span>
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Aapki privacy hamare liye important hai. Niche detail me likha hai
              ki Termux Learn kaunsi information collect karti hai, kaise use
              karti hai, aur aapke rights kya hain.
            </p>
            <p className="text-xs font-mono text-muted-foreground mt-4">
              Last updated: {today}
            </p>
          </motion.div>
        </div>

        <div className="space-y-8">
          {SECTIONS.map((s, i) => (
            <motion.section
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.02 * i }}
              className="rounded-lg border border-border bg-card/40 p-6"
            >
              <h2 className="text-xl font-bold font-mono text-white mb-4">
                {s.title}
              </h2>
              <div className="space-y-3">
                {s.body.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-sm text-gray-300 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </motion.section>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-[#0a0f0d] border border-primary/20 p-6 rounded-xl text-sm text-muted-foreground font-mono"
          >
            <span className="text-primary">note:</span> Ye website sirf
            educational maksad ke liye hai. Yahan se sikhi gayi cheezein sirf
            ethical aur legal way me hi use karein.
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
