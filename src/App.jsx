import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Gamepad2, 
  Cpu, 
  Monitor, 
  Headset, 
  Coffee, 
  Zap, 
  Star, 
  MapPin, 
  Phone, 
  Instagram, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X, 
  MousePointer2,
  Trophy
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

// --- Constants ---
const BUSINESS_NAME = "Infinity Gaming Cafe";
const LOCATION = "203 Antilia Anant, Ankur Rd, ISRO Colony, Shastrinagar, Naranpura, Ahmedabad, 380063";
const PHONE = "7383922035";
const INSTAGRAM = "http://instagram.com/infinity_gamingcafe/";

const HERO_IMAGE = "/hero.png";
const PC_SETUP_IMAGE = "/pc.png";
const PS5_IMAGE = "/ps5.png";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['hero', 'about', 'services', 'pricing', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Pricing', href: '#pricing', id: 'pricing' },
    { name: 'Location', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'backdrop-blur-md bg-black/70 border-b border-white/10 py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20 group-hover:scale-110 transition-transform">
            <Gamepad2 className="text-white w-6 h-6" />
          </div>
          <span className="text-xl md:text-2xl font-bold tracking-tighter">INFINITY<span className="text-brand-primary">GAMING</span></span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-brand-primary ${activeSection === link.id ? 'text-brand-primary' : 'text-gray-300'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`tel:+91${PHONE}`}
            className="bg-brand-primary hover:bg-brand-primary/90 text-white px-6 py-2 rounded-full text-sm font-bold transition-all hover:shadow-lg hover:shadow-brand-primary/30 active:scale-95"
          >
            Book a Rig
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-semibold ${activeSection === link.id ? 'text-brand-primary' : 'text-white'}`}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={`tel:+91${PHONE}`}
                className="bg-brand-primary text-white text-center py-4 rounded-xl font-bold mt-2"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-40 md:pb-32">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="grain-overlay opacity-[0.08]"></div>
        <img 
          src={HERO_IMAGE} 
          alt="Infinity Gaming Lounge" 
          className="w-full h-full object-cover grayscale-[0.2] brightness-50"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full mb-6 md:mb-8"
        >
          <Zap className="w-4 h-4 text-brand-primary" fill="currentColor" />
          <span className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-white/90 text-center">The Ultimate Ahmedabad Gaming Hub</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl sm:text-6xl md:text-9xl font-bold tracking-tight mb-4 md:mb-6 leading-[1]"
        >
          Gaming Without <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent italic">Limits.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-300 text-sm sm:text-lg md:text-2xl max-w-2xl mx-auto mb-8 md:mb-10 font-medium px-4 opacity-90"
        >
          Experience pro-grade hardware, ultra-fast fiber, and the most vibrant gaming community in Ahmedabad.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
        >
          <motion.a 
            href="#pricing"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full max-w-[280px] sm:w-auto bg-brand-primary hover:bg-brand-primary/90 text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full font-bold text-base md:text-lg shadow-xl shadow-brand-primary/40 transition-all flex items-center justify-center gap-2"
          >
            Explore Rigs <ChevronRight size={18} />
          </motion.a>
          <motion.a 
            href="#services"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full max-w-[280px] sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md px-8 md:px-10 py-3.5 md:py-4 rounded-full font-bold text-base md:text-lg transition-all"
          >
            Our Services
          </motion.a>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 w-full bg-black/80 backdrop-blur-xl border-t border-white/10 py-6 md:py-8 z-20">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { label: 'High-End PCs', value: '30+' },
            { label: 'PS5 Lounges', value: '4' },
            { label: 'Fiber Speed', value: '1 Gbps' },
            { label: 'Happy Gamers', value: '10k+' }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + (i * 0.1) }}
              className="text-center"
            >
              <div className="text-xl md:text-4xl font-extrabold text-white mb-0.5 tracking-tight">{stat.value}</div>
              <div className="text-gray-500 text-[10px] md:text-sm uppercase tracking-widest font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-brand-primary rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => (prev < 100 ? prev + 1 : prev));
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-16 md:py-24 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img src={PC_SETUP_IMAGE} alt="High end gaming PC" className="w-full h-auto" loading="lazy" />
            </div>
            {/* Accent decorations */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-primary/20 blur-3xl rounded-full z-0"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-secondary/20 blur-3xl rounded-full z-0"></div>
            
            <div className="absolute bottom-6 right-6 bg-brand-card/90 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/10 z-20">
              <div className="text-3xl sm:text-4xl font-bold text-brand-primary">{count}%</div>
              <div className="text-[10px] sm:text-sm font-bold text-gray-300 uppercase tracking-wider">Immersive Experience</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-8">
              Where Ahmedabad's <br />
              <span className="text-brand-primary italic">Champions</span> Rise.
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              At Infinity Gaming Cafe, we don't just provide a seat; we provide an arena. Founded in the heart of Naranpura, our mission is to deliver the absolute best hardware and environment for casual and professional gamers alike.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {[
                { icon: <Cpu className="text-brand-primary" />, title: "RTX Driven", desc: "Latest NVIDIA graphics for 240Hz+ gaming." },
                { icon: <Monitor className="text-brand-secondary" />, title: "Low Latency", desc: "Fiber-optic internet with dedicated lines." },
                { icon: <Trophy className="text-brand-accent" />, title: "Tournaments", desc: "Regular local and state-level events." },
                { icon: <Headset className="text-brand-primary" />, title: "Pro Gear", desc: "Premium mechanical keyboards & mice." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 md:gap-8 py-6 border-t border-white/5">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] w-full md:w-auto mb-2 md:mb-0">Trusted By</span>
              <div className="flex gap-6 md:gap-8 items-center grayscale opacity-50 flex-wrap">
                <div className="font-black text-lg md:text-xl italic tracking-tighter">ASUS</div>
                <div className="font-black text-lg md:text-xl italic tracking-tighter">RAZER</div>
                <div className="font-black text-lg md:text-xl italic tracking-tighter">NVIDIA</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "PC Gaming Arena",
      desc: "Experience high-fidelity gaming on RTX-powered rigs with 240Hz monitors.",
      icon: <Monitor className="w-8 h-8" />,
      tags: ["RTX 4070", "240Hz", "Pro Gear"],
      image: PC_SETUP_IMAGE,
      featured: true
    },
    {
      title: "PS5 Lounge",
      desc: "Relax on luxury sofas and enjoy the latest exclusives on 65\" 4K OLED TVs.",
      icon: <Gamepad2 className="w-8 h-8" />,
      tags: ["4K OLED", "DualSense", "Luxury Sofa"],
      image: PS5_IMAGE,
      featured: false
    },
    {
      title: "Cafe & Snacks",
      desc: "Refuel with our curated menu of snacks, energy drinks, and gourmet coffee.",
      icon: <Coffee className="w-8 h-8" />,
      tags: ["Hot Drinks", "Energy", "Quick Bites"],
      image: HERO_IMAGE,
      featured: false
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-black">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block"
          >
            Our Offerings
          </motion.span>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">The <span className="italic">Pro</span> Suite</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative bg-brand-card border border-white/10 rounded-2xl overflow-hidden group ${service.featured ? 'ring-2 ring-brand-primary/50 shadow-2xl shadow-brand-primary/10' : ''}`}
            >
              {service.featured && (
                <div className="absolute top-4 right-4 bg-brand-primary text-white text-[10px] font-black uppercase px-3 py-1 rounded-full z-20">
                  Most Popular
                </div>
              )}
              
              <div className="h-48 overflow-hidden relative">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-card to-transparent"></div>
              </div>

              <div className="p-8">
                <div className="w-14 h-14 bg-brand-primary/10 text-brand-primary rounded-xl flex items-center justify-center mb-6 border border-brand-primary/20">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6 line-clamp-2">{service.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase bg-white/5 border border-white/10 px-2 py-1 rounded-md text-gray-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const tiers = [
    {
      name: "Casual",
      price: "₹80",
      unit: "per hour",
      features: ["Standard Gaming Rig", "RTX 30 Series", "144Hz Monitor", "Fiber Internet"],
      cta: "Join Now",
      featured: false
    },
    {
      name: "Pro Gamer",
      price: "₹120",
      unit: "per hour",
      features: ["Ultimate Gaming Rig", "RTX 40 Series", "240Hz Monitor", "Mechanical Keyboard", "High-Precision Mouse"],
      cta: "Go Pro",
      featured: true
    },
    {
      name: "PS5 Lounge",
      price: "₹150",
      unit: "per hour",
      features: ["Private Lounge Section", "Playstation 5 Console", "65\" 4K OLED TV", "Two Controllers", "Luxury Recliner"],
      cta: "Book Lounge",
      featured: false
    }
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 bg-brand-dark">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-4">Pricing That <span className="italic">Wins.</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto">Choose your rig. Conquer your game. No hidden fees.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-6 md:p-8 rounded-3xl border ${tier.featured ? 'bg-gradient-to-b from-brand-primary/20 to-brand-dark border-brand-primary shadow-2xl md:scale-105 z-10' : 'bg-brand-card border-white/5'}`}
            >
              <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-black">{tier.price}</span>
                <span className="text-gray-400 text-sm">{tier.unit}</span>
              </div>
              
              <ul className="space-y-4 mb-10">
                {tier.features.map(feat => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={18} className="text-brand-primary mt-0.5 flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-4 rounded-xl font-bold transition-all ${tier.featured ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/30' : 'bg-white/10 hover:bg-white/20 text-white'}`}
              >
                {tier.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const reviews = [
    { name: "Rahul S.", rating: 5, text: "Best gaming cafe in Ahmedabad! The FPS is smooth as butter and the vibe is unmatched.", role: "Competitive Player" },
    { name: "Meet Patel", rating: 5, text: "The PS5 lounge is luxury. Perfect place to hang out with friends on weekends.", role: "Casual Gamer" },
    { name: "Zoya K.", rating: 5, text: "Great hardware and very helpful staff. The internet speed is actually insane.", role: "Streamer" }
  ];

  return (
    <section className="py-16 md:py-24 bg-black">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center md:text-left">
          <div>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-4">Don't Just Take <br /> Our <span className="italic">Word</span> For It.</h2>
            <p className="text-gray-400">Join the thousands of happy gamers at Infinity.</p>
          </div>
          <div className="bg-brand-card border border-white/10 p-6 rounded-2xl flex items-center gap-4">
            <div className="text-3xl font-black text-brand-primary">4.9</div>
            <div>
              <div className="flex text-yellow-500 mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <div className="text-xs text-gray-400 font-bold uppercase tracking-tighter">Google Rating (500+ Reviews)</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-brand-card p-8 rounded-2xl border border-white/5"
            >
              <div className="flex text-yellow-500 mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-gray-300 italic mb-8 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-full flex items-center justify-center font-bold text-white uppercase">
                  {review.name[0]}
                </div>
                <div>
                  <div className="font-bold text-white">{review.name}</div>
                  <div className="text-xs text-gray-500 font-bold uppercase">{review.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-brand-dark">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-8">Visit the <span className="italic">Arena.</span></h2>
            <div className="space-y-8 mb-12">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 uppercase tracking-widest text-gray-400 text-xs">Our Location</h4>
                  <p className="text-white text-lg font-medium leading-relaxed">{LOCATION}</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-brand-secondary/10 rounded-2xl flex items-center justify-center text-brand-secondary shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 uppercase tracking-widest text-gray-400 text-xs">Call Us</h4>
                  <a href={`tel:+91${PHONE}`} className="text-white text-2xl font-bold hover:text-brand-secondary transition-colors">+91 {PHONE}</a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-brand-accent/10 rounded-2xl flex items-center justify-center text-brand-accent shrink-0">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 uppercase tracking-widest text-gray-400 text-xs">Hours</h4>
                  <p className="text-white text-lg font-medium">10:00 AM — 11:00 PM (Daily)</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <motion.a 
                href={INSTAGRAM}
                whileHover={{ scale: 1.1, y: -4 }}
                className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white hover:bg-brand-primary transition-all"
              >
                <Instagram size={24} />
              </motion.a>
              <motion.a 
                href={`https://wa.me/91${PHONE}`}
                whileHover={{ scale: 1.1, y: -4 }}
                className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white hover:bg-green-500 transition-all"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.011 2c-5.506 0-9.989 4.483-9.989 9.989 0 1.761.462 3.474 1.336 4.988l-1.419 5.184 5.305-1.391c1.467.8 3.12 1.221 4.798 1.221h.004c5.505 0 9.989-4.483 9.989-9.989 0-2.664-1.037-5.168-2.924-7.054s-4.391-2.948-7.1-2.948zm5.938 14.15c-.26.733-1.488 1.341-2.046 1.424-.524.078-1.205.144-3.504-.805-2.941-1.214-4.839-4.2-4.986-4.396-.147-.196-1.197-1.593-1.197-3.04s.758-2.158 1.028-2.433c.27-.275.589-.344.785-.344.196 0 .393.001.564.01.18.009.421-.068.66.505.26.623.884 2.158.96 2.315.076.157.127.34.022.551-.105.21-.157.34-.312.522-.155.181-.326.404-.464.542-.154.154-.316.322-.136.63.18.307.8 1.321 1.714 2.134.914.813 1.686 1.066 2.029 1.209.344.144.543.12.745-.11.202-.23.859-.998 1.09-1.342.23-.344.46-.288.77-.172s1.957.923 2.296 1.09c.338.167.564.246.646.386.082.139.082.81-.178 1.543z"/></svg>
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-card p-10 rounded-3xl border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 blur-3xl rounded-full"></div>
            
            <h3 className="text-2xl font-bold mb-8">Send a Message</h3>
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                  <input type="text" placeholder="Rahul Sharma" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-primary transition-colors text-white" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Phone</label>
                  <input type="tel" placeholder="+91 00000 00000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-primary transition-colors text-white" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email</label>
                <input type="email" placeholder="rahul@example.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-primary transition-colors text-white" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Message</label>
                <textarea rows="4" placeholder="How can we help you?" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-primary transition-colors text-white resize-none"></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-brand-primary/20"
              >
                Launch Message
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black py-16 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#hero" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                <Gamepad2 className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tighter uppercase">Infinity Gaming</span>
            </a>
            <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
              Ahmedabad's premier gaming destination. High-end hardware, elite fiber, and a community of champions. Elevate your game to infinity.
            </p>
            <div className="flex gap-4">
              <a href={INSTAGRAM} className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Phone size={20} /></a>
              <a href={`https://wa.me/91${PHONE}`} className="text-gray-400 hover:text-white transition-colors"><Zap size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#hero" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Home</a></li>
              <li><a href="#about" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Our Story</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Services</a></li>
              <li><a href="#pricing" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Contact Info</h4>
            <ul className="space-y-4">
              <li className="text-gray-500 text-sm flex gap-3"><MapPin size={16} className="shrink-0 text-brand-primary" /> {LOCATION}</li>
              <li className="text-gray-500 text-sm flex gap-3"><Phone size={16} className="shrink-0 text-brand-primary" /> +91 {PHONE}</li>
              <li className="text-gray-500 text-sm flex gap-3"><Clock size={16} className="shrink-0 text-brand-primary" /> 10 AM - 11 PM Daily</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs font-medium">© 2026 {BUSINESS_NAME}. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-xs font-medium uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-xs font-medium uppercase tracking-widest">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="bg-black text-white font-sans selection:bg-brand-primary selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Services />
        <div className="section-divider" />
        <Pricing />
        <div className="section-divider" />
        <SocialProof />
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
      
      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-40 bg-brand-primary text-white p-3 rounded-full shadow-2xl hover:bg-brand-primary/80 transition-all border border-white/10"
      >
        <ChevronRight className="-rotate-90" size={24} />
      </motion.button>
      <Analytics />
    </div>
  );
}
