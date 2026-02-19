import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface SparkLineProps {
  data: { value: number }[];
  color: string;
  height?: number;
}

export const SparkLine: React.FC<SparkLineProps> = ({ data, color, height = 40 }) => {
  return (
    <div style={{ width: '80px', height: `${height}px` }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            strokeWidth={2} 
            dot={false} 
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};