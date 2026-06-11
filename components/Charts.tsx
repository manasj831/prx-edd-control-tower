"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell, Pie, PieChart } from "recharts";

type ChartRow = { name: string; value: number };

export function SimpleBarChart({ data }: { data: ChartRow[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid rgba(0,0,0,.08)" }} />
          <Bar dataKey="value" radius={[12, 12, 0, 0]}>
            {data.map((_, index) => <Cell key={index} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DonutChart({ data }: { data: ChartRow[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={70} outerRadius={105} paddingAngle={3}>
            {data.map((_, index) => <Cell key={index} />)}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid rgba(0,0,0,.08)" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
