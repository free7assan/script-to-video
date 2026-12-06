"use client";

import { useId } from "react";

export interface LineSeries {
  label: string;
  color: string;
  values: number[];
  fill?: boolean;
}

export interface BarSeries {
  label: string;
  color: string;
  values: number[];
}

/**
 * Y-axis tick values for a chart whose maximum is `max`. Small maxima would
 * otherwise collapse to duplicates (max=1 -> 0, 1, 1), which breaks React keys.
 */
export function axisTicks(max: number): number[] {
  const top = Math.max(1, Math.ceil(max));
  const steps = top <= 2 ? top : 2;
  const values = new Set<number>();
  for (let i = 0; i <= steps; i++) values.add(Math.round((top * i) / steps));
  return [...values];
}

export function Legend({ items }: { items: Array<{ label: string; color: string }> }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <span className="w-2 h-2 rounded-full" style={{ background: item.color }} />
          {item.label}
        </span>
      ))}
    </div>
  );
}

export function LineChart({
  labels,
  series,
  height = 220,
}: {
  labels: string[];
  series: LineSeries[];
  height?: number;
}) {
  const gradientId = useId().replace(/:/g, "");
  const width = 800;
  const pad = { top: 14, right: 14, bottom: 26, left: 44 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = Math.max(1, ...series.flatMap((s) => s.values));
  const x = (i: number) =>
    pad.left + (labels.length > 1 ? (i / (labels.length - 1)) * plotW : plotW / 2);
  const y = (v: number) => pad.top + plotH - (v / max) * plotH;
  const ticks = axisTicks(max);
  const labelEvery = Math.max(1, Math.ceil(labels.length / 8));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img">
      {ticks.map((tick) => (
        <g key={tick}>
          <line
            x1={pad.left}
            x2={width - pad.right}
            y1={y(tick)}
            y2={y(tick)}
            stroke="currentColor"
            strokeOpacity={0.08}
            strokeDasharray="3 4"
          />
          <text x={pad.left - 8} y={y(tick) + 3} textAnchor="end" fontSize={10} fill="currentColor" fillOpacity={0.45}>
            {tick}
          </text>
        </g>
      ))}

      {series.map((s, si) => {
        const points = s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ");
        return (
          <g key={s.label}>
            {s.fill && (
              <>
                <defs>
                  <linearGradient id={`${gradientId}-${si}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={s.color} stopOpacity={0.28} />
                    <stop offset="100%" stopColor={s.color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <polygon
                  points={`${pad.left},${pad.top + plotH} ${points} ${x(s.values.length - 1)},${pad.top + plotH}`}
                  fill={`url(#${gradientId}-${si})`}
                />
              </>
            )}
            <polyline
              points={points}
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {s.values.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={2.4} fill={s.color}>
                <title>{`${labels[i]} · ${s.label}: ${v}`}</title>
              </circle>
            ))}
          </g>
        );
      })}

      {labels.map((label, i) =>
        i % labelEvery === 0 || i === labels.length - 1 ? (
          <text
            key={`${label}-${i}`}
            x={x(i)}
            y={height - 8}
            textAnchor="middle"
            fontSize={10}
            fill="currentColor"
            fillOpacity={0.45}
          >
            {label}
          </text>
        ) : null
      )}
    </svg>
  );
}

export function StackedBars({
  labels,
  series,
  height = 220,
}: {
  labels: string[];
  series: BarSeries[];
  height?: number;
}) {
  const width = 800;
  const pad = { top: 14, right: 14, bottom: 26, left: 44 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const totals = labels.map((_, i) => series.reduce((sum, s) => sum + (s.values[i] ?? 0), 0));
  const max = Math.max(1, ...totals);
  const slot = plotW / Math.max(labels.length, 1);
  const barW = Math.max(2, Math.min(18, slot * 0.62));
  const labelEvery = Math.max(1, Math.ceil(labels.length / 8));
  const ticks = axisTicks(max);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img">
      {ticks.map((tick) => {
        const yPos = pad.top + plotH - (tick / max) * plotH;
        return (
          <g key={tick}>
            <line
              x1={pad.left}
              x2={width - pad.right}
              y1={yPos}
              y2={yPos}
              stroke="currentColor"
              strokeOpacity={0.08}
              strokeDasharray="3 4"
            />
            <text x={pad.left - 8} y={yPos + 3} textAnchor="end" fontSize={10} fill="currentColor" fillOpacity={0.45}>
              {tick}
            </text>
          </g>
        );
      })}

      {labels.map((label, i) => {
        const center = pad.left + slot * i + slot / 2;
        let cursor = pad.top + plotH;
        return (
          <g key={`${label}-${i}`}>
            {series.map((s) => {
              const value = s.values[i] ?? 0;
              if (value <= 0) return null;
              const h = (value / max) * plotH;
              cursor -= h;
              return (
                <rect
                  key={s.label}
                  x={center - barW / 2}
                  y={cursor}
                  width={barW}
                  height={h}
                  rx={1.5}
                  fill={s.color}
                >
                  <title>{`${label} · ${s.label}: ${value}`}</title>
                </rect>
              );
            })}
            {(i % labelEvery === 0 || i === labels.length - 1) && (
              <text
                x={center}
                y={height - 8}
                textAnchor="middle"
                fontSize={10}
                fill="currentColor"
                fillOpacity={0.45}
              >
                {label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function Donut({
  data,
  centerLabel,
  centerValue,
}: {
  data: Array<{ label: string; value: number; color: string }>;
  centerLabel: string;
  centerValue: string | number;
}) {
  const size = 180;
  const radius = 68;
  const stroke = 18;
  const cx = size / 2;
  const cy = size / 2;
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex items-center gap-5">
      <div className="relative shrink-0">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img">
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.08}
            strokeWidth={stroke}
          />
          {total > 0 &&
            data.map((d) => {
              const length = (d.value / total) * circumference;
              const dash = `${Math.max(length - 2, 0)} ${circumference - Math.max(length - 2, 0)}`;
              const el = (
                <circle
                  key={d.label}
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke={d.color}
                  strokeWidth={stroke}
                  strokeDasharray={dash}
                  strokeDashoffset={-offset}
                  strokeLinecap="butt"
                  transform={`rotate(-90 ${cx} ${cy})`}
                >
                  <title>{`${d.label}: ${d.value}`}</title>
                </circle>
              );
              offset += length;
              return el;
            })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xl font-display font-bold">{centerValue}</span>
          <span className="text-[10px] text-muted-foreground">{centerLabel}</span>
        </div>
      </div>
      <div className="space-y-1.5 min-w-0">
        {data.map((d) => (
          <div key={d.label} className="flex items-center gap-2 text-[11px]">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
            <span className="truncate text-muted-foreground">{d.label}</span>
            <span className="ml-auto font-medium tabular-nums">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Sparkline({ values, color }: { values: number[]; color: string }) {
  const width = 120;
  const height = 34;
  if (values.length < 2) return <svg width={width} height={height} />;
  const max = Math.max(1, ...values);
  const points = values
    .map((v, i) => `${(i / (values.length - 1)) * width},${height - (v / max) * (height - 4) - 2}`)
    .join(" ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" aria-hidden>
      <polyline points={points} fill="none" stroke={color} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
