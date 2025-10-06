import { Card } from "./ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

export function ScanChart() {
  const data = [
    { date: "Mon", scans: 120 },
    { date: "Tue", scans: 180 },
    { date: "Wed", scans: 145 },
    { date: "Thu", scans: 220 },
    { date: "Fri", scans: 280 },
    { date: "Sat", scans: 190 },
    { date: "Sun", scans: 160 },
  ];

  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold mb-6">Scan Activity</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="date" 
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "0.5rem"
            }}
          />
          <Area 
            type="monotone" 
            dataKey="scans" 
            stroke="hsl(var(--chart-1))" 
            strokeWidth={2}
            fill="url(#colorScans)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
