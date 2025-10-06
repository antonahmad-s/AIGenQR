import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnalyticsCard } from "@/components/analytics-card";
import { ScanChart } from "@/components/scan-chart";
import { DeviceBreakdown } from "@/components/device-breakdown";
import { Eye, MousePointerClick, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function Analytics() {
  const handleExport = () => {
    console.log("Export analytics data");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
              <p className="text-muted-foreground">
                Track your QR code performance in real-time
              </p>
            </div>
            <Button onClick={handleExport} className="gap-2" data-testid="button-export">
              <Download className="h-4 w-4" />
              Export Data
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <AnalyticsCard
              title="Total Scans"
              value="12,543"
              icon={Eye}
              trend={{ value: 12.5, isPositive: true }}
            />
            <AnalyticsCard
              title="Click Rate"
              value="8.4%"
              icon={MousePointerClick}
              trend={{ value: 3.2, isPositive: true }}
            />
            <AnalyticsCard
              title="Unique Users"
              value="8,231"
              icon={Users}
              trend={{ value: 8.1, isPositive: true }}
            />
            <AnalyticsCard
              title="Growth"
              value="+24%"
              icon={TrendingUp}
              trend={{ value: 5.3, isPositive: true }}
            />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ScanChart />
            <DeviceBreakdown />
          </div>
          
          <div className="bg-card rounded-lg border p-6">
            <h3 className="text-xl font-semibold mb-4">Recent Scans</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium">Time</th>
                    <th className="text-left py-3 px-4 text-sm font-medium">Device</th>
                    <th className="text-left py-3 px-4 text-sm font-medium">Location</th>
                    <th className="text-left py-3 px-4 text-sm font-medium">Browser</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { time: "2 min ago", device: "Mobile", location: "New York, US", browser: "Chrome" },
                    { time: "5 min ago", device: "Desktop", location: "London, UK", browser: "Firefox" },
                    { time: "12 min ago", device: "Tablet", location: "Tokyo, JP", browser: "Safari" },
                    { time: "18 min ago", device: "Mobile", location: "Paris, FR", browser: "Chrome" },
                    { time: "25 min ago", device: "Desktop", location: "Berlin, DE", browser: "Edge" },
                  ].map((scan, index) => (
                    <tr key={index} className="border-b last:border-b-0 hover-elevate">
                      <td className="py-3 px-4 text-sm">{scan.time}</td>
                      <td className="py-3 px-4 text-sm">{scan.device}</td>
                      <td className="py-3 px-4 text-sm">{scan.location}</td>
                      <td className="py-3 px-4 text-sm">{scan.browser}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
