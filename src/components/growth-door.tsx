import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DoorMark({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 44 44" className={className} fill="none" aria-hidden="true"><path d="M4 39V5L22 20 40 5v34H29V23l-7 6-7-6v16H4Z" fill="currentColor" /><path d="m22 30 7-6v15l-7 3V30Z" fill="var(--amber)" /></svg>;
}

function Bird() {
  return <svg viewBox="0 0 240 180" className="growth-bird" aria-hidden="true"><path d="M96 107C67 85 28 92 5 67c35 2 43-4 63-17 6-25-4-38-13-46 49 5 80 35 80 68 12-10 28-13 41-8 20 7 24 24 18 38l31 12-39 3c-17 33-64 46-95 26l-39 25 12-39-30 2 35-20Z" fill="var(--primary)" stroke="var(--foreground)" strokeWidth="3" strokeLinejoin="round"/><path d="M79 61c10 18 24 30 44 32M85 113c13 7 29 6 42 0" fill="none" stroke="var(--primary-foreground)" strokeWidth="3" strokeLinecap="round"/><path d="m194 102 31 12-39 3Z" fill="var(--amber)" stroke="var(--foreground)" strokeWidth="3"/><circle cx="172" cy="87" r="4" fill="var(--primary-foreground)"/><path d="m33 106-19 8m32 8-15 10M45 38 32 24" stroke="var(--foreground)" strokeWidth="3" strokeLinecap="round"/></svg>;
}

export function GrowthDoor() {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  return <div className={`door-stage ${open ? "door-is-open" : ""}`}>
    <div className="stage-caption stage-caption-left"><span className="caption-dot" /> More than clicks.<br /><strong>Real momentum.</strong><svg viewBox="0 0 100 55" aria-hidden="true"><path d="M4 5q60-5 75 40m-15-6 15 6 5-16" /></svg></div>
    <div className="door-scene">
      <div className="door-floor-light" />
      <div className="door-ground" />
      <div className="door-frame" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <div className="door-interior"><span className="door-glow" /></div>
        <Button variant="ghost" className="door-panel" aria-label="Open the growth door" aria-pressed={open} onClick={() => setPinned(value => !value)} onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}>
          <span className="door-inset door-inset-top" /><span className="door-inset door-inset-bottom"><DoorMark className="door-monogram" /></span><span className="door-inset door-inset-side" />
          <span className="door-lock"><span className="door-lever" /><span className="door-keyhole" /></span>
        </Button>
      </div>
      <div className="door-threshold" />
    </div>
    <div className="bird-reveal"><Bird /><div className="growth-bubble">YOUR GROWTH<br /><span>= OUR GROWTH</span><span className="bubble-star">✦</span></div></div>
    <div className="stage-caption stage-caption-right"><ArrowUpRight /><span>Built to open<br /><strong>new possibilities.</strong></span></div>
  </div>;
}