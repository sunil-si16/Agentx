// components/charts/TrafficChart.tsx
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface TrafficData {
  date: string;
  value: number;
}

interface TrafficChartProps {
  data: TrafficData[];
}

const TrafficChart: React.FC<TrafficChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-secondary)" />
        <XAxis dataKey="date" stroke="var(--color-text-secondary)" />
        <YAxis stroke="var(--color-text-secondary)" />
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
        <Line type="monotone" dataKey="value" stroke="var(--color-primary)" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default TrafficChart;