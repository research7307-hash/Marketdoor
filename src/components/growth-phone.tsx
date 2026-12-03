import { useState } from "react";
import { ArrowUpRight, MessageCircle, Pause, Play, Signal, Wifi, BatteryFull, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import reelImage from "@/assets/growth-reel.jpg";

export function GrowthPhone() {
  const [paused, setPaused] = useState(false);
  return <div className={`phone-showcase ${paused ? "showcase-paused" : ""}`}>
    <div className="phone-frame" aria-label="Illustrative campaign preview">
      <div className="phone-screen">
        <div className="phone-status"><span>9:41</span><div className="phone-island" /><span><Signal size={10} /><Wifi size={10} /><BatteryFull size={14} /></span></div>
        <div className="reel-creative"><img src={reelImage} alt="Emerald perfume bottle and calla lily in an illustrative product campaign" width={768} height={1024} /><div className="reel-top"><span>STUDIO / 01</span><span>CAMPAIGN PREVIEW</span></div><div className="reel-copy"><span>A little more</span><strong>extraordinary.</strong><span className="reel-shop">Discover the collection <ArrowUpRight size={12} /></span></div><Heart size={17} className="reel-heart" /></div>
        <div className="phone-lead"><span className="phone-lead-icon"><MessageCircle size={16} /></span><div><strong>New WhatsApp lead</strong><span>“I’d love to know more.”</span></div><span className="phone-lead-dot" /></div>
        <div className="phone-results"><div><span>RETURN ON AD SPEND</span><strong>4.8<small>×</small><ArrowUpRight size={20} /></strong></div><svg viewBox="0 0 100 45" aria-hidden="true"><path className="chart-area" d="M0 43 13 36 25 38 38 27 50 30 64 17 75 20 88 7 100 2V45H0Z" /><path className="chart-line" d="m0 43 13-7 12 2 13-11 12 3 14-13 11 3 13-13 12-5" /></svg></div>
        <div className="phone-bottom"><span>ILLUSTRATIVE RESULTS</span><Button variant="ghost" size="icon" className="phone-play" aria-label={paused ? "Play campaign preview" : "Pause campaign preview"} title={paused ? "Play campaign preview" : "Pause campaign preview"} onClick={() => setPaused(value => !value)}>{paused ? <Play size={12} /> : <Pause size={12} />}</Button></div>
      </div>
    </div>
    <span className="phone-caption"><span /> Attention. Conversation. Conversion.</span>
  </div>;
}