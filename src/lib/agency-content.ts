import { Megaphone, Sparkles } from "lucide-react";

export const serviceGroups = [
  { id: "paid-media", tone: "navy", menu: [{ title: "Google Ads", desc: "Search, Display, PMax & YouTube" }, { title: "Meta Ads", desc: "Facebook & Instagram acquisition" }, { title: "Commercial Ads", desc: "Product & service ad production" }, { title: "Retargeting & Attribution", desc: "Multi-channel, measured returns" }] as { title: string; desc: string; badge?: string }[], title: "Paid Media & Performance", short: "Paid media", icon: Megaphone, description: "The right message. The right audience. A measurable return.", items: ["Google Ads (Search, Display, Performance Max, YouTube)", "Meta Ads (Facebook & Instagram Acquisition)", "Product & Service Commercial Advertisements", "Multi-Channel Retargeting & Attribution"] },
  { id: "ai-discovery", tone: "lime", menu: [{ title: "ChatGPT Ads", desc: "Prompt intent bidding", badge: "NEW" }, { title: "AEO", desc: "Answer Engine Optimization", badge: "AI" }, { title: "GEO", desc: "Generative Engine Optimization" }, { title: "SEO & Local Map-Pack", desc: "Organic search that compounds" }] as { title: string; desc: string; badge?: string }[], title: "AI Search & Next-Gen Discovery", short: "AI discovery", icon: Sparkles, description: "Be the answer, not just another search result.", items: ["ChatGPT Search Ads & Prompt Intent Bidding", "Answer Engine Optimization (AEO)", "Generative Engine Optimization (GEO)", "Organic Search Engine Optimization (SEO & Local Map-Pack)"] },
];

export const inquiryServices = ["Google & Meta Ads", "Web Dev", "AEO & AI Ads", "WhatsApp Funnels", "Persona/Political Advisory", "End-to-End"];

export function prepareInquiry(name: string, reach: string, service: string, budget: string) {
  const body = `Full Name: ${name}\nWhatsApp Number/Email: ${reach}\nService Needed: ${service}\nEstimated Monthly Budget: ${budget}`;
  return `mailto:marketdoorindia@gmail.com?subject=${encodeURIComponent(`Growth Audit — ${service}`)}&body=${encodeURIComponent(body)}`;
}