/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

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
  Plus
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "motion/react";
import { 
  BUSINESS_INFO, 
  SERVICES, 
  MEMBERSHIP_PLANS, 
  TRAINERS, 
  REVIEWS, 
  FAQS, 
  OPENING_HOURS 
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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-md py-4 border-b border-teal-900/30" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform">
            <Dumbbell className="text-black w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
            G4<span className="text-teal-400">Fitness</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-gray-300 hover:text-teal-400 transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <a 
            href={BUSINESS_INFO.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="bg-teal-500 text-black px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-teal-400 transition-all hover:scale-105 active:scale-95"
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
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-teal-900/30 p-8 flex flex-col items-center gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-xl font-bold text-white hover:text-teal-400 transition-colors uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="w-full text-center bg-teal-500 text-black px-6 py-4 rounded-full text-lg font-bold uppercase tracking-wider"
            >
              Join Now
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
    <div className="bg-zinc-900/50 backdrop-blur-xl border border-teal-900/30 p-8 rounded-3xl">
      <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Activity className="text-teal-400" /> BMI Calculator
      </h3>
      <form onSubmit={calculateBMI} className="space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-bold">Weight (kg)</label>
          <input 
            type="number" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-black/50 border border-teal-900/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors"
            placeholder="e.g. 75"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-bold">Height (cm)</label>
          <input 
            type="number" 
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-black/50 border border-teal-900/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors"
            placeholder="e.g. 175"
          />
        </div>
        <button 
          type="submit"
          className="w-full bg-teal-500 text-black py-4 rounded-xl font-black uppercase tracking-widest hover:bg-teal-400 transition-all"
        >
          Calculate
        </button>
      </form>
      
      {bmi !== null && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-8 text-center p-6 bg-teal-500/10 border border-teal-500/20 rounded-2xl"
        >
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-1">Your BMI is</p>
          <p className="text-4xl font-black text-teal-400 mb-2">{bmi}</p>
          <p className={`text-sm font-bold uppercase ${category === "Healthy Weight" ? "text-green-400" : "text-orange-400"}`}>{category}</p>
        </motion.div>
      )}
    </div>
  );
};

interface FAQItemProps {
  key?: React.Key;
  q: string;
  a: string;
}

