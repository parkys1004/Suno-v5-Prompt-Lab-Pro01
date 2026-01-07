
import React from 'react';
import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from 'recharts';

interface RadarChartProps {
  data: number[];
  color: string;
}

const RadarChart: React.FC<RadarChartProps> = ({ data, color }) => {
  const chartData = [
    { subject: '에너지', value: data[0] },
    { subject: '전자음', value: data[1] },
    { subject: '어쿠스틱', value: data[2] },
    { subject: '분위기', value: data[3] },
    { subject: '복잡성', value: data[4] },
  ];

  return (
    <div className="w-full h-[320px]">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12, fontWeight: 700 }} />
          <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
          <Radar
            name="Genre Attributes"
            dataKey="value"
            stroke={color}
            fill={color}
            fillOpacity={0.15}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RadarChart;
