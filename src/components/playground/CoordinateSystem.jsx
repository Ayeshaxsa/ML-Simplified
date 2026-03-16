import React, { useMemo } from 'react';
import * as d3 from 'd3';

const CoordinateSystem = ({ data, w, b, history = [], showResiduals = true }) => {
    const margin = { top: 40, right: 40, bottom: 40, left: 40 };
    const width = 600;
    const height = 400;

    // Scales
    const xScale = useMemo(() => {
        return d3.scaleLinear()
            .domain([0, d3.max(data, d => d.x) + 1 || 10])
            .range([margin.left, width - margin.right]);
    }, [data, width]);

    const yScale = useMemo(() => {
        return d3.scaleLinear()
            .domain([0, d3.max(data, d => d.y) + 1 || 10])
            .range([height - margin.bottom, margin.top]);
    }, [data, height]);

    // Generate regression line path
    const xStart = 0;
    const yStart = w * xStart + b;
    const xEnd = d3.max(data, d => d.x) + 1 || 10;
    const yEnd = w * xEnd + b;

    return (
        <svg width="100%" height="400" viewBox={`0 0 ${width} ${height}`}>
            {/* Grid Lines */}
            {xScale.ticks(10).map(t => (
                <line
                    key={`x-${t}`}
                    x1={xScale(t)} y1={margin.top}
                    x2={xScale(t)} y2={height - margin.bottom}
                    stroke="rgba(255,255,255,0.03)"
                />
            ))}
            {yScale.ticks(5).map(t => (
                <line
                    key={`y-${t}`}
                    x1={margin.left} y1={yScale(t)}
                    x2={width - margin.right} y2={yScale(t)}
                    stroke="rgba(255,255,255,0.03)"
                />
            ))}

            {/* Axis Lines */}
            <line x1={margin.left} y1={height - margin.bottom} x2={width - margin.right} y2={height - margin.bottom} stroke="var(--text-dim)" strokeWidth="1" />
            <line x1={margin.left} y1={margin.top} x2={margin.left} y2={height - margin.bottom} stroke="var(--text-dim)" strokeWidth="1" />

            {/* Historical Ghost Lines */}
            {history.slice(-5).map((h, i) => {
                const hYStart = h.w * xStart + h.b;
                const hYEnd = h.w * xEnd + h.b;
                return (
                    <line
                        key={`hist-${i}`}
                        x1={xScale(xStart)} y1={yScale(hYStart)}
                        x2={xScale(xEnd)} y2={yScale(hYEnd)}
                        stroke="var(--accent-primary)"
                        strokeWidth="1"
                        opacity={(i + 1) * 0.1}
                    />
                );
            })}

            {/* Residuals (Error Lines) */}
            {showResiduals && data.map((d, i) => {
                const predY = w * d.x + b;
                return (
                    <line
                        key={`res-${i}`}
                        x1={xScale(d.x)} y1={yScale(d.y)}
                        x2={xScale(d.x)} y2={yScale(predY)}
                        stroke="var(--accent-danger)"
                        strokeWidth="1"
                        strokeDasharray="4 2"
                        opacity="0.5"
                    />
                );
            })}

            {/* Regression Line */}
            <line
                x1={xScale(xStart)} y1={yScale(yStart)}
                x2={xScale(xEnd)} y2={yScale(yEnd)}
                stroke="var(--accent-primary)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ transition: 'all 0.4s ease-out' }}
            />

            {/* Data Points */}
            {data.map((d, i) => (
                <circle
                    key={i}
                    cx={xScale(d.x)}
                    cy={yScale(d.y)}
                    r="6"
                    fill="var(--accent-secondary)"
                    stroke="var(--bg-primary)"
                    strokeWidth="2"
                />
            ))}

            {/* Equation Label */}
            <text
                x={width - margin.right - 10}
                y={margin.top + 20}
                textAnchor="end"
                fill="var(--text-secondary)"
                fontSize="12"
                fontFamily="Fira Code"
            >
                y = {w.toFixed(2)}x + {b.toFixed(2)}
            </text>
        </svg>
    );
};

export default CoordinateSystem;
