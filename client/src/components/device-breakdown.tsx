import { Card } from "./ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

export function DeviceBreakdown() {
  const data = [
    { name: "Mobile", value: 65, color: "hsl(var(--chart-1))" },
    { name: "Desktop", value: 25, color: "hsl(var(--chart-2))" },
    { name: "Tablet", value: 10, color: "hsl(var(--chart-3))" },
  ];

  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold mb-6">Device Types</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "0.5rem"
            }}
          />
          <Legend 
            verticalAlign="bottom"
            height={36}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
