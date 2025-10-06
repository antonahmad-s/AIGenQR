import { Eye } from "lucide-react";
import { AnalyticsCard } from "../analytics-card";

export default function AnalyticsCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <AnalyticsCard
        title="Total Scans"
        value="12,543"
        icon={Eye}
        trend={{ value: 12.5, isPositive: true }}
      />
    </div>
  );
}