const FAQItem = ({ q, a }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-zinc-900 rounded-3xl overflow-hidden bg-zinc-900/30">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-8 flex justify-between items-center text-left hover:bg-zinc-900/50 transition-colors"
      >
        <span className="text-lg font-bold uppercase tracking-tight">{q}</span>
        <div className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
          <Plus className="text-teal-400" />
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
        <span className="absolute right-full mr-4 bg-black border border-green-900/30 px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
          Chat with us
        </span>
        <Phone className="w-6 h-6 text-white" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-green-500 rounded-full animate-pulse"></span>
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
              src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2000&auto=format&fit=crop" 
              alt="Nigerian man lifting weights" 
              className="w-full h-full object-cover grayscale-[0.3] contrast-[1.3] brightness-[0.4]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
          {/* Animated Noise/Grain Overlay to simulate video */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "0.3em" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="inline-block bg-teal-500/10 border border-teal-500/30 text-teal-400 px-6 py-2 rounded-full text-[10px] md:text-sm font-black uppercase tracking-[0.3em] mb-10 backdrop-blur-md"
            >
              Akure's Premium Fitness Destination
            </motion.span>
            
            <h1 className="text-7xl md:text-[11rem] font-black italic tracking-tighter mb-10 leading-[0.8] uppercase flex flex-col items-center">
              <motion.span 
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Train <span className="text-teal-400">Hard.</span>
              </motion.span>
              <motion.span 
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="italic text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-500 to-teal-400 bg-[length:200%_auto] animate-gradient-x"
              >
                Transform
              </motion.span>
              <motion.span 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-white drop-shadow-[0_0_30px_rgba(45,212,191,0.3)]"
              >
                Faster.
              </motion.span>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-xl md:text-3xl text-gray-400 mb-16 max-w-3xl mx-auto font-medium"
            >
              Join Akure’s premium fitness destination for strength, weight loss, cardio, and wellness.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col md:flex-row items-center justify-center gap-8"
            >
              <a 
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="group relative w-full md:w-auto overflow-hidden bg-teal-500 text-black px-14 py-6 rounded-full text-lg font-black uppercase tracking-wider transition-all"
              >
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                <span className="relative z-10">Join Membership</span>
              </a>
              <a 
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full md:w-auto bg-white/5 backdrop-blur-2xl border border-white/10 text-white px-14 py-6 rounded-full text-lg font-black uppercase tracking-wider hover:bg-white/10 transition-all border-b-4 border-teal-500/30"
              >
                Chat on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Dynamic HUD lines */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-1/4 left-0 w-32 h-[1px] bg-teal-500"></div>
          <div className="absolute top-1/4 right-0 w-32 h-[1px] bg-teal-500"></div>
          <div className="absolute bottom-1/4 left-0 w-32 h-[1px] bg-teal-500"></div>
          <div className="absolute bottom-1/4 right-0 w-32 h-[1px] bg-teal-500"></div>
        </div>
      </section>

      {/* 2. ABOUT US - Enhanced with Slide Animation */}
      <section id="about" className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "circOut" }}
            className="space-y-10"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-[2px] bg-teal-500"></div>
              <span className="text-teal-500 font-black uppercase tracking-[0.4em] text-xs">The Vision</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-[0.85] uppercase">
              Fueling Your <br /> <span className="text-teal-400 relative">Ambition.<span className="absolute -bottom-2 left-0 w-full h-2 bg-teal-900/50"></span></span>
            </h2>
            <p className="text-2xl text-gray-400 leading-relaxed font-medium">
              G4 Fitness Center is one of Akure’s trusted fitness destinations, helping clients build strength, lose weight, and live healthier lifestyles.
            </p>
            
            <div className="grid grid-cols-2 gap-10 pt-6">
              {[
                { label: "Modern Equipment", icon: Zap },
                { label: "Certified Trainers", icon: UserCheck },
                { label: "Affordable Plans", icon: Scale },
                { label: "Hygienic Space", icon: Activity },
              ].map((item, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-teal-400 group-hover:bg-teal-500 group-hover:text-black transition-all">
                    <item.icon size={24} />
                  </div>
                  <span className="font-black text-xs uppercase tracking-widest">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, rotate: 5, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "anticipate" }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-teal-500/5 blur-[100px] rounded-full"></div>
            <div className="relative overflow-hidden rounded-[3rem] border border-zinc-800 aspect-[4/5] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop" 
                alt="Gym environment" 
                className="w-full h-full object-cover transition-transform duration-[3s] hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-12 left-12 p-8 bg-black/80 backdrop-blur-2xl border border-teal-500/20 rounded-3xl">
                <div className="flex items-center gap-6">
                  <div className="text-6xl font-black text-teal-400 tracking-tighter italic">100+</div>
                  <div className="text-[10px] font-black uppercase tracking-[0.4em] leading-tight text-gray-400">Elite<br />Members<br />Monthly</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section id="services" className="py-32 bg-zinc-950 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-teal-500/30 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9, letterSpacing: "-0.05em" }}
              whileInView={{ opacity: 1, scale: 1, letterSpacing: "0em" }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter"
            >
              World Class <span className="text-teal-400">Services</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-gray-500 mt-6 max-w-xl mx-auto uppercase text-xs tracking-[0.5em] font-black"
            >
              Everything you need to reach your peak potential
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className="group p-10 rounded-[2.5rem] bg-zinc-900/30 border border-zinc-900 hover:border-teal-500/50 transition-all hover:bg-zinc-900 shadow-2xl backdrop-blur-3xl"
              >
                <div className="w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center text-teal-400 mb-8 group-hover:bg-teal-500 group-hover:text-black transition-all group-hover:rotate-12">
                  <IconComponent name={service.icon} className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-medium">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEMBERSHIP PLANS */}
      <section id="membership" className="py-32 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="max-w-2xl"
            >
              <h2 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-none mb-8">
                Ready to <br /><span className="text-teal-400">Commit?</span>
              </h2>
              <p className="text-gray-400 text-2xl font-medium">Choose a plan that fits your lifestyle. Transparent pricing, no hidden fees.</p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">
            {MEMBERSHIP_PLANS.map((plan, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8, ease: "circOut" }}
                whileHover={{ y: -20 }}
                className={`relative p-10 rounded-[3rem] border-2 ${plan.highlight ? "bg-teal-500 text-black border-teal-400 shadow-[0_0_50px_rgba(20,184,166,0.3)]" : "bg-black border-zinc-900 text-white"} flex flex-col group transition-all duration-500`}
              >
                {plan.highlight && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-black uppercase px-6 py-2 rounded-full tracking-[0.3em] shadow-2xl z-10 animate-pulse">
                    Most Popular
                  </div>
                )}
                <div className="mb-10">
                  <h3 className="text-xs font-black uppercase tracking-[0.4em] mb-6 opacity-60">{plan.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-black opacity-60">₦</span>
                    <span className="text-7xl font-black italic tracking-tighter">{plan.price}</span>
                    <span className="text-sm font-black opacity-60">/{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-6 mb-12 flex-grow">
                  {plan.features.map((feature, fidx) => (
                    <div key={fidx} className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-full ${plan.highlight ? "bg-black/10" : "bg-teal-500/10"} flex items-center justify-center`}>
                        <Check size={14} className={plan.highlight ? "text-black" : "text-teal-400"} />
                      </div>
                      <span className="text-sm font-black uppercase tracking-wider opacity-80">{feature}</span>
                    </div>
                  ))}
                </div>

                <a 
                  href={BUSINESS_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full py-6 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-center transition-all ${plan.highlight ? "bg-black text-white hover:bg-zinc-900" : "bg-teal-500 text-black hover:bg-teal-400 shadow-xl shadow-teal-500/20"}`}
                >
                  Join Elite
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRAINERS SECTION */}
      <section id="trainers" className="py-32 bg-zinc-950 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter">
              Meet The <span className="text-teal-400">Pro's</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {TRAINERS.map((trainer, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-[3rem] aspect-[3/4]"
              >
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[1.5s]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-10 translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                  <p className="text-teal-400 font-black text-xs uppercase tracking-[0.4em] mb-4">{trainer.role}</p>
                  <h3 className="text-4xl font-black italic uppercase leading-none">{trainer.name}</h3>
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    whileHover={{ height: "auto", opacity: 1 }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-400 text-sm mt-6 border-t border-zinc-800 pt-6 font-bold uppercase tracking-wider">{trainer.specialty}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BMI CALCULATOR & TRANSFORMATION */}
      <section className="py-24 px-6 bg-black relative overflow-hidden">
        {/* Decorative Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-500/5 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-5xl font-black italic uppercase tracking-tighter mb-8 leading-none">
              Check Your <br /><span className="text-teal-400">Status</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12">Know where you stand. Our BMI tool helps you understand your body mass index and plan your fitness journey accordingly.</p>
            <BMICalculator />
          </div>

          <div className="lg:col-span-7 space-y-12">
            <div>
              <h2 className="text-5xl font-black italic uppercase tracking-tighter mb-8 leading-none">
                Real Results <br /><span className="text-teal-400 line-through decoration-teal-900">Excuses.</span>
              </h2>
              <div className="grid grid-cols-1 gap-8">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group relative rounded-3xl overflow-hidden border border-zinc-800 h-[400px]"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1200&auto=format&fit=crop" 
                    alt="Transformation" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-400 mb-2">Member Transformation</p>
                      <h3 className="text-3xl font-black italic uppercase">12 Weeks Progress</h3>
                    </div>
                    <div className="bg-teal-500 text-black px-6 py-2 rounded-full font-black text-xs uppercase">
                      -15kg Fat / +5kg Muscle
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. REVIEWS */}
      <section className="py-24 bg-zinc-950 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-16">
            <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">
              The <span className="text-teal-400">Talk</span>
            </h2>
            <div className="flex items-center gap-2 mt-4 text-teal-400">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <span className="ml-2 font-black text-white italic">4.9/5 RATING</span>
            </div>
          </div>

          <div className="flex gap-6 animate-scroll-mobile md:animate-none overflow-x-auto pb-8 scrollbar-hide md:grid md:grid-cols-3">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={idx}
                className="min-w-[300px] p-10 rounded-[2.5rem] bg-zinc-900 border border-zinc-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-teal-500 mb-6">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-xl font-medium leading-relaxed italic">"{review.text}"</p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-emerald-600 rounded-full flex items-center justify-center font-black text-black">
                    {review.name[0]}
                  </div>
                  <span className="font-black uppercase tracking-widest text-sm">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GALLERY SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-center mb-16">
            Elite <span className="text-teal-400">Lounge</span>
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[
              "https://images.unsplash.com/photo-1574673402454-04104d805f42?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1623874514711-0f321325f318?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?q=80&w=800&auto=format&fit=crop",
            ].map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className={`${idx % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""} relative group rounded-3xl overflow-hidden aspect-square h-full`}
              >
                <img 
                  src={img} 
                  alt="Gallery" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-teal-500/10 group-hover:bg-transparent transition-colors"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-24 bg-zinc-950 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-center mb-16">
            Got <span className="text-teal-400">Questions?</span>
          </h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <FAQItem key={idx} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 border-t border-zinc-900 relative overflow-hidden">
        {/* Cinematic background accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-500/5 blur-[150px] rounded-full pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none">
              Reach <span className="text-teal-400">Out.</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">Stop by our center or drop us a message. We're ready when you are.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:border-teal-500/30 transition-all text-center"
            >
              <div className="w-14 h-14 bg-teal-500/10 rounded-2xl flex items-center justify-center text-teal-400 mx-auto mb-6">
                <MapPin size={24} />
              </div>
              <h4 className="font-black text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">Location</h4>
              <p className="font-bold text-lg">{BUSINESS_INFO.location}</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:border-teal-500/30 transition-all text-center"
            >
              <div className="w-14 h-14 bg-teal-500/10 rounded-2xl flex items-center justify-center text-teal-400 mx-auto mb-6">
                <Phone size={24} />
              </div>
              <h4 className="font-black text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">Phone / WhatsApp</h4>
              <p className="font-bold text-lg">{BUSINESS_INFO.phone}</p>
              <a href={BUSINESS_INFO.whatsappLink} className="text-teal-400 text-xs font-black uppercase tracking-widest mt-2 block hover:underline">Chat Now &rarr;</a>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:border-teal-500/30 transition-all text-center"
            >
              <div className="w-14 h-14 bg-teal-500/10 rounded-2xl flex items-center justify-center text-teal-400 mx-auto mb-6">
                <Clock size={24} />
              </div>
              <h4 className="font-black text-xs uppercase tracking-[0.2em] text-gray-500 mb-3">Business Hours</h4>
              <p className="font-bold text-lg">Mon–Fri: 07am–09pm</p>
              <p className="text-sm font-bold opacity-60">Sat: 08am–09pm | Sun: Closed</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="pt-12"
          >
            <a 
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="bg-teal-500 text-black px-16 py-6 rounded-full text-xl font-black uppercase tracking-widest hover:bg-teal-400 transition-all hover:scale-110 inline-block shadow-2xl shadow-teal-500/40"
            >
              Start Your Journey Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 bg-zinc-950 px-6 border-t border-zinc-900 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center gap-8 mb-12">
             <a href="#" className="flex items-center gap-2 group">
              <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform">
                <Dumbbell className="text-black w-7 h-7" />
              </div>
              <span className="text-4xl font-black tracking-tighter text-white uppercase italic">
                G4<span className="text-teal-400">Fitness</span>
              </span>
            </a>
            <div className="flex gap-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-gray-400 hover:text-teal-400 hover:bg-zinc-800 transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 mb-12 text-gray-500 font-black uppercase tracking-[0.2em] text-xs">
            <a href="#" className="hover:text-white">Home</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#about" className="hover:text-white">About Us</a>
            <a href="#membership" className="hover:text-white">Plans</a>
            <a href="#contact" className="hover:text-white">Contact</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
          </div>

          <p className="text-zinc-600 text-xs font-bold uppercase tracking-[0.3em]">&copy; {new Date().getFullYear()} G4 Fitness Center. Built for the elite.</p>
        </div>
      </footer>
    </div>
  );
}
