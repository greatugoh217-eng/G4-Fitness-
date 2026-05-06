import React, { useState, useEffect, useRef } from "react";
import { 
  Dumbbell, 
  Activity, 
  UserCheck, 
  Zap, 
  Scale, 
  Users, 
  Apple, 
  MapPin, 
  Phone, 
  Clock, 
  Instagram, 
  Facebook, 
  Twitter, 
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
    { name: "Services", href: "#services" },
    { name: "Membership", href: "#membership" },
    { name: "Trainers", href: "#trainers" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/90 backdrop-blur-md py-4 border-b border-teal-500/20" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-teal-500 rounded flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(20,184,166,0.4)]">
            <Zap className="text-black w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic leading-none">
            G4 <span className="text-teal-500">FITNESS</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-xs font-bold text-gray-400 hover:text-teal-500 transition-colors uppercase tracking-[0.2em]"
            >
              {link.name}
            </a>
          ))}
          <a 
            href={BUSINESS_INFO.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="bg-teal-500 text-black px-6 py-2 rounded font-black uppercase tracking-widest hover:bg-teal-400 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-teal-500/20"
          >
            Join Now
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
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-teal-500/20 p-8 flex flex-col items-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-black text-white hover:text-teal-500 transition-colors uppercase tracking-widest italic"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="w-full text-center bg-teal-500 text-black px-6 py-4 rounded font-black uppercase tracking-widest text-lg"
            >
              Join Us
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
    <div className="bg-zinc-900 border border-teal-500/10 p-8 rounded-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 blur-3xl rounded-full"></div>
      <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-6 flex items-center gap-2">
        <Activity className="text-teal-500" /> BMI Status Check
      </h3>
      <form onSubmit={calculateBMI} className="space-y-6 relative z-10">
        <div>
          <label className="block text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2 font-black">Weight (kg)</label>
          <input 
            type="number" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-black border border-zinc-800 rounded px-4 py-4 text-white focus:outline-none focus:border-teal-500 transition-colors"
            placeholder="e.g. 80"
          />
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2 font-black">Height (cm)</label>
          <input 
            type="number" 
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-black border border-zinc-800 rounded px-4 py-4 text-white focus:outline-none focus:border-teal-500 transition-colors"
            placeholder="e.g. 180"
          />
        </div>
        <button 
          type="submit"
          className="w-full bg-teal-500 text-black py-5 rounded font-black uppercase tracking-widest hover:bg-teal-400 transition-all shadow-xl shadow-teal-500/10"
        >
          Calculate
        </button>
      </form>
      
      {bmi !== null && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-center p-8 bg-black border border-teal-500/20 rounded-xl"
        >
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.5em] mb-2 font-black">Current Index</p>
          <p className="text-5xl font-black text-teal-500 italic mb-2 tracking-tighter">{bmi}</p>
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
          <Plus className="text-teal-500" size={20} />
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
    <div className="bg-black text-white selection:bg-teal-500 selection:text-black font-sans leading-relaxed">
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
              scale: useTransform(scrollYProgress, [0, 0.5], [1, 1.2]),
              y: useTransform(scrollYProgress, [0, 0.5], [0, 50])
            }}
            className="relative w-full h-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop" 
              alt="Elite training floor" 
              className="w-full h-full object-cover grayscale-[0.3] contrast-[1.2] brightness-[0.25]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "0.8em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="inline-block bg-teal-500/10 border border-teal-500/30 text-teal-400 px-6 py-2 rounded text-[10px] font-black uppercase mb-12 backdrop-blur-3xl"
            >
              Akure's Premium Fitness Destination
            </motion.span>
            
            <h1 className="text-7xl md:text-[10rem] font-black italic tracking-tighter mb-10 leading-[0.85] uppercase">
              REDEFINE<br />
              <span className="text-teal-500 drop-shadow-[0_0_50px_rgba(20,184,166,0.3)]">YOURSELF.</span>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-xl md:text-3xl text-zinc-500 mb-20 max-w-2xl mx-auto font-medium"
            >
              Join G4 Fitness. Professional strength training, expert wellness, and a community that pushes you to the top.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <a 
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="group relative inline-block bg-teal-500 text-black px-16 py-8 rounded-lg text-lg font-black uppercase tracking-[0.2em] transition-all hover:bg-teal-400"
              >
                Start Your Journey
              </a>
            </motion.div>
          </motion.div>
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
              <div className="w-16 h-[2px] bg-teal-500"></div>
              <span className="text-teal-500 font-black uppercase tracking-[0.5em] text-xs">OUR MISSION</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-[0.9] uppercase">
              More Than <span className="text-teal-500">Just</span><br />A Workout.
            </h2>
            <p className="text-2xl text-zinc-500 font-medium leading-relaxed">
              At G4 Fitness, we believe in calculated results. We've created a sanctuary in Akure where science meets sweat, and goals become reality through professional guidance.
            </p>
            
            <div className="grid grid-cols-2 gap-12 pt-8">
              {[
                { label: "Elite Coaching", icon: UserCheck },
                { label: "Modern Floor", icon: Dumbbell },
                { label: "Wellness Studio", icon: StretchHorizontal },
                { label: "Community", icon: Users },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col gap-4 group">
                  <div className="w-16 h-16 rounded bg-teal-500/5 border border-teal-500/10 flex items-center justify-center text-teal-500 group-hover:bg-teal-500 group-hover:text-black transition-all">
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
            <div className="relative overflow-hidden rounded-xl border border-zinc-900 aspect-[3/4]">
              <img 
                src="https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1200&auto=format&fit=crop" 
                alt="Transformation" 
                className="w-full h-full object-cover grayscale brightness-75 transition-transform duration-[4s] hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black lg:via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 p-10 bg-black/90 backdrop-blur-2xl border border-teal-500/20 rounded-lg">
                <p className="text-5xl font-black italic text-teal-500 tracking-tighter mb-2">1,500+</p>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Lives Transformed</p>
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
              className="text-7xl md:text-[8rem] font-black italic uppercase tracking-tighter text-white"
            >
              The <span className="text-teal-500 text-outline">Arsenal</span>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group p-12 rounded-lg bg-zinc-950 border border-zinc-900 hover:border-teal-500/50 transition-all hover:bg-zinc-900/50"
              >
                <div className="w-16 h-16 bg-teal-500/5 border border-teal-500/10 rounded flex items-center justify-center text-teal-500 mb-10 group-hover:bg-teal-500 group-hover:text-black transition-all">
                  <IconComponent name={service.icon} className="w-8 h-8" />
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
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32">
            <h2 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-none mb-10">
              Your <span className="text-teal-500">Contract.</span>
            </h2>
            <p className="text-2xl text-zinc-500 font-medium max-w-2xl mx-auto">Transparent pricing. No hidden fees. Just pure focus on your progress.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto text-white">
            {MEMBERSHIP_PLANS.map((plan, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative p-12 rounded-xl flex flex-col border-2 transition-all duration-500 ${plan.highlight ? "bg-teal-600 text-white border-teal-500 shadow-2xl shadow-teal-500/20 scale-105 z-10" : "bg-black border-zinc-900"}`}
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
                      <div className={`w-6 h-6 rounded flex items-center justify-center ${plan.highlight ? "bg-black/10 text-black font-black" : "bg-teal-500/10 text-teal-500"}`}>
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
                  className={`w-full py-8 rounded-lg font-black uppercase tracking-[0.3em] text-center transition-all ${plan.highlight ? "bg-black text-white hover:bg-zinc-900" : "bg-teal-500 text-black hover:bg-teal-400"}`}
                >
                  Join the Tribe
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
             <span className="inline-block text-teal-500 font-black uppercase tracking-[0.8em] text-[10px] mb-6">ELITE COACHING</span>
            <h2 className="text-7xl md:text-[9rem] font-black italic uppercase tracking-tighter text-white">
              The <span className="text-teal-500">Masters</span>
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
                <div className="absolute inset-0 border border-teal-500/0 group-hover:border-teal-500/40 transition-all duration-700 m-4 rounded"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-12 translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                  <p className="text-teal-500 font-black text-xs uppercase tracking-[0.5em] mb-4">{trainer.role}</p>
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
      <section className="py-40 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-32 items-center">
          <div className="space-y-12">
            <h2 className="text-7xl font-black italic uppercase tracking-tighter">
              Track Your <br /><span className="text-teal-500 text-outline">Ascent.</span>
            </h2>
            <p className="text-2xl text-zinc-500 font-medium">Data doesn't lie. Use our BMI tool to map your current position and plan your journey to peak performance.</p>
            <BMICalculator />
          </div>

          <div className="space-y-6">
            <h2 className="text-5xl font-black italic uppercase tracking-tighter mb-12">Elite FAQS</h2>
            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <FAQItem key={idx} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. REVIEWS */}
      <section className="py-40 bg-black px-6 border-y border-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-32">
            <h2 className="text-7xl md:text-[9rem] font-black italic uppercase tracking-tighter text-white">
              The <span className="text-teal-500 text-outline">Word</span>
            </h2>
            <div className="flex items-center gap-4 text-teal-500 mt-12 md:mt-0 font-black italic text-2xl">
               <span className="text-white tracking-[0.2em] font-normal not-italic text-sm mr-4 uppercase">RATING</span>
               {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
               <span className="text-white ml-2 text-4xl">4.9/5</span>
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
                  <div className="text-teal-500 mb-8 opacity-20">
                     <Star size={40} fill="currentColor" />
                  </div>
                  <p className="text-2xl font-bold leading-tight italic tracking-tight mb-12">"{review.text}"</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center font-black text-teal-500 text-2xl italic">
                    {review.name[0]}
                  </div>
                  <div>
                    <span className="block font-black uppercase tracking-widest text-sm text-white">{review.name}</span>
                    <span className="text-[10px] text-zinc-600 font-black uppercase tracking-widest mt-1 block">VERIFIED MEMBER</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT */}
      <section id="contact" className="py-40 px-6 bg-black relative">
        <div className="max-w-4xl mx-auto text-center space-y-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
             <span className="text-teal-500 font-black uppercase tracking-[1em] text-[10px]">COMMUNICATIONS</span>
            <h2 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-[0.8]">
              Ready to <span className="text-teal-500">Commence?</span>
            </h2>
            <p className="text-zinc-500 text-2xl font-medium max-w-2xl mx-auto">Visit our hub in Akure or drop us a message to secure your spot today.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="p-12 rounded bg-zinc-950 border border-zinc-900 group">
              <MapPin className="text-teal-500 mb-8" size={32} />
              <h4 className="font-black text-[10px] uppercase tracking-[0.4em] text-zinc-600 mb-6">Location</h4>
              <p className="font-bold text-lg text-white">{BUSINESS_INFO.location}</p>
            </div>

            <div className="p-12 rounded bg-zinc-950 border border-zinc-900 group">
              <Phone className="text-teal-500 mb-8" size={32} />
              <h4 className="font-black text-[10px] uppercase tracking-[0.4em] text-zinc-600 mb-6">Connection</h4>
              <p className="font-bold text-lg text-white">{BUSINESS_INFO.phone}</p>
              <a href={BUSINESS_INFO.whatsappLink} className="text-teal-500 text-[10px] font-black uppercase tracking-widest mt-6 block hover:underline italic">Message via WhatsApp &rarr;</a>
            </div>

            <div className="p-12 rounded bg-zinc-950 border border-zinc-900 group">
              <Clock className="text-teal-500 mb-8" size={32} />
              <h4 className="font-black text-[10px] uppercase tracking-[0.4em] text-zinc-600 mb-6">Active Hours</h4>
              <p className="font-bold text-lg text-white uppercase italic">Daily 07:00 AM – 09:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-40 bg-zinc-950 px-6 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
             <a href="#" className="flex items-center gap-4 group mb-20">
              <div className="w-12 h-12 bg-teal-500 rounded flex items-center justify-center rotate-6 group-hover:rotate-12 transition-transform">
                <Zap className="text-black w-6 h-6" />
              </div>
              <span className="text-4xl font-black tracking-tighter text-white uppercase italic">
                G4 <span className="text-teal-500">FITNESS</span>
              </span>
            </a>
          
          <div className="flex flex-wrap justify-center gap-12 mb-20 text-zinc-500 font-black uppercase tracking-[0.3em] text-[10px]">
             <a href="#" className="hover:text-teal-500 transition-colors">Home</a>
             <a href="#about" className="hover:text-teal-500 transition-colors">About</a>
             <a href="#services" className="hover:text-teal-500 transition-colors">Services</a>
             <a href="#membership" className="hover:text-teal-500 transition-colors">Membership</a>
             <a href="#trainers" className="hover:text-teal-500 transition-colors">Trainers</a>
             <a href="#contact" className="hover:text-teal-500 transition-colors">Contact</a>
          </div>

          <p className="text-zinc-800 text-[10px] font-black uppercase tracking-[1em] text-center">
            &copy; {new Date().getFullYear()} G4 FITNESS CENTER AKURE.<br />
            BUILT FOR THE COMMUNITY.
          </p>
        </div>
      </footer>
    </div>
  );
}

