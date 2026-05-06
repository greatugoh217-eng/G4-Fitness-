import React, { useState, useEffect, useRef } from "react";
import { 
  Dumbbell, 
  Activity, 
  UserCheck, 
  Zap, 
  Scale, 
  Users, 
  Apple, 
  ChevronRight, 
  MapPin, 
  Phone, 
  Clock, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronDown,
  Menu,
  X,
  Star,
  Check,
  Plus,
  ShieldAlert,
  Coffee,
  StretchHorizontal
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  BUSINESS_INFO, 
  SERVICES, 
  MEMBERSHIP_PLANS, 
  TRAINERS, 
  REVIEWS, 
  FAQS 
} from "./constants";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Membership", href: "#membership" },
    { name: "Trainers", href: "#trainers" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/90 backdrop-blur-md py-4 border-b border-magenta/20" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-magenta rounded flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(255,0,255,0.4)]">
            <Zap className="text-black w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic leading-none">
            I AM <span className="text-magenta">FIT</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-xs font-bold text-gray-400 hover:text-magenta transition-colors uppercase tracking-[0.2em]"
            >
              {link.name}
            </a>
          ))}
          <a 
            href={BUSINESS_INFO.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="bg-magenta text-white px-6 py-2 rounded font-black uppercase tracking-widest hover:bg-magenta/80 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-magenta/20"
          >
            Join the Tribe
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-magenta/20 p-8 flex flex-col items-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-black text-white hover:text-magenta transition-colors uppercase tracking-widest italic"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="w-full text-center bg-magenta text-white px-6 py-4 rounded font-black uppercase tracking-widest text-lg"
            >
              Join the Tribe
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const BMICalculator = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState("");

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    if (weight && height) {
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      const result = w / (h * h);
      setBmi(parseFloat(result.toFixed(1)));
      
      if (result < 18.5) setCategory("Underweight");
      else if (result < 25) setCategory("Healthy Weight");
      else if (result < 30) setCategory("Overweight");
      else setCategory("Obese");
    }
  };

  return (
    <div className="bg-zinc-900 border border-magenta/10 p-8 rounded-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-magenta/5 blur-3xl rounded-full"></div>
      <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-6 flex items-center gap-2">
        <Activity className="text-magenta" /> BMI Status Check
      </h3>
      <form onSubmit={calculateBMI} className="space-y-6 relative z-10">
        <div>
          <label className="block text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2 font-black">Weight (kg)</label>
          <input 
            type="number" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-black border border-zinc-800 rounded px-4 py-4 text-white focus:outline-none focus:border-magenta transition-colors"
            placeholder="e.g. 80"
          />
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2 font-black">Height (cm)</label>
          <input 
            type="number" 
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-black border border-zinc-800 rounded px-4 py-4 text-white focus:outline-none focus:border-magenta transition-colors"
            placeholder="e.g. 180"
          />
        </div>
        <button 
          type="submit"
          className="w-full bg-magenta text-white py-5 rounded font-black uppercase tracking-widest hover:bg-magenta/80 transition-all shadow-xl shadow-magenta/10"
        >
          Calculate
        </button>
      </form>
      
      {bmi !== null && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-center p-8 bg-black border border-magenta/20 rounded-xl"
        >
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.5em] mb-2 font-black">Current Index</p>
          <p className="text-5xl font-black text-magenta italic mb-2 tracking-tighter">{bmi}</p>
          <p className={`text-xs font-black uppercase tracking-widest ${category === "Healthy Weight" ? "text-green-400" : "text-orange-400"}`}>{category}</p>
        </motion.div>
      )}
    </div>
  );
};

