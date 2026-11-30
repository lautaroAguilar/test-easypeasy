"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import {
  dayLabel,
  POINTS,
  points,
  SERIES,
  signedPct,
  type SeriesKey,
} from "@/lib/story";

export type ChartLabels = {
  title: string;
  desc: string;
  baseline: string;
  axis: string;
  halfDay: string;
  start: string;
};

type Props = {
  activeRange: [number, number] | null;
  /** Etiquetas con nombre y valor al final de cada línea. En los gráficos chicos van en una leyenda aparte. */
  endLabels?: boolean;
  locale: Locale;
  labels: ChartLabels;
};

const Y_MIN = -12;
const Y_MAX = 2;
const MARGIN = { top: 20, right: 120, bottom: 40, left: 48 };

export default function FeverChart({
  activeRange,
  endLabels = true,
  locale,
  labels,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 640, h: 380 });
  const [hover, setHover] = useState<number | null>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.max(280, width), h: Math.max(220, height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const narrow = size.w < 520;
  const baseMargin = narrow ? { ...MARGIN, right: 58, left: 42 } : MARGIN;
  const margin = endLabels ? baseMargin : { ...baseMargin, right: 16 };
  const innerW = size.w - margin.left - margin.right;
  const innerH = size.h - margin.top - margin.bottom;
  const step = innerW / (POINTS.length - 1);

  const x = (i: number) => margin.left + i * step;
  const y = (v: number) =>
    margin.top + ((Y_MAX - v) / (Y_MAX - Y_MIN)) * innerH;

  const paths = useMemo(
    () =>
      Object.fromEntries(
        SERIES.map((s) => [
          s.key,
          POINTS.map(
            (p, i) =>
              `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.pct[s.key]).toFixed(1)}`,
          ).join(""),
        ]),
      ) as Record<SeriesKey, string>,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [size.w, size.h, narrow],
  );

  const majorTicks: number[] = [];
  for (let v = Y_MAX; v >= Y_MIN; v -= 2) majorTicks.push(v);
  const minorTicks: number[] = [];
  for (let v = Y_MAX; v >= Y_MIN; v -= 0.5) if (v % 2 !== 0) minorTicks.push(v);

  const last = POINTS.length - 1;
  const ends = SERIES.map((s) => ({
    ...s,
    value: POINTS[last].pct[s.key],
  }));

  const shade = activeRange
    ? {
        x:
          x(activeRange[0]) -
          (activeRange[0] === activeRange[1] ? step * 0.22 : 0),
        w:
          activeRange[0] === activeRange[1]
            ? step * 0.44
            : x(activeRange[1]) - x(activeRange[0]),
      }
    : null;

  function indexFromEvent(clientX: number) {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const px = clientX - rect.left;
    const i = Math.round((px - margin.left) / step);
    return Math.min(last, Math.max(0, i));
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const cur = hover ?? (e.key === "ArrowRight" ? -1 : last + 1);
      const next = Math.min(
        last,
        Math.max(0, cur + (e.key === "ArrowRight" ? 1 : -1)),
      );
      setHover(next);
    } else if (e.key === "Escape") {
      setHover(null);
    }
  }

  const hp = hover !== null ? POINTS[hover] : null;
  const hpLabel = hp ? dayLabel(hp.date, locale) : null;
  const tooltipLeft = hover !== null ? x(hover) : 0;
  const flip = hover !== null && tooltipLeft > size.w * 0.6;

  return (
    <div className="chart" ref={wrapRef}>
      <svg
        width={size.w}
        height={size.h}
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onBlur={() => setHover(null)}
        onPointerMove={(e) => setHover(indexFromEvent(e.clientX))}
        onPointerLeave={() => setHover(null)}
      >
        <title id={titleId}>{labels.title}</title>
        <desc id={descId}>{labels.desc}</desc>

        {/* papel cuadriculado */}
        <g className="grid-minor" aria-hidden>
          {minorTicks.map((v) => (
            <line
              key={v}
              x1={margin.left}
              x2={size.w - margin.right}
              y1={y(v)}
              y2={y(v)}
            />
          ))}
          {POINTS.map((_, i) => (
            <line
              key={i}
              x1={x(i)}
              x2={x(i)}
              y1={margin.top}
              y2={margin.top + innerH}
            />
          ))}
        </g>
        <g className="grid-major" aria-hidden>
          {majorTicks.map((v) => (
            <g key={v}>
              <line
                x1={margin.left}
                x2={size.w - margin.right}
                y1={y(v)}
                y2={y(v)}
              />
              <text
                x={margin.left - 8}
                y={y(v)}
                dy="0.35em"
                textAnchor="end"
                className="tick"
              >
                {v === 0 ? "0%" : `${v > 0 ? "+" : "−"}${Math.abs(v)}%`}
              </text>
            </g>
          ))}
        </g>

        {/* tramo activo */}
        {shade && (
          <rect
            className="shade"
            x={shade.x}
            y={margin.top}
            width={Math.max(shade.w, 2)}
            height={innerH}
            aria-hidden
          />
        )}

        {/* temperatura normal */}
        <line
          className="baseline"
          x1={margin.left}
          x2={size.w - margin.right}
          y1={y(0)}
          y2={y(0)}
          aria-hidden
        />
        <text
          className="baseline-label"
          x={margin.left + 6}
          y={y(0) - 7}
          aria-hidden
        >
          {labels.baseline}
        </text>

        {/* eje X */}
        <g aria-hidden>
          {POINTS.map((p, i) => {
            const show = !narrow || i === 0 || i === last || i % 2 === 0;
            return show ? (
              <text
                key={p.date}
                x={x(i)}
                y={margin.top + innerH + 18}
                textAnchor="middle"
                className="tick"
              >
                {dayLabel(p.date, locale).day}
              </text>
            ) : null;
          })}
          <text
            x={margin.left + innerW / 2}
            y={margin.top + innerH + 34}
            textAnchor="middle"
            className="tick tick-muted"
          >
            {labels.axis}
          </text>
        </g>

        {/* líneas */}
        {SERIES.map((s) => (
          <path
            key={s.key}
            d={paths[s.key]}
            className="line"
            style={{ stroke: s.color }}
          />
        ))}

        {/* marcadores del tramo activo */}
        {activeRange &&
          SERIES.map((s) => {
            const i = activeRange[1];
            return (
              <circle
                key={s.key}
                cx={x(i)}
                cy={y(POINTS[i].pct[s.key])}
                r={4.5}
                className="dot"
                style={{ fill: s.color }}
                aria-hidden
              />
            );
          })}

        {/* etiquetas al final de cada línea */}
        {endLabels &&
          ends.map((s) => (
            <g key={s.key} aria-hidden>
              <circle
                cx={x(last)}
                cy={y(s.value)}
                r={4}
                className="dot"
                style={{ fill: s.color }}
              />
              <text
                x={x(last) + 10}
                y={y(s.value)}
                dy="0.35em"
                className="end-label"
              >
                {!narrow && (
                  <tspan className="end-name" dx="0">
                    {s.short}{" "}
                  </tspan>
                )}
                <tspan>{signedPct(s.value, locale)}</tspan>
              </text>
            </g>
          ))}

        {/* crosshair */}
        {hover !== null && (
          <g aria-hidden>
            <line
              className="crosshair"
              x1={x(hover)}
              x2={x(hover)}
              y1={margin.top}
              y2={margin.top + innerH}
            />
            {SERIES.map((s) => (
              <circle
                key={s.key}
                cx={x(hover)}
                cy={y(POINTS[hover].pct[s.key])}
                r={4.5}
                className="dot"
                style={{ fill: s.color }}
              />
            ))}
          </g>
        )}
      </svg>

      {hp && (
        <div
          className="tooltip"
          role="status"
          style={{
            left: tooltipLeft,
            top: margin.top,
            transform: flip
              ? "translateX(calc(-100% - 14px))"
              : "translateX(14px)",
          }}
        >
          <p className="tooltip-date">
            {hpLabel?.weekday} {hpLabel?.label}
            {hp.halfDay ? ` (${labels.halfDay})` : ""}
            {hover === 0 ? ` (${labels.start})` : ""}
          </p>
          <table>
            <tbody>
              {SERIES.map((s) => (
                <tr key={s.key}>
                  <th scope="row">
                    <span
                      className="key"
                      style={{ background: s.color }}
                      aria-hidden
                    />
                    {s.short}
                  </th>
                  <td>
                    {hover === 0 ? "0%" : signedPct(hp.pct[s.key], locale)}
                  </td>
                  <td className="muted">{points(hp.close[s.key], locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
