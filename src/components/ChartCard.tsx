"use client";

import Card from "@/components/ui/Card";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

type ChartPoint = {
  label: string;
  value: number;
};

type ChartCardProps = {
  title: string;
  data?: ChartPoint[];
  xKey?: string;
  yKey?: string;
};

const sampleData: ChartPoint[] = [
  { label: "Mon", value: 12 },
  { label: "Tue", value: 18 },
  { label: "Wed", value: 10 },
  { label: "Thu", value: 22 },
  { label: "Fri", value: 16 },
  { label: "Sat", value: 28 },
  { label: "Sun", value: 20 }
];

export default function ChartCard({ title, data, xKey = "label", yKey = "value" }: ChartCardProps) {
  const chartData = data && data.length ? data : sampleData;

  return (
    <Card className="flex flex-col gap-4">
      <p className="text-sm font-semibold">{title}</p>
      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="moss" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1f7a4a" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#1f7a4a" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey={xKey} tickLine={false} axisLine={false} fontSize={12} />
            <YAxis tickLine={false} axisLine={false} fontSize={12} />
            <Tooltip cursor={{ stroke: "#94a3b8" }} />
            <Area type="monotone" dataKey={yKey} stroke="#1f7a4a" fill="url(#moss)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
