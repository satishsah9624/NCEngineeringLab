import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  ArrowRight,
  Shield,
  Zap,
  CheckCircle2,
  Instagram,
  Facebook,
  Linkedin,
  Twitter
} from 'lucide-react';
import { SERVICES, GALLERY_IMAGES, BUSINESS_HOURS, CONTACT_SUBJECTS } from './constants';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy shadow-lg py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange flex items-center justify-center rounded-sm">
            <span className="font-mono font-bold text-white text-xl">NC</span>
          </div>
          <div className="flex flex-col">
            <span className={`font-bold tracking-tight leading-none ${isScrolled ? 'text-white' : 'text-white md:text-navy'}`}>NC ENGINEERING</span>
            <span className={`text-[10px] font-mono ${isScrolled ? 'text-orange' : 'text-orange'}`}>CONSULTANCY LAB</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors hover:text-orange ${isScrolled ? 'text-white/80' : 'text-navy/80'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-orange text-white px-5 py-2 text-sm font-bold rounded-sm hover:bg-orange/90 transition-all active:scale-95"
          >
            REQUEST TEST
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu className={isScrolled ? 'text-white' : 'text-navy'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-navy p-6 flex flex-col gap-4 md:hidden border-t border-white/10"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-white/80 text-lg font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-orange text-white py-3 text-center font-bold rounded-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              REQUEST TEST
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000" 
          alt="Construction Site"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="technical-label text-orange">ISO 9001:2015 CERTIFIED</span>
            <div className="h-[1px] w-12 bg-orange/50" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Precision <span className="text-orange">Engineering</span> Testing Services
          </h1>
          <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-lg">
            NC Engineering Consultancy Lab Pvt Ltd provides industry-leading civil material testing and site inspection services in Rajbiraj, Saptari.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#contact" 
              className="group bg-orange text-white px-8 py-4 font-bold flex items-center gap-2 rounded-sm hover:bg-orange/90 transition-all"
            >
              REQUEST A TEST
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#services" 
              className="px-8 py-4 border border-white/20 text-white font-bold hover:bg-white/10 transition-all rounded-sm"
            >
              OUR SERVICES
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute bottom-0 right-0 w-1/3 h-full border-l border-white/5 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 pointer-events-none" />
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="technical-label mb-4 block">Testing Capabilities</span>
            <h2 className="text-4xl font-bold text-navy mb-4">Comprehensive Material Analysis</h2>
            <p className="text-slate-gray">Our laboratory is equipped with state-of-the-art instruments to provide accurate data for your infrastructure projects.</p>
          </div>
          <div className="flex gap-8">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-navy">150+</span>
              <span className="technical-label">Tests Daily</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-navy">99.9%</span>
              <span className="technical-label">Accuracy Rate</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-navy/10 border border-navy/10">
          {SERVICES.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 group hover:bg-navy transition-colors duration-500"
            >
              <div className="w-12 h-12 bg-orange/10 flex items-center justify-center mb-6 group-hover:bg-orange transition-colors">
                <service.icon className="text-orange group-hover:text-white transition-colors" />
              </div>
              <span className="font-mono text-[10px] text-orange mb-2 block">{service.technicalCode}</span>
              <h3 className="text-xl font-bold text-navy mb-4 group-hover:text-white transition-colors">{service.title}</h3>
              <p className="text-slate-gray group-hover:text-white/70 transition-colors mb-6 text-sm leading-relaxed">
                {service.description}
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 text-orange font-bold text-sm group-hover:text-white transition-colors">
                LEARN MORE <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="technical-label mb-4 block">Visual Documentation</span>
          <h2 className="text-4xl font-bold text-navy">Laboratory in Action</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-80 overflow-hidden bg-navy"
            >
              <img 
                src={img.url} 
                alt={img.caption}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 p-6">
                <span className="technical-label text-white/60 mb-1 block">FIELD LOG: 2026</span>
                <p className="text-white font-bold text-sm">{img.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="technical-label mb-4 block">Company Profile</span>
            <h2 className="text-4xl font-bold text-navy mb-8 leading-tight">
              Committed to Engineering Excellence in Rajbiraj
            </h2>
            <p className="text-slate-gray mb-8 leading-relaxed">
              NC Engineering Consultancy Lab Pvt Ltd is a premier civil engineering laboratory based in Rajbiraj, Saptari. We specialize in providing high-precision testing services that form the backbone of safe and durable infrastructure.
            </p>
            
            <div className="space-y-6">
              {[
                { title: 'Quality Assurance', desc: 'Rigorous testing protocols following international standards.', icon: Shield },
                { title: 'Fast Turnaround', desc: 'Efficient processing to keep your project on schedule.', icon: Zap },
                { title: 'Certified Experts', desc: 'A team of experienced engineers and lab technicians.', icon: CheckCircle2 },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 bg-orange/10 flex-shrink-0 flex items-center justify-center rounded-full">
                    <item.icon className="text-orange w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy">{item.title}</h4>
                    <p className="text-sm text-slate-gray">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-navy p-2">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=1000" 
                alt="Engineering Office"
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-8 -left-8 bg-orange p-8 text-white shadow-xl hidden md:block">
              <div className="text-4xl font-bold mb-1">10+</div>
              <div className="technical-label text-white/80">Years of Experience</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: CONTACT_SUBJECTS[0],
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your request. Our team will contact you shortly.');
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-navy/10 border border-navy/10 overflow-hidden">
          {/* Info Column */}
          <div className="bg-navy p-12 text-white lg:col-span-1">
            <span className="technical-label text-orange mb-6 block">Contact Details</span>
            <h2 className="text-3xl font-bold mb-10">Get in Touch</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <MapPin className="text-orange w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="font-bold mb-1">Location</p>
                  <p className="text-slate-300 text-sm">Rajbiraj, Saptari, Nepal</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="text-orange w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="font-bold mb-1">Phone</p>
                  <p className="text-slate-300 text-sm">+977-XXXXXXXXXX</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="text-orange w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="font-bold mb-1">Email</p>
                  <p className="text-slate-300 text-sm">info@ncengineering.com.np</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="text-orange w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="font-bold mb-1">Business Hours</p>
                  <p className="text-slate-300 text-sm">{BUSINESS_HOURS.days}</p>
                  <p className="text-slate-300 text-sm">{BUSINESS_HOURS.time}</p>
                  <p className="text-orange text-[10px] font-mono mt-1 uppercase">{BUSINESS_HOURS.closed}</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/10 flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full hover:bg-orange transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full hover:bg-orange transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full hover:bg-orange transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Form Column */}
          <div className="bg-white p-12 lg:col-span-2">
            <span className="technical-label mb-6 block">Service Request Form</span>
            <h3 className="text-2xl font-bold text-navy mb-8">Request a Laboratory Test</h3>
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="technical-label">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full p-3 border border-navy/10 bg-slate-50 focus:outline-none focus:border-orange transition-colors"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="technical-label">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full p-3 border border-navy/10 bg-slate-50 focus:outline-none focus:border-orange transition-colors"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="technical-label">Testing Service</label>
                <select 
                  className="w-full p-3 border border-navy/10 bg-slate-50 focus:outline-none focus:border-orange transition-colors appearance-none"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                >
                  {CONTACT_SUBJECTS.map(sub => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="technical-label">Project Details / Message</label>
                <textarea 
                  rows={4}
                  className="w-full p-3 border border-navy/10 bg-slate-50 focus:outline-none focus:border-orange transition-colors resize-none"
                  placeholder="Provide brief details about your testing requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>
              <div className="md:col-span-2">
                <button 
                  type="submit"
                  className="w-full md:w-auto bg-navy text-white px-10 py-4 font-bold hover:bg-orange transition-all active:scale-95"
                >
                  SUBMIT REQUEST
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-orange flex items-center justify-center rounded-sm">
                <span className="font-mono font-bold text-white text-lg">NC</span>
              </div>
              <span className="font-bold tracking-tight">NC ENGINEERING CONSULTANCY LAB</span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed mb-8">
              Providing precision engineering testing services to ensure the safety and longevity of infrastructure projects across Nepal.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-orange transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-orange transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-orange transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-orange transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-orange">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#services" className="hover:text-white transition-colors">Testing Services</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Lab Gallery</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Company</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-orange">Legal</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accreditation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sitemap</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">
            © 2026 NC Engineering Consultancy Lab Pvt Ltd. All rights reserved.
          </p>
          <p className="text-slate-500 text-xs font-mono">
            PRECISION • QUALITY • INTEGRITY
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-orange selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
