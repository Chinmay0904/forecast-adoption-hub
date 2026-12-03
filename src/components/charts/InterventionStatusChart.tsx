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
import type { InterventionCountRow } from '../../utils/selectors';
import { axisTick, CHART_GRID, tooltipStyle } from './chartTheme';

const STATUS_COLORS: Record<string, string> = {
  Open: '#D97706',
  'In Progress': '#2563EB',
  Completed: '#16A34A',
};

export function InterventionStatusChart({
  data,
  height = 200,
}: {
  data: InterventionCountRow[];
  height?: number;
}) {
  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, bottom: 0, left: 6 }}>
          <CartesianGrid stroke={CHART_GRID} horizontal={false} />
          <XAxis type="number" allowDecimals={false} tick={axisTick} axisLine={false} tickLine={false} />
          <YAxis
            type="category"
            dataKey="status"
            tick={axisTick}
            axisLine={false}
            tickLine={false}
            width={78}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            cursor={{ fill: '#F8FAFC' }}
            formatter={(value) => [`${value} intervention(s)`, 'Count']}
          />
          <Bar dataKey="count" radius={[0, 5, 5, 0]} maxBarSize={22} isAnimationActive={false}>
            {data.map((row) => (
              <Cell key={row.status} fill={STATUS_COLORS[row.status] ?? '#94A3B8'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
