"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [time, setTime] = useState<string>("00:00:00");
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
      setDate(
        now.toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }).toUpperCase().replace(",", "")
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="flex items-center justify-between px-8 py-4">
      {/* Title Section */}
      <div>
        <h2 className="text-2xl font-mono font-bold tracking-wide text-foreground">
          Overview
        </h2>
        <div className="flex items-center gap-2 mt-1">
          <span className="w-2 h-2 rounded-full bg-success status-dot" />
          <span className="text-xs font-mono text-muted-foreground tracking-wider">
            SYSTEMS NOMINAL // ZANZIBAR NODE 01
          </span>
        </div>
      </div>

      {/* Time and User */}
      <div className="flex items-center gap-6">
        {/* Digital Clock */}
        <div className="text-right">
          <div className="font-mono text-2xl font-bold tracking-widest text-foreground">
            {time.split(":").map((segment, i) => (
              <span key={i}>
                {i > 0 && <span className="text-primary">:</span>}
                {segment}
              </span>
            ))}
          </div>
          <div className="text-xs font-mono text-muted-foreground tracking-wider">
            {date}
          </div>
        </div>

        {/* User Badge */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-secondary border border-border">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-xs font-mono font-bold text-primary">RE</span>
          </div>
          <span className="font-mono text-sm text-foreground">Admin</span>
        </div>
      </div>
    </header>
  );
}
