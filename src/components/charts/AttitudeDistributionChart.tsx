import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { Attitude } from '../../types';
import { ATTITUDE_CHART_COLORS, ATTITUDE_ORDER } from '../../utils/sentiment';
import type { AttitudeDistributionRow } from '../../utils/selectors';
import { axisTick, CHART_GRID, tooltipStyle } from './chartTheme';

export function AttitudeDistributionChart({
  data,
  height = 220,
}: {
  data: AttitudeDistributionRow[];
  height?: number;
}) {
  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -24 }}>
          <CartesianGrid stroke={CHART_GRID} vertical={false} />
          <XAxis dataKey="attitude" tick={axisTick} axisLine={false} tickLine={false} interval={0} />
          <YAxis
            allowDecimals={false}
            domain={[0, Math.max(8, ...data.map((row) => row.count))]}
            tick={axisTick}
            axisLine={false}
            tickLine={false}
            width={32}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            cursor={{ fill: '#F8FAFC' }}
            formatter={(value) => [`${value} group(s)`, 'Latest sentiment']}
          />
          <Bar dataKey="count" radius={[5, 5, 0, 0]} maxBarSize={46} isAnimationActive={false}>
            {data.map((row) => (
              <Cell
                key={row.attitude}
                fill={ATTITUDE_CHART_COLORS[row.attitude as Attitude] ?? '#94A3B8'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <p className="sr-only">
        Distribution across {ATTITUDE_ORDER.join(', ')}.
      </p>
    </div>
  );
}
