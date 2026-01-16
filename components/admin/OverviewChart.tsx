"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

interface OverviewChartProps {
    data: { date: string; sales: number }[];
}

export function OverviewChart({ data }: OverviewChartProps) {
    return (
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
                <XAxis
                    dataKey="date"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip
                    content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                            return (
                                <div className="bg-[#1a1a1a] border border-[#333] p-2 rounded shadow-xl">
                                    <span className="text-[#f5f5f5] text-xs font-medium">
                                        Sales: ₹{payload[0].value}
                                    </span>
                                </div>
                            );
                        }
                        return null;
                    }}
                    cursor={{ fill: "#333333", opacity: 0.4 }}
                />
                <Bar
                    dataKey="sales"
                    fill="#D4AF37"
                    radius={[4, 4, 0, 0]}
                />
            </BarChart>
        </ResponsiveContainer>
    );
}
