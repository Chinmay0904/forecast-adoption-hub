import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { SentimentEntry } from '../../types';
import { averageByCheckpoint } from '../../utils/sentiment';
import { axisTick, CHART_GRID, tooltipStyle } from './chartTheme';

export function SentimentTrendChart({
  entries,
  height = 250,
}: {
  entries: SentimentEntry[];
  height?: number;
}) {
  const data = averageByCheckpoint(entries).map((row) => ({
    ...row,
    label: row.week === 0 ? 'W0' : `W${row.week}`,
  }));

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -20 }}>
          <CartesianGrid stroke={CHART_GRID} vertical={false} />
          <XAxis dataKey="label" tick={axisTick} axisLine={false} tickLine={false} />
          <YAxis
            domain={[1, 5]}
            ticks={[1, 2, 3, 4, 5]}
            tick={axisTick}
            axisLine={false}
            tickLine={false}
            width={32}
          />
          <ReferenceLine y={3} stroke="#CBD5E1" strokeDasharray="4 4" />
          <Tooltip
            contentStyle={tooltipStyle}
            labelFormatter={(label) => `Week ${String(label).replace('W', '')}`}
            formatter={(value) => [`${value} / 5`, 'Average sentiment']}
          />
          <Line
            type="monotone"
            dataKey="average"
            name="Average sentiment"
            isAnimationActive={false}
            stroke="#2563EB"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#FFFFFF', stroke: '#2563EB', strokeWidth: 2 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
