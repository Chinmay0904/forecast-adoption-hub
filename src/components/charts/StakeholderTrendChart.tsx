import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { SentimentEntry, Stakeholder } from '../../types';
import { axisTick, CHART_GRID, SERIES_COLORS, tooltipStyle } from './chartTheme';

export function StakeholderTrendChart({
  stakeholders,
  entries,
  selectedId,
  height = 300,
}: {
  stakeholders: Stakeholder[];
  entries: SentimentEntry[];
  selectedId: string;
  height?: number;
}) {
  const visible = selectedId === 'all' ? stakeholders : stakeholders.filter((s) => s.id === selectedId);
  const weeks = [...new Set(entries.map((entry) => entry.week))].sort((a, b) => a - b);
  const data = weeks.map((week) => {
    const row: Record<string, string | number> = { label: `W${week}`, week };
    visible.forEach((stakeholder) => {
      const found = entries.find(
        (entry) => entry.stakeholderId === stakeholder.id && entry.week === week,
      );
      if (found) row[stakeholder.id] = found.score;
    });
    return row;
  });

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
          <Tooltip
            contentStyle={tooltipStyle}
            labelFormatter={(label) => `Week ${String(label).replace('W', '')}`}
            formatter={(value, name) => {
              const stakeholder = stakeholders.find((item) => item.id === name);
              return [`${value} / 5`, stakeholder?.shortName ?? String(name)];
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
            formatter={(value) =>
              stakeholders.find((stakeholder) => stakeholder.id === value)?.shortName ?? String(value)
            }
          />
          {visible.map((stakeholder, index) => (
            <Line
              key={stakeholder.id}
              type="monotone"
              dataKey={stakeholder.id}
              name={stakeholder.id}
              isAnimationActive={false}
              stroke={SERIES_COLORS[stakeholders.indexOf(stakeholder) % SERIES_COLORS.length]}
              strokeWidth={selectedId === 'all' ? 2 : 2.5}
              dot={{ r: 3, fill: '#FFFFFF', strokeWidth: 2, stroke: SERIES_COLORS[index % SERIES_COLORS.length] }}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
