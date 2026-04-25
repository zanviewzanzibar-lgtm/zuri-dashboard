interface StatCardProps {
  label: string;
  value: string;
  subValue: string;
  subValueColor?: "cyan" | "green" | "default";
}

export function StatCard({
  label,
  value,
  subValue,
  subValueColor = "default",
}: StatCardProps) {
  const subValueColorClass = {
    cyan: "text-primary",
    green: "text-success",
    default: "text-muted-foreground",
  }[subValueColor];

  return (
    <div className="stat-card rounded-xl p-6 relative overflow-hidden">
      {/* Corner indicator */}
      <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-secondary border border-border" />
      
      {/* Content */}
      <div className="space-y-3">
        <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
          {label}
        </p>
        <p className="text-3xl font-mono font-bold text-foreground tracking-tight">
          {value}
        </p>
        <p className={`text-sm font-mono ${subValueColorClass}`}>
          {subValue}
        </p>
      </div>
    </div>
  );
}
