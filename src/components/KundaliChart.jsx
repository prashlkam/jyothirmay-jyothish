import React from 'react';

// North Indian Style Coordinates (size 300x300)
const NorthIndianCoords = [
  null, // 1-indexed
  { x: 150, y: 70, name: 1 },        // House 1 (center top diamond)
  { x: 75, y: 35, name: 2 },         // House 2 (top left triangle)
  { x: 35, y: 75, name: 3 },         // House 3 (left top triangle)
  { x: 75, y: 150, name: 4 },        // House 4 (center left diamond)
  { x: 35, y: 225, name: 5 },        // House 5 (left bottom triangle)
  { x: 75, y: 265, name: 6 },        // House 6 (bottom left triangle)
  { x: 150, y: 230, name: 7 },       // House 7 (center bottom diamond)
  { x: 225, y: 265, name: 8 },       // House 8 (bottom right triangle)
  { x: 265, y: 225, name: 9 },       // House 9 (right bottom triangle)
  { x: 225, y: 150, name: 10 },      // House 10 (center right diamond)
  { x: 265, y: 75, name: 11 },       // House 11 (right top triangle)
  { x: 225, y: 35, name: 12 }        // House 12 (top right triangle)
];

// South Indian Sign Order (Clockwise starting from Aries at row 0, col 1)
const SouthIndianSigns = [
  { r: 0, c: 1, name: "Aries", key: 0 },       // 0: Mesha
  { r: 0, c: 2, name: "Taurus", key: 1 },      // 1: Vrishabha
  { r: 0, c: 3, name: "Gemini", key: 2 },      // 2: Mithuna
  { r: 1, c: 3, name: "Cancer", key: 3 },      // 3: Karka
  { r: 2, c: 3, name: "Leo", key: 4 },         // 4: Simha
  { r: 3, c: 3, name: "Virgo", key: 5 },        // 5: Kanya
  { r: 3, c: 2, name: "Libra", key: 6 },        // 6: Tula
  { r: 3, c: 1, name: "Scorpio", key: 7 },      // 7: Vrishchika
  { r: 3, c: 0, name: "Sagittarius", key: 8 },  // 8: Dhanu
  { r: 2, c: 0, name: "Capricorn", key: 9 },   // 9: Makara
  { r: 1, c: 0, name: "Aquarius", key: 10 },   // 10: Kumbha
  { r: 0, c: 0, name: "Pisces", key: 11 }      // 11: Meena
];

export default function KundaliChart({
  style = 'North',
  lagnaRashiIndex,
  houses,
  planetRashi,
  title
}) {
  const size = 300;

  if (style === 'North') {
    return (
      <div className="chart-card">
        <h3>{title}</h3>
        <svg viewBox={`0 0 ${size} ${size}`} className="chart-container-svg">
          {/* Background */}
          <rect width={size} height={size} fill="none" />

          {/* Outer Border */}
          <rect width={size} height={size} className="kundali-border" fill="none" />

          {/* Diagonals */}
          <line x1={0} y1={0} x2={size} y2={size} className="kundali-line" />
          <line x1={size} y1={0} x2={0} y2={size} className="kundali-line" />

          {/* Midpoint diamond lines */}
          <line x1={150} y1={0} x2={0} y2={150} className="kundali-line" />
          <line x1={150} y1={0} x2={300} y2={150} className="kundali-line" />
          <line x1={150} y1={300} x2={0} y2={150} className="kundali-line" />
          <line x1={150} y1={300} x2={300} y2={150} className="kundali-line" />

          {/* House data labels */}
          {NorthIndianCoords.map((coord, h) => {
            if (!coord) return null;
            // Sign number in this house = (Lagna sign index + house index - 1) % 12 + 1
            const rashiNum = ((lagnaRashiIndex + h - 1) % 12) + 1;
            const occupants = houses[h] || [];

            return (
              <g key={h}>
                {/* Rashi Sign Index */}
                <text x={coord.x} y={coord.y} textAnchor="middle" className="kundali-rashi-text">
                  {rashiNum}
                </text>
                
                {/* House number label (subtle index) */}
                <text x={coord.x} y={coord.y - 12} textAnchor="middle" className="kundali-house-number" opacity="0.3" fontSize="8px">
                  H{h}
                </text>

                {/* Planets text */}
                {occupants.length > 0 && (
                  <text x={coord.x} y={coord.y + 12} textAnchor="middle" className="kundali-planet-text" fontWeight="bold">
                    {occupants.join(", ")}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // South Indian Grid Style
  const cellSize = size / 4;
  return (
    <div className="chart-card">
      <h3>{title}</h3>
      <svg viewBox={`0 0 ${size} ${size}`} className="chart-container-svg">
        {/* Outer border */}
        <rect width={size} height={size} className="kundali-border" fill="none" />

        {/* Draw outer 4x4 squares, excluding the 2x2 center */}
        {Array.from({ length: 4 }).map((_, r) =>
          Array.from({ length: 4 }).map((_, c) => {
            if (r > 0 && r < 3 && c > 0 && c < 3) return null;
            return (
              <rect
                key={`${r}-${c}`}
                x={c * cellSize}
                y={r * cellSize}
                width={cellSize}
                height={cellSize}
                stroke="#dfb76c"
                strokeWidth="1.5"
                fill="none"
              />
            );
          })
        )}

        {/* Write Sign abbreviation, Lagna, and Planets in each Rashi square */}
        {SouthIndianSigns.map((pos) => {
          const cx = pos.c * cellSize;
          const cy = pos.r * cellSize;

          // Check which planets occupy this Rashi index
          const occupants = [];
          for (const [pId, rIdx] of Object.entries(planetRashi)) {
            if (rIdx === pos.key) {
              occupants.push(pId);
            }
          }

          const isLagna = pos.key === lagnaRashiIndex;

          return (
            <g key={pos.key}>
              {/* Sign label */}
              <text x={cx + cellSize / 2} y={cy + 16} textAnchor="middle" fill="#dfb76c" fontSize="8px" fontWeight="bold">
                {pos.name.substring(0, 3).toUpperCase()}
              </text>

              {/* Lagna tag */}
              {isLagna && (
                <text x={cx + cellSize / 2} y={cy + 28} textAnchor="middle" fill="#ff4500" fontSize="7.5px" fontWeight="bold">
                  ASC/LAGNA
                </text>
              )}

              {/* Occupying planets */}
              {occupants.length > 0 && (
                <text x={cx + cellSize / 2} y={cy + (isLagna ? 45 : 38)} textAnchor="middle" fill="#f5f6fa" fontSize="9px" fontWeight="bold">
                  {occupants.join(", ")}
                </text>
              )}
            </g>
          );
        })}

        {/* Center label */}
        <text x={size / 2} y={size / 2 - 4} textAnchor="middle" fill="#dfb76c" fontSize="10px" fontWeight="bold" fontFamily="Cinzel">
          {title.split(" ")[0].toUpperCase()}
        </text>
        <text x={size / 2} y={size / 2 + 10} textAnchor="middle" fill="#a3a7c0" fontSize="7px" fontStyle="italic">
          South Indian Layout
        </text>
      </svg>
    </div>
  );
}
