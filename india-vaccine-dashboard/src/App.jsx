import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as ReTooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import indiaMap from "./indiaMap";

// ------------------ DATA ------------------
const VACCINATION_DATA = [
  { code: "AP", name: "Andhra Pradesh", vaccinated: 5000000 },
  { code: "AR", name: "Arunachal Pradesh", vaccinated: 600000 },
  { code: "AS", name: "Assam", vaccinated: 2500000 },
  { code: "BR", name: "Bihar", vaccinated: 4500000 },
  { code: "CG", name: "Chhattisgarh", vaccinated: 2000000 },
  { code: "GA", name: "Goa", vaccinated: 700000 },
  { code: "GJ", name: "Gujarat", vaccinated: 5500000 },
  { code: "HR", name: "Haryana", vaccinated: 3500000 },
  { code: "HP", name: "Himachal Pradesh", vaccinated: 800000 },
  { code: "JK", name: "Jammu & Kashmir", vaccinated: 1200000 },
  { code: "JH", name: "Jharkhand", vaccinated: 2200000 },
  { code: "KA", name: "Karnataka", vaccinated: 6000000 },
  { code: "KL", name: "Kerala", vaccinated: 5000000 },
  { code: "MP", name: "Madhya Pradesh", vaccinated: 4000000 },
  { code: "MH", name: "Maharashtra", vaccinated: 9000000 },
  { code: "MN", name: "Manipur", vaccinated: 500000 },
  { code: "ML", name: "Meghalaya", vaccinated: 400000 },
  { code: "MZ", name: "Mizoram", vaccinated: 300000 },
  { code: "NL", name: "Nagaland", vaccinated: 200000 },
  { code: "OR", name: "Odisha", vaccinated: 3500000 },
  { code: "PB", name: "Punjab", vaccinated: 2800000 },
  { code: "RJ", name: "Rajasthan", vaccinated: 5000000 },
  { code: "SK", name: "Sikkim", vaccinated: 150000 },
  { code: "TN", name: "Tamil Nadu", vaccinated: 6500000 },
  { code: "TG", name: "Telangana", vaccinated: 4200000 },
  { code: "TR", name: "Tripura", vaccinated: 600000 },
  { code: "UP", name: "Uttar Pradesh", vaccinated: 8500000 },
  { code: "UK", name: "Uttarakhand", vaccinated: 1200000 },
  { code: "WB", name: "West Bengal", vaccinated: 7000000 },
];

// ------------------ COLORS (lighter shades) ------------------
const getColor = (count) => {
  if (count > 6000000) return "#219EBC"; // max lighter
  if (count > 4000000) return "#8ECAE6";
  if (count > 2000000) return "#ADE8F4";
  return "#CAF0F8";
};

// ------------------ APP ------------------
export default function App() {
  const [hoveredState, setHoveredState] = useState(null);
  const total = VACCINATION_DATA.reduce((s, i) => s + i.vaccinated, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] p-4 font-[Outfit]">
      {/* HEADER */}
      <h1 className="text-3xl lg:text-4xl font-extrabold text-center mb-6 text-slate-800 tracking-tight">
        🩺 India Vaccination Dashboard
      </h1>

      {/* GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-7xl mx-auto">
        {/* ---------------- MAP CARD ---------------- */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-4 flex flex-col items-center relative">
          {/* MAP */}
          <div className="relative flex justify-center w-full">
            <svg viewBox="0 0 900 420" className="w-full max-w-3xl h-[400px]">
              {indiaMap.map((state) => {
                const data =
                  VACCINATION_DATA.find((s) => s.code === state.code) || {};
                const fillColor =
                  hoveredState === state.code
                    ? "#FFB703"
                    : getColor(data.vaccinated || 0);

                const centerX = state.x + state.w / 2;
                const centerY = state.y + state.h / 2 + 5;

                // Move NE states (NL, MN, MZ, ML) slightly right & down for spacing
                let offsetX = 0;
                let offsetY = 0;
                if (["NL", "MN", "MZ", "ML", "TR", "AR", "SK"].includes(state.code)) {
                  offsetX = 550; // place east separately
                  offsetY = 150;
                }

                return (
                  <g
                    key={state.code}
                    className="cursor-pointer transition duration-200 hover:scale-105"
                    onMouseEnter={() => setHoveredState(state.code)}
                    onMouseLeave={() => setHoveredState(null)}
                  >
                    <rect
                      x={state.x + offsetX}
                      y={state.y + offsetY}
                      width={state.w}
                      height={state.h}
                      rx={6}
                      fill={fillColor}
                      stroke="#e2e8f0"
                      strokeWidth={1}
                    />
                    <text
                      x={centerX + offsetX}
                      y={centerY + offsetY}
                      textAnchor="middle"
                      fontSize={11}
                      fill="#1e293b"
                      className="font-medium"
                    >
                      {state.code}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* LABEL BELOW MAP */}
          <h2 className="text-lg font-semibold text-slate-700 mt-2 text-center">
            State-wise Vaccination Map
          </h2>

          {/* DETAILS */}
          <div className="mt-3 p-2 bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-lg text-center text-slate-700 text-sm w-full">
            {hoveredState ? (
              (() => {
                const data = VACCINATION_DATA.find(
                  (s) => s.code === hoveredState
                );
                const pct = data
                  ? ((data.vaccinated / total) * 100).toFixed(2)
                  : "0.00";
                const rank = data
                  ? VACCINATION_DATA.slice()
                      .sort((a, b) => b.vaccinated - a.vaccinated)
                      .findIndex((s) => s.code === data.code) + 1
                  : "-";
                const max = Math.max(
                  ...VACCINATION_DATA.map((s) => s.vaccinated)
                );
                const sparkPct = data
                  ? Math.max(
                      6,
                      Math.round((data.vaccinated / max) * 100)
                    )
                  : 6;
                return (
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm">
                      {data?.name} ({data?.code})
                    </h3>
                    <p className="text-slate-700 text-xs">
                      {data?.vaccinated.toLocaleString()} vaccinated
                    </p>
                    <p className="text-slate-500 text-[10px] mt-1">
                      {pct}% of total • Rank #{rank}
                    </p>
                    <div className="w-full mt-2 h-2 bg-slate-200 rounded-lg">
                      <div
                        style={{ width: `${sparkPct}%` }}
                        className="h-2 rounded-lg bg-[#219EBC] transition-all"
                      />
                    </div>
                  </div>
                );
              })()
            ) : (
              <p className="text-slate-500 text-xs">
                Hover a state or chart bar to see details
              </p>
            )}
          </div>
        </div>

        {/* ---------------- CHART CARD ---------------- */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-4 flex flex-col">
          <h2 className="text-lg font-semibold text-slate-700 mb-2">
            Vaccinations by State
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={VACCINATION_DATA}>
              <XAxis
                dataKey="code"
                tick={{ fontSize: 9, fontFamily: "Outfit" }}
              />
              <YAxis tick={{ fontSize: 9, fontFamily: "Outfit" }} />
              <ReTooltip cursor={{ fill: "rgba(0,0,0,0.05)" }} />
              <Bar dataKey="vaccinated" radius={[4, 4, 0, 0]}>
                {VACCINATION_DATA.map((entry) => (
                  <Cell
                    key={entry.code}
                    fill={hoveredState === entry.code ? "#FFB703" : "#219EBC"}
                    onMouseEnter={() => setHoveredState(entry.code)}
                    onMouseLeave={() => setHoveredState(null)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
