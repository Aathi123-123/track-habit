"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from "recharts"

interface WeeklyProgressProps {
  data: {
    name: string;
    total: number;
    fullDate?: string;
  }[];
}

export function WeeklyProgress({ data }: WeeklyProgressProps) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data}>
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip 
          cursor={{fill: 'transparent'}}
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-popover border text-popover-foreground shadow-sm rounded-lg p-2 text-xs">
                    <span className="font-bold">{payload[0].value}</span> habits completed
                </div>
              );
            }
            return null;
          }}
        />
        <Bar
          dataKey="total"
          fill="currentColor"
          radius={[4, 4, 4, 4]}
          className="fill-primary"
          barSize={32}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
