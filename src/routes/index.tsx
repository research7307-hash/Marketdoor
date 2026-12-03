import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Phone, ArrowRight, ArrowUpRight, ChevronDown, Menu, X, Check, Mail, MessageCircle, BarChart3, Zap, Search, ShieldCheck, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GrowthDoor, DoorMark } from "@/components/growth-door";
import { GrowthPhone } from "@/components/growth-phone";
import { ThemeToggle } from "@/components/theme-provider";
import { serviceGroups, inquiryServices, prepareInquiry } from "@/lib/agency-content";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Marketdoor — Opening the Door to Digital Growth" },
    { name: "description", content: "Performance ads, AI discovery, high-speed websites and WhatsApp conversion pipelines. Get your free Marketdoor growth audit." },
    { property: "og:title", content: "Marketdoor — Opening the Door to Digital Growth" },
    { property: "og:description", content: "Next-generation performance, AI discovery and perception architecture. Your growth = our growth." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const WA1 = "https://wa.me/919334730782";
const WA2 = "https://wa.me/919236879739";

function Logo() {
  return <a href="#top" aria-label="Marketdoor home" className="brand-logo"><DoorMark className="h-9 w-9 text-primary" /><span>Marketdoor<span className="text-primary">.</span></span></a>;
}

function Header() {
  const [menu, setMenu] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollYRef = useRef(0);
  const lockNavVisibleRef = useRef(false);

  lockNavVisibleRef.current = servicesOpen || menu;

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openServices = () => {
    clearCloseTimeout();
    setServicesOpen(true);
  };

  const scheduleCloseServices = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
      closeTimeoutRef.current = null;
    }, 150);
  };

  const close = () => {
    clearCloseTimeout();
    setMenu(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    const dismiss = (event: PointerEvent) => { if (!headerRef.current?.contains(event.target as Node)) { close(); } };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { close(); } };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      clearCloseTimeout();
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(() => {
    const SCROLL_THRESHOLD = 10;
    const HIDE_OFFSET = 60;
    lastScrollYRef.current = Math.max(0, window.scrollY);

    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      if (lockNavVisibleRef.current || currentY <= HIDE_OFFSET) {
        setNavHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < SCROLL_THRESHOLD) {
        return;
      }

      setNavHidden(delta > 0);
      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isNavHidden = navHidden && !servicesOpen && !menu;

  return <header ref={headerRef} className="site-header">
    <div className="header-logo-layer page-width">
      <div className="header-brand-pill">
        <Logo />
      </div>
    </div>
    <div className="header-bar page-width">
      <div className="header-brand-pill header-brand-spacer" aria-hidden="true">
        <span className="brand-logo"><DoorMark className="h-9 w-9" /><span>Marketdoor<span>.</span></span></span>
      </div>
      <div className={`header-nav-pill ${isNavHidden ? "is-hidden" : ""}`}>
        <nav aria-label="Main navigation" className="desktop-navigation">
          <a href="#top" onClick={close}>Home</a>
          <div className="services-navigation" onMouseEnter={openServices} onMouseLeave={scheduleCloseServices}>
            <Button variant="ghost" className={`navigation-service-trigger ${servicesOpen ? "is-active" : ""}`} aria-expanded={servicesOpen} aria-controls="services-mega-menu" onClick={() => { clearCloseTimeout(); setServicesOpen(prev => !prev); }}>Services <ChevronDown size={14} /></Button>
            {servicesOpen && <>
              <div className="services-hover-bridge" aria-hidden="true" />
              <div id="services-mega-menu" className="mega-menu">
                <div className="mega-menu-heading"><span>Built for every stage of growth.</span><a href="#services" onClick={close}>Explore all services <ArrowUpRight size={16} /></a></div>
                <div className="mega-menu-columns">{serviceGroups.map(group => <div key={group.id} className="mega-menu-column"><span className={`mega-pill mega-pill-${group.tone}`}><group.icon size={13} />{group.short}</span>{group.menu.map(item => <a key={item.title} href={`#${group.id}`} onClick={close} className="mega-link"><span className="mega-link-title">{item.title}{item.badge && <span className="mega-badge">{item.badge}</span>}</span><span className="text-xs text-muted-foreground">{item.desc}</span></a>)}</div>)}</div>
                <div className="mega-menu-footer"><span>One partner. Your entire growth ecosystem.</span><a href="#contact" onClick={close}>Let’s find your next opportunity <ArrowRight size={15} /></a></div>
              </div>
            </>}
          </div>
          <a href="#proof" onClick={close}>Proof</a><a href="#contact" onClick={close}>Contact Us</a>
        </nav>
      </div>
      <div className={`header-actions-pill ${isNavHidden ? "is-hidden" : ""}`}>
        <div className="header-actions"><a href="tel:+919236879739" className="header-phone"><Phone size={15} />+91 9236879739</a><Button asChild className="audit-button"><a href="#contact">Get Your Growth Audit <ArrowUpRight size={16} /></a></Button></div>
        <div className="header-utilities"><ThemeToggle /><Button variant="ghost" size="icon" className="mobile-menu-toggle" aria-label={menu ? "Close navigation" : "Open navigation"} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</Button></div>
      </div>
    </div>
    {menu && <div className="mobile-navigation">
      <nav aria-label="Mobile navigation"><a href="#top" onClick={close}>Home</a><Accordion type="single" collapsible><AccordionItem value="services"><AccordionTrigger>Services</AccordionTrigger><AccordionContent><Accordion type="single" collapsible>{serviceGroups.map(group => <AccordionItem key={group.id} value={group.id}><AccordionTrigger>{group.title}</AccordionTrigger><AccordionContent>{group.items.map(item => <a href={`#${group.id}`} key={item} onClick={close}>{item}</a>)}</AccordionContent></AccordionItem>)}</Accordion></AccordionContent></AccordionItem></Accordion><a href="#proof" onClick={close}>Proof</a><a href="#contact" onClick={close}>Contact Us</a></nav>
      <a className="mobile-phone" href="tel:+919236879739"><Phone size={16} /> +91 9236879739</a><Button asChild className="w-full"><a href="#contact" onClick={close}>Get Your Growth Audit <ArrowUpRight size={16} /></a></Button>
    </div>}
  </header>;
}

function Hero() {
  return <section id="top" className="hero-section">
    <div className="hero-heading page-width">
      <div className="hero-eyebrow"><span />Next-Gen Performance, AI Discovery & Perception Architecture</div>
      <h1>Opening the door to<br /><span className="growth-highlight">digital growth<svg viewBox="0 0 520 20" preserveAspectRatio="none" aria-hidden="true"><path d="M3 11Q235-3 515 10M55 18Q290 6 476 15" /></svg></span><span className="text-primary">.</span></h1>
      <p>The future of customer acquisition belongs to AI-driven discovery and conversation. We engineer next-generation growth across Answer Engine Optimization (AEO), ChatGPT Ads, GEO, high-speed web apps, and enterprise WhatsApp conversion pipelines.</p>
      <div className="hero-actions"><Button asChild size="lg"><a href="#contact">Claim Free Growth Audit <ArrowUpRight size={17} /></a></Button><Button asChild variant="outline" size="lg"><a href="#services">Explore All Services <ArrowRight size={16} /></a></Button></div>
    </div>
    <div className="hero-visual page-width"><GrowthDoor /><GrowthPhone /></div>
    <div className="hero-bottom page-width"><span><ShieldCheck size={14} /> Your accounts. Your data. Your growth.</span><span>PERFORMANCE × TECHNOLOGY × PERCEPTION</span></div>
  </section>;
}

const metrics = [
  { value: "4.8", suffix: "x", label: "Average return on ad spend", detail: "Across Google & Meta", icon: BarChart3 },
  { value: "<60", suffix: "s", label: "Lead response time", detail: "With WhatsApp workflows", icon: Zap },
  { value: "Top 3", suffix: "", label: "AI citation ranking", detail: "ChatGPT, Claude & Perplexity", icon: Search },
  { value: "100", suffix: "%", label: "Client-owned accounts", detail: "Your ad accounts & data assets", icon: ShieldCheck },
];

function Proof() {
  return <section id="proof" className="proof-section"><div className="page-width">
    <div className="proof-heading"><span className="eyebrow">THE NUMBERS OPEN DOORS</span><span>Less guesswork. More growth.</span></div>
    <div className="metrics-grid">{metrics.map(metric => <div className="metric" key={metric.label}><metric.icon className="metric-icon" size={21} /><div className="metric-value">{metric.value}<span>{metric.suffix}</span></div><h3>{metric.label}</h3><p>{metric.detail}</p></div>)}</div>
  </div></section>;
}

function Services() {
  return <section id="services" className="services-section section-space"><div className="page-width">
    <div className="section-heading"><div><span className="eyebrow">A CONNECTED GROWTH ECOSYSTEM</span><h2>Every growth lever.<br />One open door.</h2></div><p>From the first click to the next conversation, we connect the pieces that turn your ambition into momentum.</p></div>
    <div className="service-grid">{serviceGroups.map((group, index) => <article id={group.id} key={group.id} className={`service-card service-card-${index}`}>
      <div className="service-card-top"><span className={`service-capsule service-capsule-${group.tone}`}><group.icon size={14} />{group.short}</span><span className="service-number">0{index + 1}</span></div>
      <h3>{group.title}</h3><p>{group.description}</p><ul>{group.items.map(item => <li key={item}><a href="#contact"><ArrowUpRight size={13} /><span>{item}</span></a></li>)}</ul><a href="#contact" className="service-link">Let’s talk {group.short.toLowerCase()} <ArrowUpRight size={18} /></a>
    </article>)}<article className="service-cta"><Sparkles size={28} /><h3>Big ambition?<br />Let’s build<br />the whole engine.</h3><p>End-to-end growth management & strategic innovation.</p><Button asChild variant="secondary"><a href="#contact">Find your next move <ArrowUpRight size={17} /></a></Button><DoorMark className="service-cta-mark" /></article></div>
  </div></section>;
}

const steps = [
  ["The Audit", "Funnel analysis, leak detection, and attribution check."],
  ["Infrastructure Build", "Web development, tracking pixels, CAPI, and WhatsApp CRM."],
  ["High-Velocity Deployment", "Google/Meta campaigns, prompt targeting, and AEO schema."],
  ["Compounding Scale", "Bi-weekly sprint reviews and ROAS optimization."],
];
function Workflow() {
  return <section className="workflow-section section-space"><div className="page-width"><div className="section-heading"><div><span className="eyebrow">THE MARKETDOOR METHOD</span><h2>Good growth isn’t luck.<br />It’s a system.</h2></div><p>Four deliberate steps. An engine that gets stronger with every cycle.</p></div><div className="workflow-grid">{steps.map(([title, detail], i) => <div key={title} className="workflow-step"><div className="workflow-step-top"><span>0{i + 1}</span>{i < 3 ? <ArrowRight size={23} /> : <ArrowUpRight size={23} />}</div><h3>{title}</h3><p>{detail}</p></div>)}</div></div></section>;
}

const faqs = [
  ["Do we own our Google & Meta ad accounts?", "Yes. Your business owns 100% of its ad accounts and data assets. Marketdoor works through partner access, so you stay in control."],
  ["Can you connect WhatsApp to our existing CRM?", "We scope the WhatsApp Business API integration around your CRM, lead qualification, chat routing, and approved messaging workflows. Business verification and phone-number requirements are checked during the audit."],
  ["How long does it take to appear in AI search answers?", "Citation timing varies by your existing authority, competition, and how each answer engine discovers and selects sources. We assess your starting point during the audit; a specific timeline or placement cannot be guaranteed."],
  ["Is high-profile and political work kept confidential?", "Confidentiality and NDA requirements are agreed before sensitive information is shared. The scope of access and communications is defined with your team for high-profile and political engagements."],
];
function FAQ() {
  return <section className="faq-section section-space"><div className="page-width faq-layout"><div><span className="eyebrow">CLEAR ANSWERS. NO FINE PRINT.</span><h2>Before we<br />open the door.</h2><p>Something else on your mind?</p><a href="mailto:marketdoorindia@gmail.com" className="text-link">Talk to our team <ArrowUpRight size={17} /></a></div><Accordion type="single" collapsible className="faq-accordion">{faqs.map(([question, answer], i) => <AccordionItem key={question} value={`faq-${i}`}><AccordionTrigger><span>{question}</span><Plus className="faq-plus" size={18} /></AccordionTrigger><AccordionContent>{answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>;
}

function Contact() {
  const [service, setService] = useState("");
  const [draft, setDraft] = useState<string | null>(null);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!service) { toast.error("Please select a service."); return; }
    const values = new FormData(event.currentTarget);
    const link = prepareInquiry(String(values.get("name") ?? ""), String(values.get("reach") ?? ""), service, String(values.get("budget") ?? ""));
    setDraft(link);
    toast.success("Your inquiry is ready to send.", { description: "Send your details by email to complete your request." });
  };
  return <section id="contact" className="contact-section section-space"><div className="page-width contact-grid"><div className="contact-copy"><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Ready to open<br />some new doors<span className="text-primary">?</span></h2><p>Tell us where you want to go.<br />Let’s find the smartest way to get there.</p><div className="contact-links"><a href="mailto:marketdoorindia@gmail.com"><Mail size={19} /><span>marketdoorindia@gmail.com</span><ArrowUpRight size={16} /></a><a href="tel:+919334730782"><Phone size={19} /><span>+91 9334730782</span><ArrowUpRight size={16} /></a><a href="tel:+919236879739"><Phone size={19} /><span>+91 92368 79739</span><ArrowUpRight size={16} /></a></div><div className="whatsapp-links"><Button asChild variant="outline"><a href={WA1} target="_blank" rel="noreferrer"><MessageCircle size={17} />WhatsApp 9334730782</a></Button><Button asChild variant="outline"><a href={WA2} target="_blank" rel="noreferrer"><MessageCircle size={17} />WhatsApp 9236879739</a></Button></div></div>
    <form className="inquiry-form" onSubmit={onSubmit}><h3>Your free growth audit.</h3><p>A fresh perspective on your next big opportunity.</p><div className="form-field"><Label htmlFor="name">Full Name</Label><Input id="name" name="name" autoComplete="name" placeholder="Your full name" required /></div><div className="form-field"><Label htmlFor="reach">WhatsApp Number/Email</Label><Input id="reach" name="reach" placeholder="Where can we reach you?" required /></div><div className="form-field"><Label htmlFor="service">Service Needed</Label><Select value={service} onValueChange={setService}><SelectTrigger id="service" className="w-full"><SelectValue placeholder="Choose your growth lever" /></SelectTrigger><SelectContent>{inquiryServices.map(item => <SelectItem value={item} key={item}>{item}</SelectItem>)}</SelectContent></Select></div><div className="form-field"><Label htmlFor="budget">Estimated Monthly Budget</Label><Input id="budget" name="budget" placeholder="e.g. ₹1,00,000" required /></div><Button size="lg" type="submit" className="w-full">Get My Free Growth Audit <ArrowUpRight size={18} /></Button>{draft && <div className="inquiry-ready" role="status"><span><Check size={16} /> Your inquiry is ready.</span><Button asChild variant="outline" className="w-full"><a href={draft}>Send inquiry by email <Mail size={16} /></a></Button></div>}<span className="form-reassurance"><ShieldCheck size={13} /> No pressure. Just possibilities.</span></form>
  </div></section>;
}

function Index() {
  return <div className="min-h-screen bg-background text-foreground"><Header /><main><Hero /><Proof /><Services /><Workflow /><FAQ /><Contact /></main><footer className="site-footer"><div className="page-width"><div className="footer-top"><Logo /><span>Your growth = our growth.</span><a href="#top" className="text-link">Back to top <ArrowUpRight size={16} /></a></div><div className="footer-bottom"><p>© {new Date().getFullYear()} Marketdoor. All rights reserved.</p><span>Performance. Discovery. Possibility.</span></div></div></footer><a href={WA2} target="_blank" rel="noreferrer" aria-label="Contact our expert SAIYAM on WhatsApp" className="floating-whatsapp"><span className="floating-whatsapp-button"><MessageCircle size={32} /></span><span className="floating-whatsapp-label">Contact our expert <strong>SAIYAM</strong></span></a></div>;
}
