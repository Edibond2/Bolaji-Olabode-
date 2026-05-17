/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  GraduationCap, 
  Users, 
  Calendar, 
  Briefcase, 
  Building2, 
  ChevronRight, 
  Mail, 
  Twitter, 
  Linkedin, 
  ArrowUpRight,
  Shield,
  Search,
  MessageSquare
} from 'lucide-react';
import { useState, useEffect } from 'react';

const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-16">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-4 mb-4"
    >
      <div className={`h-[1px] w-12 ${light ? 'bg-white/30' : 'bg-primary-navy/20'}`} />
      <span className={`uppercase tracking-[0.2em] text-sm font-semibold ${light ? 'text-accent-gold' : 'text-accent-gold'}`}>
        {subtitle}
      </span>
    </motion.div>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={`text-4xl md:text-5xl lg:text-6xl ${light ? 'text-white' : 'text-primary-navy'}`}
    >
      {title}
    </motion.h2>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Public Affairs', href: '#public-affairs' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    {
      title: "Educational Consultancy",
      description: "Comprehensive guidance for institutions and individuals seeking academic excellence and structural administrative reform.",
      icon: <GraduationCap className="w-8 h-8" />,
    },
    {
      title: "Human Resources",
      description: "Strategic talent acquisition and management systems designed to foster institutional growth and leadership development.",
      icon: <Users className="w-8 h-8" />,
    },
    {
      title: "Event Management",
      description: "Bespoke planning and execution of high-level corporate events, property management conferences, and leadership retreats.",
      icon: <Calendar className="w-8 h-8" />,
    },
    {
      title: "Project Management",
      description: "Disciplined oversight of complex initiatives, ensuring delivery on time, within budget, and to international standards.",
      icon: <Briefcase className="w-8 h-8" />,
    },
    {
      title: "Property Management",
      description: "Premium real estate advisory and management services, maximizing value through strategic maintenance and operations.",
      icon: <Building2 className="w-8 h-8" />,
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'bg-primary-navy shadow-xl py-4 border-b border-white/5' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            <div className="bg-accent-gold p-1 mr-3">
               <div className="bg-primary-navy px-2 py-1">
                 <span className="text-accent-gold font-serif text-lg font-bold tracking-tighter uppercase whitespace-nowrap">
                   Noble Minds
                 </span>
               </div>
            </div>
          </motion.div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm tracking-widest uppercase font-semibold text-white/80 hover:text-accent-gold transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="bg-accent-gold text-primary-navy px-6 py-2 text-sm font-bold tracking-widest uppercase hover:bg-white transition-colors duration-300 transform hover:scale-105 active:scale-95">
              Inquire
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 w-full bg-primary-navy border-t border-white/10 p-8 flex flex-col gap-6 md:hidden overflow-hidden"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white text-xl font-serif tracking-widest uppercase border-b border-white/5 pb-2 hover:text-accent-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="bg-accent-gold text-primary-navy px-6 py-4 text-center font-bold tracking-widest uppercase">
                Free Consultation
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden bg-primary-navy">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            alt="Corporate Office Noble Minds" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="text-accent-gold uppercase tracking-[0.4em] font-bold text-sm mb-6 block leading-none">
                Founder, Noble Minds Consultancy
              </span>
              <h1 className="text-6xl md:text-8xl lg:text-9xl text-white leading-[0.9] mb-8 font-serif">
                Bolaji <br /> <span className="text-accent-gold italic">Olabode</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-xl">
                Advancing frontiers in institutional reform, public policy analysis, and strategic property management with a commitment to national cohesion.
              </p>
              <div className="flex flex-wrap gap-6">
                <a href="#about" className="bg-accent-gold text-primary-navy px-10 py-5 uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-white hover:scale-105 transition-all duration-300">
                  Meet Bolaji <ArrowUpRight className="w-5 h-5" />
                </a>
                <a href="#services" className="border border-white/30 text-white px-10 py-5 uppercase tracking-widest font-bold hover:bg-white hover:text-primary-navy transition-all duration-500">
                  Our Solutions
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-4">
            <span className="text-white/20 text-[10px] uppercase tracking-widest -rotate-90 origin-center mb-10">Scroll</span>
            <div className="w-[1px] h-20 bg-gradient-to-b from-accent-gold to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-bg-off-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-12 mb-12">
               <SectionHeading title="A Legacy of Leadership" subtitle="Who is Bolaji Olabode?" />
            </div>
            
            <div className="lg:col-span-5 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10 aspect-[3/4] overflow-hidden shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                  alt="Bolaji Olabode Portrait" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute -bottom-8 -right-8 w-full h-full border-2 border-accent-gold -z-10" />
            </div>
            
            <div className="lg:col-span-7">
              <div className="space-y-6 text-lg text-text-deep/80 leading-relaxed font-light">
                <p className="text-2xl font-serif text-primary-navy italic">
                  "Leadership is not merely about presence; it is about the structural integrity of the legacy we leave behind."
                </p>
                <p>
                  Bolaji Olabode is an emerging voice in Nigerian public discourse, bringing a unique blend of scientific precision and administrative excellence to the complex challenges of modern governance. 
                </p>
                <p>
                  Equipped with a BSc.Ed in Physics and a Postgraduate Diploma in Public Administration (DPA), Bolaji understands the intricate balance between technical precision and human-centric policy. As the Founder of <span className="font-semibold text-primary-navy">Noble Minds Consultancy</span>, he leads an organization dedicated to elevating institutional performance across the continent.
                </p>
                <p>
                  Beyond consultancy, he is a seasoned Public Affairs Analyst and Political Commentator, frequently seen on premier platforms advocating for institutional reform and the preservation of democratic values. His writings serve as a bridge between high-stakes policy and the aspirations of the common citizenry.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                  <div className="flex items-start gap-4 p-6 bg-white shadow-sm border-l-2 border-accent-gold">
                    <div className="bg-primary-navy/5 p-3 rounded-full">
                      <Shield className="text-accent-gold w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-navy uppercase tracking-tighter mb-1">PGD Public Admin</h4>
                      <p className="text-xs text-text-light">Postgraduate Excellence in Governance</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 bg-white shadow-sm border-l-2 border-accent-gold">
                    <div className="bg-primary-navy/5 p-3 rounded-full">
                      <GraduationCap className="text-accent-gold w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-navy uppercase tracking-tighter mb-1">BSc.Ed Physics</h4>
                      <p className="text-xs text-text-light">Technical Foundation & Scientific Logic</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-primary-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-gold/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeading title="Strategic Solutions" subtitle="Noble Minds Consultancy" light />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 p-10 border border-white/10 hover:border-accent-gold/50 transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                  <span className="text-6xl font-serif">{index + 1}</span>
                </div>
                <div className="text-accent-gold mb-8 group-hover:scale-110 transition-transform duration-500 origin-left">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4 text-white group-hover:text-accent-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-white/60 font-light leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-accent-gold text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">
                   Explore <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
            
            <div className="lg:col-span-1 bg-accent-gold p-10 relative overflow-hidden group">
               <div className="relative z-10 flex flex-col h-full justify-between">
                 <div>
                   <h3 className="text-primary-navy text-3xl font-serif mb-4">Partner with Excellence</h3>
                   <p className="text-primary-navy/70 mb-8">Our proprietary systems are designed for high-impact results in the Nigerian landscape.</p>
                 </div>
                 <a href="#contact" className="bg-primary-navy text-white px-8 py-4 text-center font-bold tracking-widest uppercase hover:bg-white hover:text-primary-navy transition-all duration-300">
                   Request Profile
                 </a>
               </div>
               {/* Aesthetic circles */}
               <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-primary-navy/10 rounded-full group-hover:scale-150 transition-transform duration-1000" />
            </div>
          </div>
        </div>
      </section>

      {/* Public Affairs Section */}
      <section id="public-affairs" className="section-padding bg-bg-off-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <SectionHeading title="The National Interest" subtitle="Public Affairs & Analysis" />
              <p className="text-lg font-light text-text-deep/70">
                Independent analysis of the policies, institutions, and leaders shaping Nigeria's future. Bolaji Olabode offers a critical lens on political accountability and reform.
              </p>
            </div>
            <a href="#" className="flex items-center gap-2 text-accent-gold font-bold uppercase tracking-widest border-b-2 border-accent-gold pb-2 hover:gap-4 transition-all duration-300 group">
              Read Essays <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              {
                category: "Governance",
                title: "Institutional Reform: The Blueprint for a Modern Nigeria",
                excerpt: "An in-depth look at why bureaucratic transformation is the prerequisite for sustainable economic development...",
                date: "Oct 24, 2023",
                readTime: "8 min read"
              },
              {
                category: "Democracy",
                title: "Electoral Accountability and the Future of National Cohesion",
                excerpt: "Analyzing the impact of voter participation patterns on the stability of emergent democratic institutions...",
                date: "Dec 12, 2023",
                readTime: "12 min read"
              }
            ].map((post, idx) => (
              <motion.div 
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white p-10 md:p-14 shadow-sm border border-primary-navy/5 relative group cursor-pointer"
              >
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                   <ArrowUpRight className="text-accent-gold w-6 h-6" />
                </div>
                <span className="bg-accent-gold/10 text-accent-gold px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] mb-8 inline-block">
                  {post.category}
                </span>
                <h3 className="text-3xl md:text-4xl font-serif mb-6 group-hover:text-primary-navy leading-tight transition-colors">
                  {post.title}
                </h3>
                <p className="text-text-light font-light leading-relaxed mb-10 pb-10 border-b border-primary-navy/5">
                  "{post.excerpt}"
                </p>
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.3em] opacity-40">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 flex flex-wrap gap-12 justify-center py-16 border-y border-primary-navy/5">
             {[
               { icon: <MessageSquare />, label: "TV Appearance" },
               { icon: <Search />, label: "Policy Analysis" },
               { icon: <Users />, label: "Townhalls" },
               { icon: <Shield />, label: "Leadership" }
             ].map((item) => (
               <div key={item.label} className="flex items-center gap-4 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                 <div className="text-primary-navy">{item.icon}</div>
                 <span className="font-serif text-xl tracking-tight">{item.label}</span>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-navy py-32 px-6 overflow-hidden relative">
         <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-accent-gold)_0%,_transparent_70%)]" />
         </div>
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-serif text-white mb-10 leading-tight"
            >
              Building a <span className="text-accent-gold italic">Legacy of Excellence</span> together.
            </motion.h2>
            <p className="text-white/60 text-xl md:text-2xl mb-12 font-light leading-relaxed">
              Whether instituting reform or managing complex projects, Noble Minds is your strategic partner in West Africa.
            </p>
            <a href="#contact" className="inline-block bg-accent-gold text-primary-navy px-14 py-6 text-sm font-black tracking-[0.3em] uppercase hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl">
              Book a Private Consultation
            </a>
         </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <SectionHeading title="Connect with Noble Minds" subtitle="Contact & Inquiry" />
              <p className="text-xl font-light text-text-deep/60 mb-16 leading-relaxed">
                For media inquiries, consultancy proposals, speaking engagements, or professional advisory, please reach out through our official channels.
              </p>
              
              <div className="space-y-10">
                <div className="flex items-start gap-8 group">
                  <div className="w-16 h-16 shrink-0 bg-primary-navy flex items-center justify-center text-accent-gold group-hover:bg-accent-gold group-hover:text-primary-navy transition-all duration-500 shadow-lg">
                    <Mail className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-gold mb-2">Primary Correspondence</h4>
                    <p className="text-2xl font-serif text-primary-navy">bolaji@nobleminds.com.ng</p>
                    <p className="text-sm opacity-40 mt-1 uppercase tracking-widest font-bold">Expect a response within 48 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-8 group">
                  <div className="w-16 h-16 shrink-0 bg-primary-navy flex items-center justify-center text-accent-gold group-hover:bg-accent-gold group-hover:text-primary-navy transition-all duration-500 shadow-lg">
                    <Building2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-gold mb-2">Regional Operations</h4>
                    <p className="text-2xl font-serif text-primary-navy">Lagos | Abuja, Nigeria</p>
                    <p className="text-sm opacity-40 mt-1 uppercase tracking-widest font-bold">Consultations by appointment only</p>
                  </div>
                </div>

                <div className="pt-12">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 mb-8 font-sans">Digital Footprint</h4>
                  <div className="flex gap-4">
                    {[
                      { icon: <Twitter />, link: "#" },
                      { icon: <Linkedin />, link: "#" },
                      { icon: <MessageSquare />, link: "#" }
                    ].map((social, i) => (
                      <a 
                        key={i} 
                        href={social.link} 
                        className="w-14 h-14 border border-primary-navy/10 flex items-center justify-center text-primary-navy hover:bg-primary-navy hover:text-white hover:border-primary-navy hover:-translate-y-1 transition-all duration-300"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-bg-off-white p-10 md:p-16 border border-primary-navy/5 shadow-2xl relative"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-accent-gold" />
              <h3 className="text-3xl font-serif text-primary-navy mb-10">Direct Message</h3>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Your Identity</label>
                    <input 
                      type="text" 
                      placeholder="Full Name"
                      className="w-full bg-white border border-primary-navy/10 px-0 py-4 border-t-0 border-x-0 border-b-2 bg-transparent focus:outline-none focus:border-accent-gold transition-colors duration-300" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Email Protocol</label>
                    <input 
                      type="email" 
                      placeholder="Email Address"
                      className="w-full bg-white border border-primary-navy/10 px-0 py-4 border-t-0 border-x-0 border-b-2 bg-transparent focus:outline-none focus:border-accent-gold transition-colors duration-300" 
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Subject of Consultation</label>
                  <select 
                    className="w-full border border-primary-navy/10 px-0 py-4 border-t-0 border-x-0 border-b-2 bg-transparent focus:outline-none focus:border-accent-gold transition-colors duration-300 appearance-none font-sans"
                  >
                    <option>Institutional Reform Consultancy</option>
                    <option>Property & Asset Management</option>
                    <option>Leadership Development</option>
                    <option>Public Policy Analysis</option>
                    <option>Other / Media Inquiry</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">The Brief</label>
                  <textarea 
                    rows={4}
                    placeholder="Provide a concise overview of your inquiry..."
                    className="w-full border border-primary-navy/10 px-0 py-4 border-t-0 border-x-0 border-b-2 bg-transparent focus:outline-none focus:border-accent-gold transition-colors duration-300 resize-none font-sans" 
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-primary-navy text-white font-black uppercase tracking-[0.2em] text-sm py-6 shadow-xl hover:bg-accent-gold hover:text-primary-navy transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-500"
                >
                  Initiate Connection
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-navy text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="lg:col-span-1">
              <div className="bg-accent-gold p-1 inline-block mb-10">
                 <div className="bg-primary-navy px-3 py-2">
                   <span className="text-accent-gold font-serif text-2xl font-black tracking-tighter uppercase">
                     Noble Minds
                   </span>
                 </div>
              </div>
              <p className="text-white/30 font-light leading-relaxed max-w-xs text-sm">
                Dedicated to refined institutional frameworks and fostering visionary leadership across public and private sectors.
              </p>
            </div>
            
            <div>
              <h5 className="text-accent-gold uppercase tracking-[0.3em] text-[10px] font-black mb-10">Portal</h5>
              <ul className="space-y-5 text-sm font-semibold tracking-tight uppercase">
                {navLinks.map(link => (
                  <li key={link.name}><a href={link.href} className="text-white/40 hover:text-white transition-colors duration-300">{link.name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-accent-gold uppercase tracking-[0.3em] text-[10px] font-black mb-10">Consultancy</h5>
              <ul className="space-y-5 text-sm font-semibold tracking-tight uppercase">
                {services.map(service => (
                  <li key={service.title}><a href="#services" className="text-white/40 hover:text-white transition-colors duration-300">{service.title}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-accent-gold uppercase tracking-[0.3em] text-[10px] font-black mb-10">Legal</h5>
              <ul className="space-y-5 text-sm font-semibold tracking-tight uppercase">
                <li><a href="#" className="text-white/40 hover:text-white transition-colors duration-300 text-xs">Terms of Engagement</a></li>
                <li><a href="#" className="text-white/40 hover:text-white transition-colors duration-300 text-xs">Privacy Protocol</a></li>
                <li><a href="#" className="text-white/40 hover:text-white transition-colors duration-300 text-xs">Cookie Framework</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-16 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-10">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.4em]">
                © {new Date().getFullYear()} Noble Minds Consultancy. Official Digital Portrait.
              </p>
            </div>
            <div className="flex items-center gap-10">
              <span className="hidden md:inline text-white/10 text-[8px] font-black uppercase tracking-[0.5em]">Nigeria • West Africa • International</span>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-white/30 hover:text-accent-gold transition-colors duration-300 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] bg-white/5 px-6 py-3 rounded-full"
              >
                Ascend <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
