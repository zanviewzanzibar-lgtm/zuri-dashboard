"use client";

import { Cpu, Users, Shield, DollarSign, Brain } from "lucide-react";

const navItems = [
  { label: "Command Center", icon: Cpu, active: true },
  { label: "Staff Network", icon: Users, active: false },
  { label: "Security Grid", icon: Shield, active: false },
  { label: "Revenue Engine", icon: DollarSign, active: false },
  { label: "Cognitive Core", icon: Brain, active: false },
];

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center glow-cyan">
          <Cpu className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="font-mono font-bold text-lg tracking-wider text-foreground">
            ZURI AI
          </h1>
          <p className="text-xs font-mono text-primary tracking-widest">
            GRAND AZURE
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <button
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all font-mono text-sm tracking-wide ${
                  item.active
                    ? "nav-active text-primary glow-text-cyan"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
