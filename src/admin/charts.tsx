import React from "react";

/* ------------------------------------------------------------
   Lightweight hand-rolled SVG charts (Apple-clean, no deps)
   ------------------------------------------------------------ */

export const AreaChart: React.FC<{
  data: { label: string; value: number }[];
  height?: number;
  stroke?: string;
  fill?: string;
  format?: (n: number) => string;
}> = ({ data, height = 200, stroke = "#ff7a18", fill = "rgba(255,122,24,0.16)", format }) => {
  const w = 640;
  const h = height;
  const pad = { l: 8, r: 8, t: 14, b: 24 };
  const max = Math.max(...data.map((d) => d.value), 1);
  const min = Math.min(...data.map((d) => d.value), 0);
  const x = (i: number) => pad.l + (i * (w - pad.l - pad.r)) / Math.max(1, data.length - 1);
  const y = (v: number) => pad.t + (1 - (v - min) / Math.max(1, max - min)) * (h - pad.t - pad.b);

  const line = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(d.value)}`).join(" ");
  const area = `${line} L${x(data.length - 1)},${h - pad.b} L${x(0)},${h - pad.b} Z`;

  const last = data[data.length - 1];

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height }}>
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={fill} />
            <stop offset="100%" stopColor="rgba(255,122,24,0)" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75, 1].map((g) => (
          <line
            key={g}
            x1={pad.l}
            x2={w - pad.r}
            y1={pad.t + g * (h - pad.t - pad.b)}
            y2={pad.t + g * (h - pad.t - pad.b)}
            stroke="rgba(11,30,61,0.07)"
            strokeDasharray="3 5"
          />
        ))}

        <path d={area} fill="url(#areaFill)" />
        <path d={line} fill="none" stroke={stroke} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />

        {data.map((d, i) => (
          <g key={d.label + i}>
            {i === data.length - 1 && (
              <>
                <circle cx={x(i)} cy={y(d.value)} r={5.5} fill="#fff" stroke={stroke} strokeWidth={3} />
                <text
                  x={x(i)}
                  y={y(d.value) - 13}
                  textAnchor="end"
                  fontSize={13}
                  fontWeight={700}
                  fill="#0b1e3d"
                >
                  {format ? format(d.value) : d.value}
                </text>
              </>
            )}
            <text
              x={x(i)}
              y={h - 6}
              textAnchor="middle"
              fontSize={11}
              fill="#7c8aa3"
              fontWeight={600}
            >
              {d.label}
            </text>
          </g>
        ))}
      </svg>
      {last ? null : null}
    </div>
  );
};

export const BarChart: React.FC<{
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
}> = ({ data, height = 190, color = "#2f9bff" }) => {
  const w = 640;
  const h = height;
  const pad = { l: 8, r: 8, t: 14, b: 24 };
  const max = Math.max(...data.map((d) => d.value), 1);
  const bw = (w - pad.l - pad.r) / data.length;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height }}>
      {[0.5, 1].map((g) => (
        <line
          key={g}
          x1={pad.l}
          x2={w - pad.r}
          y1={pad.t + g * (h - pad.t - pad.b)}
          y2={pad.t + g * (h - pad.t - pad.b)}
          stroke="rgba(11,30,61,0.07)"
          strokeDasharray="3 5"
        />
      ))}
      {data.map((d, i) => {
        const bh = (d.value / max) * (h - pad.t - pad.b);
        const cx = pad.l + i * bw + bw / 2;
        return (
          <g key={d.label + i}>
            <rect
              x={cx - bw * 0.3}
              y={h - pad.b - bh}
              width={bw * 0.6}
              height={Math.max(bh, 2)}
              rx={Math.min(7, bw * 0.3)}
              fill={color}
              opacity={i === data.length - 1 ? 1 : 0.55}
            />
            <text x={cx} y={h - 6} textAnchor="middle" fontSize={11} fill="#7c8aa3" fontWeight={600}>
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const GroupedBars: React.FC<{
  data: { label: string; a: number; b: number }[];
  height?: number;
  colorA?: string;
  colorB?: string;
  legend: [string, string];
}> = ({ data, height = 190, colorA = "#ff7a18", colorB = "#7c5cff", legend }) => {
  const w = 640;
  const h = height;
  const pad = { l: 8, r: 8, t: 14, b: 24 };
  const max = Math.max(...data.flatMap((d) => [d.a, d.b]), 1);
  const bw = (w - pad.l - pad.r) / data.length;

  return (
    <div>
      <div className="flex justify-end gap-4 mb-2 text-[12px] font-semibold">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full" style={{ background: colorA }} /> {legend[0]}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full" style={{ background: colorB }} /> {legend[1]}
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height }}>
        {data.map((d, i) => {
          const x0 = pad.l + i * bw;
          const ha = (d.a / max) * (h - pad.t - pad.b);
          const hb = (d.b / max) * (h - pad.t - pad.b);
          return (
            <g key={d.label + i}>
              <rect x={x0 + bw * 0.18} y={h - pad.b - ha} width={bw * 0.28} height={Math.max(ha, 2)} rx={5} fill={colorA} />
              <rect x={x0 + bw * 0.52} y={h - pad.b - hb} width={bw * 0.28} height={Math.max(hb, 2)} rx={5} fill={colorB} opacity={0.85} />
              <text x={x0 + bw / 2} y={h - 6} textAnchor="middle" fontSize={11} fill="#7c8aa3" fontWeight={600}>
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const Donut: React.FC<{
  slices: { label: string; value: number; color: string }[];
  size?: number;
  centerLabel: string;
  centerValue: string;
}> = ({ slices, size = 176, centerLabel, centerValue }) => {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const r = size / 2 - 14;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex items-center gap-6 flex-wrap">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eef2f8" strokeWidth={15} />
          {slices.map((s) => {
            const len = (s.value / total) * c;
            const el = (
              <circle
                key={s.label}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth={15}
                strokeDasharray={`${len} ${c - len}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-[24px] font-bold leading-none">{centerValue}</p>
            <p className="text-[11.5px] text-ink-mute mt-1">{centerLabel}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {slices.map((s) => (
          <div key={s.label} className="flex items-center gap-2.5 text-[13.5px]">
            <span className="size-2.5 rounded-full" style={{ background: s.color }} />
            <span className="text-ink-soft font-semibold">{s.label}</span>
            <span className="ml-auto font-bold">{s.value}</span>
            <span className="text-ink-mute w-10 text-right">{Math.round((s.value / total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};
