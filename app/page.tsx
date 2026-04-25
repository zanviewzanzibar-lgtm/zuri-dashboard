import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { StatCard } from "@/components/stat-card";
import { NeuralFeed } from "@/components/neural-feed";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <Header />

        {/* Dashboard Content */}
        <div className="flex-1 px-8 py-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <StatCard
              label="Daily Revenue"
              value="$128,430"
              subValue="+14.2%"
              subValueColor="green"
            />
            <StatCard
              label="Room Occupancy"
              value="94%"
              subValue="87/100"
              subValueColor="cyan"
            />
            <StatCard
              label="Active Network"
              value="142 Staff"
              subValue="Live Now"
              subValueColor="cyan"
            />
            <StatCard
              label="Guest Sat."
              value="4.92"
              subValue="Global Top 1%"
              subValueColor="cyan"
            />
          </div>

          {/* Neural Feed */}
          <NeuralFeed />
        </div>
      </main>
    </div>
  );
}
