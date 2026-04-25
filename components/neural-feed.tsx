"use client";

import { Activity, Mic } from "lucide-react";

export function NeuralFeed() {
  return (
    <div className="stat-card rounded-xl p-6">
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <Activity className="w-5 h-5 text-primary" />
          <h3 className="font-mono font-bold text-lg text-foreground tracking-wide">
            Real-Time Neural Feed
          </h3>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 rounded bg-secondary border border-border">
            <span className="font-mono text-xs text-muted-foreground">
              V2.4_EN
            </span>
          </div>
          
          {/* Notification dot */}
          <div className="relative">
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-500" />
          </div>
          
          {/* Voice Button */}
          <button className="w-12 h-12 rounded-full bg-primary flex items-center justify-center glow-cyan transition-transform hover:scale-105">
            <Mic className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}
