/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, Star, ArrowRight, Utensils, Award, Clock, ChevronRight, X, 
  CheckCircle2, ShoppingBag, LogIn, LogOut, Settings, Trash2, Package, MessageSquare
} from 'lucide-react';
import { auth, db, signInWithGoogle, serverTimestamp, handleFirestoreError, OperationType } from './lib/firebase';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, deleteDoc, getDocFromCache, getDocFromServer } from 'firebase/firestore';

interface SidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const SidePanel = ({ isOpen, onClose, title, children }: SidePanelProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-brand-bg shadow-2xl z-[101] border-l border-brand-border flex flex-col"
          >
            <div className="flex justify-between items-center p-8 border-b border-brand-border">
              <h2 className="text-3xl font-serif font-bold text-brand-text-dark">{title}</h2>
              <button onClick={onClose} className="p-2 hover:bg-brand-light-accent rounded-full text-brand-muted transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ onOpenGetStarted, onOpenAdmin, user }: { onOpenGetStarted: () => void; onOpenAdmin: () => void; user: User | null }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
              <div className="w-4 h-2 bg-brand-bg rounded-t-full"></div>
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight text-brand-text-dark">
              PLATE <span className="text-brand-primary">HERITAGE</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-10 text-sm font-medium text-brand-muted">
            <a href="#features" className="hover:text-brand-primary transition-colors">Features</a>
            <a href="#pricing" className="hover:text-brand-primary transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-brand-primary transition-colors">Testimonials</a>
            <a href="#contact" className="hover:text-brand-primary transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
               <button 
                 onClick={onOpenAdmin}
                 className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-brand-primary text-white rounded-full text-sm font-semibold hover:bg-brand-primary/90 transition-all shadow-sm uppercase tracking-wider"
               >
                 <Settings className="w-4 h-4" /> Admin
               </button>
            ) : (
               <button 
                 onClick={() => signInWithGoogle()}
                 className="hidden lg:flex items-center gap-2 px-6 py-2.5 border-2 border-brand-border text-brand-text-dark rounded-full text-sm font-semibold hover:bg-brand-light-accent transition-all uppercase tracking-wider"
               >
                 <LogIn className="w-4 h-4" /> Admin Login
               </button>
            )}
            <button 
              onClick={onOpenGetStarted}
              className="hidden sm:block px-6 py-2.5 bg-brand-primary text-white rounded-full text-sm font-semibold hover:bg-brand-primary/90 transition-all shadow-sm uppercase tracking-wider"
            >
              Get Started
            </button>
            <button className="md:hidden p-2 text-brand-text-dark">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ onOpenOrder, onOpenMenu }: { onOpenOrder: () => void; onOpenMenu: () => void }) => {
  return (
    <section className="relative pt-24 pb-20 lg:pt-36 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          <div className="lg:col-span-6 z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light-accent text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-6 border border-brand-border/50">
                The Royal Biryani of Persia
              </div>
              <h1 className="text-6xl lg:text-8xl font-serif font-bold leading-[0.9] text-brand-primary mb-6">
                A Taste<br />of Secret<br /><span className="text-brand-secondary">Heritage.</span>
              </h1>
              <p className="text-lg text-brand-muted max-w-md mb-10 leading-relaxed font-medium">
                Rediscover the 2,000-year-old secret recipe from the lost kingdom of Behrouz. Every pot is a celebration of spices, saffron, and slow-cooked perfection.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <button 
                  onClick={onOpenOrder}
                  className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-white rounded-2xl font-bold text-lg shadow-lg shadow-brand-primary/20 flex items-center justify-center gap-2"
                >
                  Order Your Pot Now <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={onOpenMenu}
                  className="w-full sm:w-auto px-8 py-4 border-2 border-brand-border text-brand-text-dark rounded-2xl font-bold text-lg hover:bg-white transition-colors flex items-center justify-center gap-2"
                >
                  View Menu
                </button>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6 mt-16 lg:mt-0 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square max-w-[500px] mx-auto"
            >
              <div className="absolute inset-0 bg-brand-primary/5 rounded-full blur-3xl animate-pulse" />
              <div className="relative w-full h-full rounded-full border-[1.5px] border-brand-border p-6 flex items-center justify-center">
                <div className="w-full h-full rounded-full overflow-hidden border-[12px] border-white shadow-2xl relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=1200"
                    alt="Royal Biryani Masterpiece"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/40 to-transparent opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center p-6 backdrop-blur-[2px]">
                       <div className="text-xs uppercase tracking-[0.3em] font-bold mb-2 text-brand-accent">Truly Authentic</div>
                       <h3 className="text-5xl font-serif font-bold leading-tight">The Royal<br/>Handi</h3>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-xl border border-brand-light-accent flex items-center gap-3 z-20"
              >
                <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center text-xl">
                  ✨
                </div>
                <div>
                  <div className="text-xs font-bold text-brand-text-dark">Saffron Infused</div>
                  <div className="text-[10px] text-brand-primary">Premium Quality</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="py-16 border-y border-brand-border/30 bg-brand-light-accent/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="text-center lg:text-left shrink-0">
            <div className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.4em] mb-2">Recognized Excellence</div>
            <div className="flex items-center gap-1 justify-center lg:justify-start">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-brand-secondary text-brand-secondary" />)}
              <span className="text-sm font-bold ml-3 text-brand-text-dark tracking-tight">4.9/5 RATING</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8 opacity-20 filter grayscale contrast-125">
             <div className="font-serif text-2xl font-bold tracking-tighter">Gourmet Digest</div>
             <div className="font-serif text-2xl font-black italic">The Foodie Times</div>
             <div className="font-serif text-2xl font-bold underline decoration-brand-primary underline-offset-8">Cuisine Elite</div>
             <div className="font-serif text-2xl font-bold uppercase tracking-[0.2em]">Epicurean</div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface FeatureCardProps {
  title: string;
  desc: string;
  icon: React.ReactNode;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, desc, icon, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    className="p-10 rounded-[2.5rem] bg-white border border-brand-border shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all group"
  >
    <div className="w-16 h-16 rounded-2xl bg-brand-light-accent flex items-center justify-center text-brand-primary mb-8 group-hover:scale-110 transition-transform duration-500">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4 text-brand-text-dark">{title}</h3>
    <p className="text-brand-muted leading-relaxed font-medium">{desc}</p>
  </motion.div>
);

const HeritageGallery = () => {
  const items = [
    { 
      title: "Mutton Hyderabadi", 
      price: "₹649", 
      img: "https://images.unsplash.com/photo-1563379091339-03b17af4a4f8?auto=format&fit=crop&q=80&w=1200",
      desc: "Slow-cooked goat meat with 21 secret spices"
    },
    { 
      title: "Chicken Lucknowi", 
      price: "₹549", 
      img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=1200",
      desc: "Fragrant Awadhi spices with succulent chicken"
    },
    { 
      title: "Galouti Kebabs", 
      price: "₹389", 
      img: "https://images.unsplash.com/photo-1603894544372-2079f835b6c0?auto=format&fit=crop&q=80&w=1200",
      desc: "Melt-in-mouth patties served with mint chutney"
    }
  ];

  return (
    <section className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <div className="text-xs font-bold text-brand-primary uppercase tracking-[0.3em] mb-4">Chef's Heritage Collection</div>
            <h2 className="text-5xl lg:text-7xl font-serif font-bold text-brand-primary">Crafted for the <span className="text-brand-secondary">Royal</span> Palette.</h2>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} className="hidden md:block">
            <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-4 text-right">View Full Collection</div>
            <div className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center text-brand-primary">
              <ArrowRight className="w-5 h-5" />
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] mb-6">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <div className="text-white">
                    <div className="text-xs uppercase tracking-widest text-brand-accent font-bold mb-1">Legacy Flavor</div>
                    <h3 className="text-3xl font-serif font-bold mb-2">{item.title}</h3>
                    <p className="text-sm opacity-80 font-medium">{item.desc}</p>
                  </div>
                </div>
                <div className="absolute top-6 right-6 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white font-bold border border-white/30">
                  {item.price}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "Hand-Picked Spices",
      desc: "Sourced directly from the artisanal spice markets of Kerala and Kashmir for unmatched aroma.",
      icon: <Star className="w-8 h-8" />
    },
    {
      title: "Natural Clay Dum",
      desc: "Slow-cooked for hours in individual clay pots to preserve the delicate balance of layered moisture.",
      icon: <Utensils className="w-8 h-8" />
    },
    {
      title: "2,000 Year Legacy",
      desc: "Following the exact proportions and techniques of the ancient royal chefs of Behrouz.",
      icon: <Award className="w-8 h-8" />
    }
  ];

  return (
    <section id="features" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="text-xs font-bold text-brand-primary uppercase tracking-[0.4em] mb-4">The Pillars of Perfection</div>
          <h2 className="text-5xl lg:text-6xl font-bold mb-4 text-brand-text-dark">The Anatomy of <span className="italic font-serif">Dum</span></h2>
          <p className="text-brand-muted text-lg leading-relaxed font-medium">Science meets tradition in our kitchen, where time is the most important ingredient.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <FeatureCard 
              key={f.title} 
              title={f.title}
              desc={f.desc}
              icon={f.icon}
              index={i} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = ({ onOpenOrder }: { onOpenOrder: () => void }) => {
  const plans = [
    {
      name: "Heritage Choice",
      price: "₹549",
      subtitle: "Perfect for One",
      features: ["Authentic Clay Pot", "Portion: 1/2 Kg", "Refreshing Raita", "Signature Mirchi Ka Salan"],
      popular: false
    },
    {
      name: "Royal Feast",
      price: "₹999",
      subtitle: "Shared by Two",
      features: ["Two Clay Pots", "Portion: 1 Kg", "Unlimited Raita & Salan", "Saffron Phirni Dessert"],
      popular: true
    },
    {
      name: "Empire Gathering",
      price: "₹1899",
      subtitle: "For the Family",
      features: ["Four Clay Pots", "Portion: 2 Kg", "Full Accompaniments", "Chef's Kebab Platter"],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-brand-bg/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 bg-brand-light-accent text-brand-primary text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
            Pricing Plans
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Choose Your <span className="italic font-serif">Handi</span></h2>
          <p className="text-brand-muted">Simple, transparent pricing for royalty. No hidden costs, just pure flavor.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`p-10 rounded-[3rem] border-2 ${plan.popular ? 'border-brand-primary bg-white shadow-xl scale-105 z-10' : 'border-brand-border bg-white/40'}`}
            >
              {plan.popular && (
                <div className="bg-brand-primary text-white text-[10px] font-bold uppercase tracking-[0.2em] py-1 px-4 rounded-full w-fit mb-6">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-1 text-brand-text-dark">{plan.name}</h3>
              <p className="text-brand-muted text-sm mb-6">{plan.subtitle}</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-serif font-bold text-brand-primary">{plan.price}</span>
                <span className="text-brand-muted font-medium">/ order</span>
              </div>
              <ul className="space-y-4 mb-10">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-brand-text-dark font-medium">
                    <CheckCircle2 className="w-5 h-5 text-brand-secondary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button 
                onClick={onOpenOrder}
                className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.popular ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' : 'bg-brand-light-accent text-brand-primary hover:bg-brand-primary hover:text-white'}`}
              >
                Order {plan.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = ({ onOpenFeedback }: { onOpenFeedback: () => void }) => {
  const reviews = [
    {
      name: "Chef Vikram",
      role: "Maitresse de Cuisine",
      text: "The aroma that hits you when you break the clay seal is religious. Authentic, slow-cooked excellence.",
      rating: 5
    },
    {
      name: "Ananya Iyer",
      role: "Food Critic, Gourmet Times",
      text: "Royal Handi has mastered the art of Dum. Every grain of rice tells a story of tradition.",
      rating: 5
    },
    {
      name: "Raghav Goel",
      role: "Elite Patron",
      text: "Best biryani I've ever had. Period. The clay pot makes all the difference in the world.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-4">
            <div className="inline-block px-3 py-1 bg-brand-light-accent text-brand-primary text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
              Testimonials
            </div>
            <h2 className="text-5xl font-bold mb-6">What the <span className="italic font-serif">World</span> Says</h2>
            <p className="text-brand-muted text-lg leading-relaxed mb-8">
              Join thousands of satisfied biryani connoisseurs who have experienced the magic of our traditional clay pots.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-brand-border" />
                ))}
              </div>
              <div className="text-sm font-bold text-brand-text-dark">
                +15k Real Reviews
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-8 grid md:grid-cols-2 gap-6 relative">
            <div className="space-y-6">
              {reviews.slice(0, 2).map((r, i) => (
                <motion.div
                  key={r.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-[2rem] bg-brand-bg border border-brand-border shadow-sm"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent" />)}
                  </div>
                  <p className="text-lg text-brand-text-dark font-serif italic mb-6 leading-relaxed">"{r.text}"</p>
                  <div>
                    <h4 className="font-bold text-brand-text-dark">{r.name}</h4>
                    <p className="text-xs text-brand-muted uppercase tracking-widest">{r.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="md:pt-12 space-y-6">
              {reviews.slice(2, 3).map((r, i) => (
                <motion.div
                  key={r.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="p-8 rounded-[2rem] bg-brand-bg border border-brand-border shadow-sm"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent" />)}
                  </div>
                  <p className="text-lg text-brand-text-dark font-serif italic mb-6 leading-relaxed">"{r.text}"</p>
                  <div>
                    <h4 className="font-bold text-brand-text-dark">{r.name}</h4>
                    <p className="text-xs text-brand-muted uppercase tracking-widest">{r.role}</p>
                  </div>
                </motion.div>
              ))}
              <div className="p-8 rounded-[2rem] bg-brand-primary text-white text-center">
                <h4 className="text-2xl font-serif italic mb-4">Share Your Story</h4>
                <p className="text-white/70 text-sm mb-6">Enjoyed your pot? We'd love to hear from you.</p>
                <button 
                  onClick={onOpenFeedback}
                  className="w-full py-3 bg-white text-brand-primary rounded-xl font-bold hover:scale-105 transition-transform"
                >
                  Write a Review
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  useEffect(() => {
    const testConnection = async () => {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error) {
        // Silently fail as this is just a connectivity check for the platform
      }
    };
    testConnection();
  }, []);
  const [activePanel, setActivePanel] = useState<'menu' | 'order' | 'signup' | 'admin' | 'feedback' | null>(null);
  const [orderStep, setOrderStep] = useState<'selection' | 'success'>('selection');
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [loadingFeedback, setLoadingFeedback] = useState(false);

  const [formData, setFormData] = useState({
    variety: '',
    quantity: 1,
    portion: 'Standard (1 Kg)',
    address: ''
  });

  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    rating: 5,
    comment: ''
  });

  const menuSections = {
    "Royal Biryani": [
      { name: "Royal Hyderabadi Mutton", price: 649, desc: "Tender goat meat layered with saffron long-grain basmati rice." },
      { name: "Signature Awadhi Chicken", price: 549, desc: "Dum-style chicken biryani with aromatic Lucknowi spices." },
      { name: "Garden Fresh Veg Handi", price: 449, desc: "Medley of seasonal vegetables and cottage cheese in a clay pot." },
    ],
    "Heritage Kebabs": [
      { name: "Galouti Kebab", price: 389, desc: "Melt-in-mouth smoked lamb patties infused with 15 secret spices." },
      { name: "Zaffrani Paneer Tikka", price: 329, desc: "Hand-crafted cottage cheese cubes marinated in saffron yogurt." },
    ],
    "Traditional Sides": [
      { name: "Double Ka Meetha", price: 189, desc: "Exquisite bread pudding with pure saffron and reduced milk." },
      { name: "Saffron Phirni", price: 169, desc: "Creamy rice flour pudding served in tiny earthen bowls." },
    ]
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user && activePanel === 'admin') {
      setLoadingOrders(true);
      setLoadingFeedback(true);
      
      const qOrders = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      const unsubOrders = onSnapshot(qOrders, (snapshot) => {
        const o = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setOrders(o);
        setLoadingOrders(false);
      }, (err) => {
        handleFirestoreError(err, OperationType.LIST, 'orders');
      });

      const qFeedback = query(collection(db, 'feedback'), orderBy('createdAt', 'desc'));
      const unsubFeedback = onSnapshot(qFeedback, (snapshot) => {
        const f = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setFeedbacks(f);
        setLoadingFeedback(false);
      }, (err) => {
        handleFirestoreError(err, OperationType.LIST, 'feedback');
      });

      return () => {
        unsubOrders();
        unsubFeedback();
      };
    }
  }, [user, activePanel]);

  const closePanel = () => {
    setActivePanel(null);
    setOrderStep('selection');
    setFeedbackForm({ name: '', rating: 5, comment: '' });
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'feedback'), {
        customerName: feedbackForm.name || "Anonymous",
        rating: feedbackForm.rating,
        comment: feedbackForm.comment,
        createdAt: serverTimestamp()
      });
      alert('Thank you for your feedback!');
      closePanel();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'feedback');
    }
  };

  const deleteFeedback = async (id: string) => {
    if (confirm('Delete this feedback?')) {
      try {
        await deleteDoc(doc(db, 'feedback', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `feedback/${id}`);
      }
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const allItems = Object.values(menuSections).flat();
      const selectedItem = allItems.find(i => i.name === formData.variety) || allItems[0];
      
      const newOrder = {
        customerName: "Anonymous Guest", // In a real app we'd get this from a field
        items: [{
          name: formData.variety || selectedItem.name,
          price: selectedItem.price,
          quantity: formData.quantity,
          portion: formData.portion
        }],
        total: selectedItem.price * formData.quantity,
        status: 'pending',
        address: formData.address,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      await addDoc(collection(db, 'orders'), newOrder);
      setOrderStep('success');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'orders');
    }
  };

  const updateOrderStatus = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'orders', id), {
        status: newStatus,
        updatedAt: serverTimestamp()
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `orders/${id}`);
    }
  };

  const deleteOrder = async (id: string) => {
    if (confirm('Are you sure you want to delete this order?')) {
      try {
        await deleteDoc(doc(db, 'orders', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `orders/${id}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar 
        onOpenGetStarted={() => setActivePanel('signup')} 
        onOpenAdmin={() => setActivePanel('admin')}
        user={user}
      />
      <main>
        <Hero 
          onOpenOrder={() => setActivePanel('order')} 
          onOpenMenu={() => setActivePanel('menu')} 
        />
        <SocialProof />
        <Features />
        <HeritageGallery />
        <Pricing onOpenOrder={() => setActivePanel('order')} />
        <Testimonials onOpenFeedback={() => setActivePanel('feedback')} />
      </main>
      
      {/* Mini CTA Section */}
      <section id="contact" className="py-20 bg-brand-primary text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-4xl font-serif mb-6 italic">Ready to taste the legacy?</h2>
          <p className="text-white/70 mb-10 text-lg">Your pot is bubbling. The aroma is calling. Experience biryani like never before.</p>
          <button 
            onClick={() => setActivePanel('order')}
            className="px-10 py-5 bg-brand-accent text-brand-text-dark rounded-full font-bold text-xl hover:scale-105 transition-transform flex items-center justify-center gap-3 mx-auto"
          >
            Order Now <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Side Panels */}
      <SidePanel 
        isOpen={activePanel === 'menu'} 
        onClose={closePanel} 
        title="Heritage Menu"
      >
        <div className="space-y-10">
          {Object.entries(menuSections).map(([section, items]) => (
            <div key={section}>
              <h3 className="text-xs font-bold text-brand-primary uppercase tracking-[0.2em] mb-6 border-b border-brand-border pb-2">{section}</h3>
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.name} className="flex justify-between items-start gap-4 group cursor-default">
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-brand-text-dark group-hover:text-brand-primary transition-colors">{item.name}</h4>
                      <p className="text-sm text-brand-muted mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="text-lg font-bold text-brand-primary whitespace-nowrap">₹{item.price}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button 
            onClick={() => setActivePanel('order')}
            className="w-full py-5 bg-brand-primary text-white rounded-2xl font-bold mt-4 hover:shadow-xl hover:shadow-brand-primary/20 transition-all flex items-center justify-center gap-2"
          >
            Proceed to Order <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </SidePanel>

      <SidePanel 
        isOpen={activePanel === 'order'} 
        onClose={closePanel} 
        title="Place Your Order"
      >
        {orderStep === 'selection' ? (
          <form onSubmit={handleOrderSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-text-dark uppercase tracking-widest text-brand-muted">Select Variety</label>
              <select 
                value={formData.variety}
                onChange={(e) => setFormData({...formData, variety: e.target.value})}
                className="w-full p-4 rounded-2xl border border-brand-border bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20 appearance-none text-brand-text-dark font-medium"
              >
                <option value="">Choose your biryani...</option>
                {Object.values(menuSections).flat().map(item => <option key={item.name} value={item.name}>{item.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-brand-text-dark uppercase tracking-widest text-brand-muted">Quantity</label>
                <input 
                  type="number" 
                  min="1" 
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
                  className="w-full p-4 rounded-2xl border border-brand-border focus:outline-none focus:ring-2 focus:ring-brand-primary/20 font-bold" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-brand-text-dark uppercase tracking-widest text-brand-muted">Portion</label>
                <select 
                  value={formData.portion}
                  onChange={(e) => setFormData({...formData, portion: e.target.value})}
                  className="w-full p-4 rounded-2xl border border-brand-border bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20 appearance-none font-medium"
                >
                  <option>Individual (1/2 Kg)</option>
                  <option>Standard (1 Kg)</option>
                  <option>Royal (2 Kg)</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-text-dark uppercase tracking-widest text-brand-muted">Delivery Address</label>
              <textarea 
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                placeholder="Enter your current location..." 
                className="w-full p-4 rounded-2xl border border-brand-border focus:outline-none focus:ring-2 focus:ring-brand-primary/20 h-24 italic" 
                required
              />
            </div>
            <button type="submit" className="w-full py-5 bg-brand-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-brand-primary/20 transition-all">
              <ShoppingBag className="w-5 h-5" /> Confirm & Place Order
            </button>
          </form>
        ) : (
          <div className="text-center py-12">
            <motion.div 
               initial={{ scale: 0 }} 
               animate={{ scale: 1 }}
               className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </motion.div>
            <h3 className="text-3xl font-bold text-brand-text-dark mb-4">Pot is on the Way!</h3>
            <p className="text-brand-muted mb-8 leading-relaxed max-w-xs mx-auto">Your traditional dum biryani is being prepared with perfection. We'll send the live tracker to your phone shortly.</p>
            <button 
              onClick={closePanel}
              className="px-10 py-4 bg-brand-primary text-white rounded-full font-bold hover:shadow-lg transition-all"
            >
              Excellent
            </button>
          </div>
        )}
      </SidePanel>

      <SidePanel 
        isOpen={activePanel === 'signup'} 
        onClose={closePanel} 
        title="Join the Royal Circle"
      >
        <div className="text-center mb-8">
          <p className="text-brand-muted leading-relaxed italic">Get exclusive access to seasonal specialties, private events, and a 20% discount on your first order.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); alert('Welcome to the Royal Circle!'); closePanel(); }} className="space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-4 rounded-2xl border border-brand-border focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all font-medium" required />
          <input type="email" placeholder="Email Address" className="w-full p-4 rounded-2xl border border-brand-border focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all font-medium" required />
          <button type="submit" className="w-full py-5 bg-brand-primary text-white rounded-2xl font-bold hover:shadow-xl hover:shadow-brand-primary/20 transition-all">
            Join the Heritage
          </button>
        </form>
      </SidePanel>

      <SidePanel
        isOpen={activePanel === 'feedback'}
        onClose={closePanel}
        title="Write a Review"
      >
        <form onSubmit={handleFeedbackSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-brand-muted uppercase tracking-widest">Your Name</label>
            <input 
              type="text" 
              value={feedbackForm.name}
              onChange={(e) => setFeedbackForm({...feedbackForm, name: e.target.value})}
              placeholder="How should we call you?"
              className="w-full p-4 rounded-2xl border border-brand-border focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-brand-muted uppercase tracking-widest">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFeedbackForm({...feedbackForm, rating: star})}
                  className="p-1 transition-transform active:scale-90"
                >
                  <Star className={`w-8 h-8 ${feedbackForm.rating >= star ? 'fill-brand-accent text-brand-accent' : 'text-brand-border'}`} />
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-brand-muted uppercase tracking-widest">Your Experience</label>
            <textarea 
              value={feedbackForm.comment}
              onChange={(e) => setFeedbackForm({...feedbackForm, comment: e.target.value})}
              placeholder="Tell us about the flavor, aroma, and service..."
              className="w-full p-4 rounded-2xl border border-brand-border focus:outline-none focus:ring-2 focus:ring-brand-primary/20 h-32 leading-relaxed"
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full py-5 bg-brand-primary text-white rounded-2xl font-bold hover:shadow-xl transition-all flex items-center justify-center gap-2"
          >
            Submit Review <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </SidePanel>

      <SidePanel
        isOpen={activePanel === 'admin'}
        onClose={closePanel}
        title="Order Management"
      >
        <div className="space-y-8">
          <div className="flex justify-between items-center bg-brand-light-accent p-4 rounded-2xl">
             <div className="flex items-center gap-3">
               {user?.photoURL ? (
                 <img src={user.photoURL} alt="" className="w-10 h-10 rounded-full border-2 border-brand-primary/20" />
               ) : (
                 <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center text-white font-bold">
                   {user?.displayName?.charAt(0) || 'A'}
                 </div>
               )}
               <div>
                 <div className="text-sm font-bold">{user?.displayName}</div>
                 <div className="text-[10px] uppercase tracking-widest text-brand-primary font-bold">Administrator</div>
               </div>
             </div>
             <button onClick={() => signOut(auth)} className="p-2 text-brand-muted hover:text-red-500 transition-colors">
               <LogOut className="w-5 h-5" />
             </button>
          </div>

          {/* Orders Section */}
          <div className="space-y-4">
            <div className="text-xs font-bold text-brand-muted uppercase tracking-widest flex items-center justify-between">
              Orders ({orders.length})
              {loadingOrders && <div className="animate-spin h-3 w-3 border-2 border-brand-primary border-t-transparent rounded-full" />}
            </div>
            
            {orders.length === 0 && !loadingOrders ? (
              <div className="text-center py-8 border-2 border-dashed border-brand-border rounded-3xl opacity-50">
                <Package className="w-10 h-10 mx-auto mb-2" />
                <p className="text-xs italic">No orders.</p>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="p-5 rounded-3xl bg-white border border-brand-border shadow-sm group">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-[10px] text-brand-muted mb-1">{new Date(order.createdAt?.seconds * 1000).toLocaleString()}</div>
                      <h4 className="font-bold text-brand-text-dark text-sm">{order.items[0].name}</h4>
                      <p className="text-[10px] text-brand-muted">Qty: {order.items[0].quantity} • {order.items[0].portion}</p>
                    </div>
                    <div className="text-sm font-bold text-brand-primary">₹{order.total}</div>
                  </div>
                  
                  <div className="bg-brand-light-accent p-3 rounded-xl mb-4 text-[10px] italic">
                    {order.address}
                  </div>

                  <div className="flex items-center gap-2">
                    <select 
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      className={`flex-1 text-[10px] font-bold uppercase tracking-wider p-2 rounded-lg border-none focus:ring-0 appearance-none bg-brand-light-accent
                        ${order.status === 'pending' ? 'text-orange-600' : ''}
                        ${order.status === 'preparing' ? 'text-blue-600' : ''}
                        ${order.status === 'out-for-delivery' ? 'text-purple-600' : ''}
                        ${order.status === 'delivered' ? 'text-green-600' : ''}
                      `}
                    >
                      <option value="pending">Pending</option>
                      <option value="preparing">Preparing</option>
                      <option value="out-for-delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <button 
                      onClick={() => deleteOrder(order.id)}
                      className="p-2 text-brand-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Feedback Section */}
          <div className="space-y-4">
            <div className="text-xs font-bold text-brand-muted uppercase tracking-widest flex items-center justify-between">
              Feedbacks ({feedbacks.length})
              {loadingFeedback && <div className="animate-spin h-3 w-3 border-2 border-brand-primary border-t-transparent rounded-full" />}
            </div>
            
            {feedbacks.length === 0 && !loadingFeedback ? (
              <div className="text-center py-8 border-2 border-dashed border-brand-border rounded-3xl opacity-50">
                <MessageSquare className="w-10 h-10 mx-auto mb-2" />
                <p className="text-xs italic">No feedback.</p>
              </div>
            ) : (
              feedbacks.map((f) => (
                <div key={f.id} className="p-5 rounded-3xl bg-white border border-brand-border shadow-sm group">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-sm text-brand-text-dark">{f.customerName}</h4>
                      <div className="flex gap-0.5 mt-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < f.rating ? 'fill-brand-accent text-brand-accent' : 'text-brand-border'}`} />
                        ))}
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteFeedback(f.id)}
                      className="p-1 text-brand-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-brand-muted italic leading-relaxed">"{f.comment}"</p>
                  <div className="text-[9px] text-brand-border mt-3">{new Date(f.createdAt?.seconds * 1000).toLocaleString()}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </SidePanel>

      <footer className="py-16 bg-brand-text-dark text-white/60 text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 text-center md:text-left mb-12">
            <div>
              <h4 className="text-white font-serif text-2xl font-bold mb-4">Plate Restaurant</h4>
              <p className="leading-relaxed">Serving the finest authentic clay pot biryani with recipes passed down through generations.</p>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Location</h4>
              <p className="text-lg font-medium">Jalalabad Bypass</p>
              <p className="mt-1">Sopore, Jammu & Kashmir 193201</p>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Contact</h4>
              <p className="text-2xl font-bold text-brand-accent tracking-tighter">7889949891</p>
              <p className="mt-1">Available for delivery & pickup</p>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-center text-white/20">
            <p>&copy; 2024 Plate Restaurant - Pot Biryani. Crafted with tradition.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
