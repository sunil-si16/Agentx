// components/charts/ToolUsageChart.tsx
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface ToolUsageData {
  name: string;
  count: number;
}

interface ToolUsageChartProps {
  data: ToolUsageData[];
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const ToolUsageChart: React.FC<ToolUsageChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="count"
          nameKey="name"
          isAnimationActive={false} // Disable animation for CDATA
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--color-secondary)',
            borderColor: 'var(--color-primary)',
            borderRadius: '8px',
            color: 'var(--color-text)',
          }}
          labelStyle={{
            color: 'var(--color-primary)',
            fontWeight: 'bold',
          }}
          itemStyle={{
            color: 'var(--color-text)',
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default ToolUsageChart;