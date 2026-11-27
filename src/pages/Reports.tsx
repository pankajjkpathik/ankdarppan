import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Smartphone, Grid3X3, Heart, BookOpen, ScrollText, PhoneCall, Gift, Clock, ShieldCheck, MessageCircle, Layers, LucideIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { fbTrack } from "@/lib/fbpixel";

// Facebook bio / featured-post landing page: every report, its price, one Buy button.
const WA = "919317365025";
const waLink = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

type Report = {
  key: string;
  name: string;
  hindi: string;
  price: number;
  followerPrice?: number;
  pages?: string;
  icon: LucideIcon;
  points: string[];
  /** Internal landing page with checkout; when absent the Buy button opens WhatsApp. */
  href?: string;
  waText?: string;
  tag?: string;
};

const REPORTS: Report[] = [
  {
    key: "mobile",
    name: "Mobile Number Report",
    hindi: "आपका मोबाइल नंबर आपके लिए सही है या नहीं?",
    price: 581,
    followerPrice: 388,
    pages: "~39 pages",
    icon: Smartphone,
    tag: "Sabse zyada liya gaya",
    points: ["DOB ke saath compatibility score (100 mein se)", "Shubh / ashubh combinations", "Naye number ke liye best totals"],
    href: "/mobile-compatibility-report",
  },
  {
    key: "loshu",
    name: "Lo Shu Grid Report",
    hindi: "आपकी जन्मतिथि में कौन-से अंक missing हैं?",
    price: 941,
    followerPrice: 618,
    pages: "~45 pages",
    icon: Grid3X3,
    points: ["Poori grid + 8 planes ka analysis", "Missing aur repeat numbers ka asar", "Aasaan upay (remedies)"],
    href: "/loshu-grid-report",
  },
  {
    key: "combo",
    name: "Mobile + Lo Shu Combo",
    hindi: "दोनों reports साथ में — सबसे बचत वाला option",
    price: 1199,
    followerPrice: 888,
    icon: Layers,
    tag: "Best value",
    points: ["Mobile Number Report + Lo Shu Grid Report", "Number aur grid dono ka combined guidance", "WhatsApp par priority delivery"],
    waText: "Namaste, mujhe Mobile + Lo Shu Combo report chahiye.",
  },
  {
    key: "marriage",
    name: "Marriage Compatibility Report",
    hindi: "शादी से पहले दोनों के अंक मिलाइए",
    price: 941,
    icon: Heart,
    points: ["Dono ke Mulank-Bhagyank ka match", "Strengths aur dhyan dene wali baatein", "Upay"],
    href: "/marriage-compatibility",
  },
  {
    key: "name",
    name: "Name & Business Name Report",
    hindi: "नाम आपकी जन्मतिथि से match करता है?",
    price: 941,
    icon: BookOpen,
    points: ["Name number analysis", "Spelling correction options", "Business / brand name ke liye bhi"],
    href: "/name-compatibility-report",
  },
  {
    key: "lalkitab",
    name: "Sampurna Lal Kitab Report",
    hindi: "कर्मिक ऋण, सोए ग्रह और 40/43 दिन के उपाय",
    price: 1499,
    pages: "~57 pages",
    icon: ScrollText,
    points: ["Rin (karmic debt) diagnosis", "Grahon ki sthiti aur pakka ghar", "40/43-din ke Lal Kitab upay"],
    waText: "Namaste, mujhe Sampurna Lal Kitab Report chahiye.",
  },
  {
    key: "consult",
    name: "1:1 Consultation (30 min)",
    hindi: "सीधे बात कीजिए — career, शादी, पैसा",
    price: 941,
    icon: PhoneCall,
    points: ["30 minute live call", "Aapke sawaalon ke seedhe jawab", "Call ke baad summary"],
    waText: "Namaste, mujhe 1:1 Consultation (30 min) book karni hai.",
  },
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const Reports = () => {
  useEffect(() => {
    fbTrack("ViewContent", { content_name: "Reports index", content_category: "Reports" });
  }, []);

  const onBuy = (r: Report) => {
    fbTrack("InitiateCheckout", { value: r.price, currency: "INR", content_name: r.name, content_category: "Reports" });
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-stone-900">
      <SEO
        title="Numerology Reports — Mobile Number, Lo Shu Grid, Marriage | Ank Darppan"
        description="सारी Ank Darppan reports एक जगह: Mobile Number ₹581, Lo Shu Grid ₹941, Marriage, Name, Lal Kitab. FREE Score Card से शुरू करें। Report 24–36 घंटे में।"
        canonical="https://www.ankdarppan.com/reports"
      />
      <Navbar />

      <main className="pt-28 pb-20">
        {/* Hero */}
        <section className="container mx-auto px-4 max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-3xl md:text-5xl font-bold leading-tight"
          >
            आपके अंक आपके हक़ में हैं या नहीं?
          </motion.h1>
          <p className="mt-4 text-lg text-stone-600">
            Mobile Number, Lo Shu Grid, Marriage, Name aur Lal Kitab — saari reports ek jagah. Report aapke email aur WhatsApp par 24–36 ghante mein.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-stone-600">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-amber-700" /> Razorpay secure payment</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-amber-700" /> 24–36 ghante mein delivery</span>
            <span className="flex items-center gap-1.5"><MessageCircle className="h-4 w-4 text-amber-700" /> WhatsApp support</span>
          </div>
        </section>

        {/* Free Score Card */}
        <section className="container mx-auto px-4 max-w-4xl mt-10">
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center">
            <Gift className="h-12 w-12 text-amber-700 shrink-0" />
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xl md:text-2xl font-bold">Pehle FREE Score Card lijiye</h2>
              <p className="mt-1 text-stone-700">
                Aapke mobile number ya Lo Shu Grid ka score, 100 mein se — usi din, bilkul free. Phir decide kijiye ki poori report chahiye ya nahi.
              </p>
            </div>
            <div className="flex flex-col gap-2 w-full md:w-auto">
              <Button asChild className="bg-[#25D366] hover:bg-[#1ebe5b] text-white">
                <a href={waLink("NUMBER — mujhe FREE Mobile Score Card chahiye")} target="_blank" rel="noopener noreferrer" onClick={() => fbTrack("Lead", { content_name: "Score Card - NUMBER" })}>
                  Mobile Score Card (NUMBER)
                </a>
              </Button>
              <Button asChild variant="outline" className="bg-white hover:bg-amber-100 border-amber-600 text-amber-800 hover:text-amber-900">
                <a href={waLink("GRID — mujhe FREE Lo Shu Grid Score Card chahiye")} target="_blank" rel="noopener noreferrer" onClick={() => fbTrack("Lead", { content_name: "Score Card - GRID" })}>
                  Lo Shu Score Card (GRID)
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Reports */}
        <section className="container mx-auto px-4 max-w-6xl mt-12">
          <h2 className="text-2xl md:text-3xl font-bold text-center">Detailed Reports</h2>
          <p className="mt-2 text-center text-stone-600">
            Facebook / Instagram follower hain? Follower price ke liye WhatsApp par "FOLLOWER" likhkar report ka naam bhejiye.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REPORTS.map((r) => {
              const Icon = r.icon;
              const buyProps = r.href
                ? { as: "link" as const }
                : { as: "wa" as const };
              return (
                <div key={r.key} className="relative flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                  {r.tag && (
                    <span className="absolute -top-3 left-6 rounded-full bg-amber-600 px-3 py-0.5 text-xs font-semibold text-white">{r.tag}</span>
                  )}
                  <div className="flex items-center gap-3">
                    <Icon className="h-8 w-8 text-amber-700" />
                    <div>
                      <h3 className="font-bold text-lg leading-snug">{r.name}</h3>
                      {r.pages && <p className="text-xs text-stone-500">{r.pages} PDF</p>}
                    </div>
                  </div>
                  <p className="mt-3 text-stone-700">{r.hindi}</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-stone-600 flex-1">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-2"><span className="text-amber-700">✓</span>{p}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-end justify-between">
                    <div>
                      <p className="text-2xl font-bold">{inr(r.price)}</p>
                      {r.followerPrice && <p className="text-xs text-stone-500">Follower price {inr(r.followerPrice)}</p>}
                    </div>
                    {buyProps.as === "link" ? (
                      <Button asChild className="bg-amber-700 hover:bg-amber-800 text-white">
                        <Link to={r.href!} onClick={() => onBuy(r)}>Report lein</Link>
                      </Button>
                    ) : (
                      <Button asChild className="bg-amber-700 hover:bg-amber-800 text-white">
                        <a href={waLink(r.waText!)} target="_blank" rel="noopener noreferrer" onClick={() => onBuy(r)}>WhatsApp par lein</a>
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="container mx-auto px-4 max-w-3xl mt-12 text-center text-sm text-stone-500">
          Numerology paramparik manyataon par aadharit margdarshan hai, kisi parinaam ki guarantee nahi. Reports digital products hain, isliye refund nahi hota.
          Aapka naam, DOB aur number sirf report banane ke liye use hota hai.
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Reports;