const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-zinc-900 rounded-2xl overflow-hidden bg-zinc-900/30">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-8 flex justify-between items-center text-left hover:bg-zinc-900/50 transition-colors"
      >
        <span className="text-sm font-black uppercase tracking-widest">{q}</span>
        <div className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
          <Plus className="text-magenta" size={20} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-8 pt-0 text-gray-400 text-lg leading-relaxed border-t border-zinc-900 mt-0">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);

  // Icon mapping
  const IconComponent = ({ name, className }: { name: string, className?: string }) => {
    switch(name) {
      case "Dumbbell": return <Dumbbell className={className} />;
      case "Activity": return <Activity className={className} />;
      case "UserCheck": return <UserCheck className={className} />;
      case "Zap": return <Zap className={className} />;
      case "Scale": return <Scale className={className} />;
      case "Users": return <Users className={className} />;
      case "Apple": return <Apple className={className} />;
      case "ShieldAlert": return <ShieldAlert className={className} />;
      case "Coffee": return <Coffee className={className} />;
      case "StretchHorizontal": return <StretchHorizontal className={className} />;
      default: return <Plus className={className} />;
    }
  };

  return (
    <div className="bg-black text-white selection:bg-magenta selection:text-white font-sans leading-relaxed">
      <Navbar />

      {/* Floating WhatsApp */}
      <a 
        href={BUSINESS_INFO.whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[60] bg-green-500 p-4 rounded-full shadow-2xl shadow-green-500/20 hover:scale-110 active:scale-90 transition-transform flex items-center justify-center group"
      >
        <span className="absolute right-full mr-4 bg-black border border-green-900/30 px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
          Support
        </span>
        <Phone className="w-6 h-6 text-white" />
      </a>

      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Deep Parallax & Scale */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            style={{ 
              scale: useTransform(scrollYProgress, [0, 0.5], [1, 1.3]),
              y: useTransform(scrollYProgress, [0, 0.5], [0, 100])
            }}
            className="relative w-full h-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop" 
              alt="Nigerian athletes training in urban gym" 
              className="w-full h-full object-cover grayscale-[0.6] contrast-[1.4] brightness-[0.3]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
          {/* Grainy effect overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "0.8em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="inline-block bg-magenta/10 border border-magenta/30 text-magenta px-6 py-2 rounded text-[10px] md:text-xs font-black uppercase mb-12 backdrop-blur-3xl"
            >
              Magodo's Elite Fitness Hub
            </motion.span>
            
            <h1 className="text-7xl md:text-[13rem] font-black italic tracking-tighter mb-10 leading-[0.75] uppercase flex flex-col items-center">
              <motion.span 
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                Elevate
              </motion.span>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="text-magenta drop-shadow-[0_0_50px_rgba(255,0,255,0.4)]"
              >
                Your
              </motion.span>
              <motion.span 
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-magenta via-orange-500 to-magenta bg-[length:200%_auto] animate-gradient-x"
              >
                Hustle.
              </motion.span>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-xl md:text-3xl text-zinc-500 mb-20 max-w-3xl mx-auto font-medium leading-tight"
            >
              Join the most energetic tribe in Magodo Phase 2. Gritty vibes, professional coaching, elite results.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col md:flex-row items-center justify-center gap-10"
            >
              <a 
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="group relative w-full md:w-auto overflow-hidden bg-magenta text-white px-20 py-8 rounded-lg text-lg font-black uppercase tracking-[0.2em] transition-all"
              >
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10">Join the Tribe</span>
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* HUD Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 p-4 border-t border-l border-magenta/30 w-32 h-32">
             <div className="text-[10px] font-black uppercase tracking-widest text-magenta/40">SYSTEM: ONLINE</div>
          </div>
          <div className="absolute bottom-10 right-10 p-4 border-b border-r border-magenta/30 w-32 h-32 flex flex-col justify-end items-end">
             <div className="text-[10px] font-black uppercase tracking-widest text-magenta/40">LAGOS: 6.6138° N</div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US */}
      <section id="about" className="py-40 px-6 relative overflow-hidden bg-zinc-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-[2px] bg-magenta"></div>
              <span className="text-magenta font-black uppercase tracking-[0.5em] text-xs">THE VIBE</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-[0.8] uppercase">
              Elite <span className="text-magenta">Urban</span><br />Training.
            </h2>
            <p className="text-2xl text-zinc-500 font-medium leading-relaxed">
              I AM FIT Gym is Magodo's premier fitness destination. We've built a gritty, urban sanctuary where Lagosians come to transform their bodies and minds.
            </p>
            
            <div className="grid grid-cols-2 gap-12 pt-8">
              {[
                { label: "Graffiti Walls", icon: Zap },
                { label: "Elite Boxing", icon: UserCheck },
                { label: "Juice Bar", icon: Coffee },
                { label: "Educated Coaches", icon: Activity },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col gap-4 group">
                  <div className="w-16 h-16 rounded bg-magenta/5 border border-magenta/10 flex items-center justify-center text-magenta group-hover:bg-magenta group-hover:text-black transition-all">
                    <item.icon size={28} />
                  </div>
                  <span className="font-black text-xs uppercase tracking-widest">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-x-0 -bottom-10 h-1 bg-gradient-to-r from-transparent via-magenta to-transparent scale-x-110"></div>
            <div className="relative overflow-hidden rounded-xl border border-zinc-900 shadow-3xl aspect-[3/4]">
              <img 
                src="https://images.unsplash.com/photo-1542766606-0424d187fe8e?q=80&w=1200&auto=format&fit=crop" 
                alt="Gym culture" 
                className="w-full h-full object-cover transition-transform duration-[4s] hover:scale-110 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 p-10 bg-black/90 backdrop-blur-2xl border border-magenta/20 rounded-lg">
                <p className="text-5xl font-black italic text-magenta tracking-tighter mb-2">98%</p>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Member Retention</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section id="services" className="py-40 bg-black px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-7xl md:text-[9rem] font-black italic uppercase tracking-tighter text-white"
            >
              The <span className="text-magenta">Arsenal</span>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group p-12 rounded-lg bg-zinc-950 border border-zinc-900 hover:border-magenta/50 transition-all hover:bg-zinc-900/50"
              >
                <div className="w-20 h-20 bg-magenta/5 border border-magenta/10 rounded flex items-center justify-center text-magenta mb-10 group-hover:bg-magenta group-hover:text-black transition-all">
                  <IconComponent name={service.icon} className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-6">{service.title}</h3>
                <p className="text-zinc-500 text-lg font-medium">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEMBERSHIP PLANS */}
      <section id="membership" className="py-40 px-6 bg-zinc-950 relative overflow-hidden">
         {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-magenta/5 blur-[200px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32">
            <h2 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-none mb-10">
              Join The <br /><span className="text-magenta">Tribe.</span>
            </h2>
            <p className="text-2xl text-zinc-500 font-medium max-w-2xl mx-auto">Flexible plans for the modern Lagos hustler. Invest in yourself.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {MEMBERSHIP_PLANS.map((plan, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                className={`relative p-12 rounded-xl flex flex-col border-2 transition-all duration-500 ${plan.highlight ? "bg-magenta text-white border-magenta shadow-2xl shadow-magenta/20 scale-105 z-10" : "bg-black border-zinc-900 text-white"}`}
              >
                {plan.highlight && (
                   <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-black uppercase px-8 py-3 rounded tracking-[0.4em] shadow-xl">
                    Most Popular
                  </div>
                )}
                <div className="mb-12">
                  <h3 className="text-xs font-black uppercase tracking-[0.5em] mb-8 opacity-60 italic">{plan.name} Plan</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-black opacity-40">₦</span>
                    <span className="text-8xl font-black italic tracking-tighter leading-none">{plan.price}</span>
                    <span className="text-sm font-black opacity-40 uppercase tracking-widest">{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-6 mb-16 flex-grow">
                  {plan.features.map((feature, fidx) => (
                    <div key={fidx} className="flex items-center gap-6">
                      <div className={`w-6 h-6 rounded flex items-center justify-center ${plan.highlight ? "bg-black/10 text-black" : "bg-magenta/10 text-magenta"}`}>
                        <Check size={16} />
                      </div>
                      <span className="text-sm font-black uppercase tracking-widest opacity-80">{feature}</span>
                    </div>
                  ))}
                </div>

                <a 
                  href={BUSINESS_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full py-8 rounded-lg font-black uppercase tracking-[0.3em] text-center transition-all ${plan.highlight ? "bg-black text-white hover:bg-zinc-900" : "bg-magenta text-white hover:bg-magenta/80 shadow-xl shadow-magenta/20"}`}
                >
                  Get Access
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRAINERS SECTION */}
      <section id="trainers" className="py-40 bg-black px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32">
             <span className="inline-block text-magenta font-black uppercase tracking-[0.8em] text-[10px] mb-6">THE PRO'S</span>
            <h2 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter text-white">
              Elite <span className="text-magenta">Guides</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {TRAINERS.map((trainer, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: idx * 0.2 }}
                className="group relative overflow-hidden rounded-xl aspect-[10/14]"
              >
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-[1s]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute inset-0 border border-magenta/0 group-hover:border-magenta/40 transition-all duration-700 m-4 rounded"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-12 translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                  <p className="text-magenta font-black text-xs uppercase tracking-[0.5em] mb-6">{trainer.role}</p>
                  <h3 className="text-5xl font-black italic uppercase leading-none mb-6">{trainer.name}</h3>
                  <div className="overflow-hidden">
                    <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] leading-relaxed border-t border-zinc-900 pt-6">Specialty: {trainer.specialty}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BMI SECTION */}
      <section className="py-40 px-6 bg-zinc-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-32 items-center">
          <div className="space-y-12">
            <h2 className="text-7xl font-black italic uppercase tracking-tighter leading-[0.8]">
              Analyze <br /><span className="text-magenta">Everything.</span>
            </h2>
            <p className="text-2xl text-zinc-500 font-medium">Data-driven performance. Use our simple tool to map your starting point and track your ascent to peak fitness.</p>
            <BMICalculator />
          </div>

          <div className="space-y-20">
            <div>
              <h2 className="text-5xl font-black italic uppercase tracking-tighter mb-12 flex items-center gap-6">
                Real <span className="text-magenta line-through decoration-zinc-800">Talk</span> Results
              </h2>
              <div className="relative group rounded-xl overflow-hidden border border-zinc-900 aspect-video shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1200&auto=format&fit=crop" 
                  alt="Transformation" 
                  className="w-full h-full object-cover grayscale brightness-50 group-hover:brightness-75 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 border-2 border-magenta/20 m-6 rounded-lg pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-8 bg-black/80 backdrop-blur-3xl border border-magenta/30 rounded text-center">
                  <p className="text-4xl font-black italic text-magenta mb-2">12 WEEKS</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white">THE TRANSFORMATION</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. REVIEWS */}
      <section className="py-40 bg-black px-6 border-y border-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-32">
            <h2 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter text-white">
              The <span className="text-magenta">Word</span>
            </h2>
            <div className="flex items-center gap-4 text-magenta mt-12 md:mt-0 font-black italic text-2xl">
               <span className="text-white tracking-[0.2em] font-normal not-italic text-sm mr-4 uppercase">RATING</span>
               {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
               <span className="text-white ml-2">4.9/5</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="p-16 rounded-lg bg-zinc-950 border border-zinc-900 flex flex-col justify-between"
              >
                <div>
                  <div className="text-magenta mb-8">
                    <Instagram size={28} />
                  </div>
                  <p className="text-2xl font-bold leading-tight italic tracking-tight mb-12">"{review.text}"</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-gradient-to-tr from-magenta to-orange-600 rounded flex items-center justify-center font-black text-white text-2xl italic">
                    {review.name[0]}
                  </div>
                  <div>
                    <span className="block font-black uppercase tracking-widest text-sm text-white">{review.name}</span>
                    <span className="text-[10px] text-zinc-600 font-black uppercase tracking-widest mt-1 block">MEMBER SINCE '23</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-40 bg-zinc-950 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-7xl font-black italic uppercase tracking-tighter text-center mb-32">
             <span className="text-magenta underline decoration-zinc-800 underline-offset-[20px]">Intelligence</span>
          </h2>
          <div className="space-y-6">
            {FAQS.map((faq, idx) => (
              <FAQItem key={idx} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT */}
      <section id="contact" className="py-40 px-6 bg-black relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-magenta/5 blur-[150px] rounded-full pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center space-y-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
             <span className="text-magenta font-black uppercase tracking-[1em] text-[10px]">COMMUNICATIONS</span>
            <h2 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-none">
              Get <span className="text-magenta">Membership.</span>
            </h2>
            <p className="text-zinc-500 text-2xl font-medium max-w-2xl mx-auto">Visit our Magodo sanctuary or drop us a message to secure your spot in the tribe.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-12 rounded bg-zinc-950 border border-zinc-900 group"
            >
              <div className="w-16 h-16 bg-magenta/5 rounded border border-magenta/10 flex items-center justify-center text-magenta mx-auto mb-8 group-hover:bg-magenta group-hover:text-black transition-all">
                <MapPin size={24} />
              </div>
              <h4 className="font-black text-[10px] uppercase tracking-[0.4em] text-zinc-600 mb-6">Location</h4>
              <p className="font-bold text-lg text-white">{BUSINESS_INFO.location}</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="p-12 rounded bg-zinc-950 border border-zinc-900 group"
            >
              <div className="w-16 h-16 bg-magenta/5 rounded border border-magenta/10 flex items-center justify-center text-magenta mx-auto mb-8 group-hover:bg-magenta group-hover:text-black transition-all">
                <Phone size={24} />
              </div>
              <h4 className="font-black text-[10px] uppercase tracking-[0.4em] text-zinc-600 mb-6">Connection</h4>
              <p className="font-bold text-lg text-white">{BUSINESS_INFO.phone}</p>
              <a href={BUSINESS_INFO.whatsappLink} className="text-magenta text-[10px] font-black uppercase tracking-widest mt-6 block hover:blur-[0.5px] transition-all italic">OPEN WHATSAPP &rarr;</a>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="p-12 rounded bg-zinc-950 border border-zinc-900 group"
            >
              <div className="w-16 h-16 bg-magenta/5 rounded border border-magenta/10 flex items-center justify-center text-magenta mx-auto mb-8 group-hover:bg-magenta group-hover:text-black transition-all">
                <Clock size={24} />
              </div>
              <h4 className="font-black text-[10px] uppercase tracking-[0.4em] text-zinc-600 mb-6">Hustle Hours</h4>
              <p className="font-bold text-lg text-white uppercase italic">Active Daily</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-700 mt-4">Consult Opening Hours Below</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="pt-12"
          >
            <a 
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="bg-magenta text-white px-24 py-10 rounded text-2xl font-black uppercase tracking-[0.4em] hover:bg-magenta/80 transition-all hover:scale-110 inline-block shadow-3xl shadow-magenta/40 italic"
            >
              Apply Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-40 bg-zinc-950 px-6 border-t border-zinc-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center gap-12 mb-32">
             <a href="#" className="flex items-center gap-4 group">
              <div className="w-14 h-14 bg-magenta rounded flex items-center justify-center rotate-6 group-hover:rotate-12 transition-transform shadow-[0_0_20px_rgba(255,0,255,0.4)]">
                <Zap className="text-black w-8 h-8" />
              </div>
              <span className="text-5xl font-black tracking-tighter text-white uppercase italic">
                I AM <span className="text-magenta">FIT</span>
              </span>
            </a>
            <div className="flex gap-12">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-zinc-600 hover:text-magenta transition-all scale-150">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-20 gap-y-8 mb-32 text-zinc-500 font-bold uppercase tracking-[0.4em] text-xs">
            {["Home", "Services", "About", "Plans", "Tribe", "Contact"].map((link, i) => (
              <a key={i} href={`#${link.toLowerCase()}`} className="hover:text-magenta transition-colors">{link}</a>
            ))}
          </div>

          <p className="text-zinc-800 text-[10px] font-black uppercase tracking-[1em] leading-loose text-center">
            &copy; {new Date().getFullYear()} I AM FIT GYM LAGOS.<br />
            12 P.S.S.D.C RD, MAGODO PHASE 2, IKEJA.<br />
            BUILT FOR THE URBAN WARRIOR.
          </p>
        </div>
      </footer>
    </div>
  );
}
