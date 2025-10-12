// BeeHive.jsx — Top-10 crypto version (CoinGecko)
import React, { useEffect, useState, useMemo } from "react";
import * as d3 from "d3";

export default function BeeHive({ size = 30 }) {
  const [coins, setCoins] = useState([]);

  // Fetch top 10 coins by market cap
  useEffect(() => {
    async function fetchTop10() {
      const url =
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1";
      const res = await fetch(url);
      const data = await res.json();
      setCoins(data);
    }
    fetchTop10();
  }, []);

  // Geometry: 2 rows of 5 hexes = 10 cells
  const hexes = useMemo(() => {
    const rows = 2;
    const cols = 5;
    const list = [];
    const dy = size * Math.sin(Math.PI / 3);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * 1.5 * size;
        const y = r * 2 * dy + (c % 2 ? dy : 0);
        list.push({ x, y });
      }
    }
    return list.slice(0, 10); // exactly 10 cells
  }, [size]);

  const hexPoints = (x, y, s) => {
    const angle = Math.PI / 3;
    return d3
      .range(6)
      .map(i => [x + s * Math.cos(angle * i), y + s * Math.sin(angle * i)])
      .map(p => p.join(","))
      .join(" ");
  };

  return (
    <svg
      width={8 * size * 2}
      height={4 * size * 2}
      className="bg-slate-900 rounded-2xl shadow-xl"
    >
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {hexes.map((h, i) => (
        <g key={i} transform={`translate(${h.x + 60},${h.y + 60})`}>
          <polygon
            points={hexPoints(0, 0, size)}
            fill="#ffb703"
            stroke="#fb8500"
            strokeWidth="2"
            style={{ filter: "url(#glow)" }}
          >
            <animate
              attributeName="fill"
              values="#ffb703;#ffd166;#ffb703"
              dur="4s"
              repeatCount="indefinite"
            />
          </polygon>
          {coins[i] && (
            <text
              x="0"
              y="5"
              textAnchor="middle"
              fontSize="10"
              fill="white"
              style={{ pointerEvents: "none" }}
            >
              {coins[i].symbol.toUpperCase()}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
