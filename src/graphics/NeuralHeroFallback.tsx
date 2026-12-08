export function NeuralHeroFallback() {
  const nodes = [
    { cx: 160, cy: 70, r: 5, fill: '#22D3EE' },
    { cx: 245, cy: 110, r: 4, fill: '#8B5CF6' },
    { cx: 95, cy: 125, r: 4, fill: '#8B5CF6' },
    { cx: 170, cy: 160, r: 7, fill: '#22D3EE' },
    { cx: 255, cy: 195, r: 5, fill: '#22D3EE' },
    { cx: 85, cy: 205, r: 4.5, fill: '#22D3EE' },
    { cx: 165, cy: 250, r: 5, fill: '#8B5CF6' },
    { cx: 225, cy: 150, r: 3.5, fill: '#38BDF8' },
    { cx: 118, cy: 165, r: 3.5, fill: '#A78BFA' },
  ];

  const edges = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 3],
    [1, 7],
    [2, 3],
    [2, 8],
    [3, 4],
    [3, 5],
    [3, 6],
    [3, 7],
    [3, 8],
    [4, 6],
    [4, 7],
    [5, 6],
    [5, 8],
  ];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0A101D]/90"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.14),rgba(139,92,246,0.08)_45%,transparent_72%)]" />
      <svg
        viewBox="0 0 340 320"
        className="h-full max-h-[320px] w-full max-w-[340px] opacity-90"
        fill="none"
      >
        <circle
          cx="170"
          cy="160"
          r="112"
          stroke="rgba(34, 211, 238, 0.14)"
          strokeDasharray="4 6"
        />
        <circle
          cx="170"
          cy="160"
          r="76"
          stroke="rgba(139, 92, 246, 0.18)"
          strokeDasharray="3 5"
        />
        {edges.map(([a, b], idx) => (
          <line
            key={`${a}-${b}-${idx}`}
            x1={nodes[a].cx}
            y1={nodes[a].cy}
            x2={nodes[b].cx}
            y2={nodes[b].cy}
            stroke={idx % 2 === 0 ? 'rgba(34,211,238,0.32)' : 'rgba(139,92,246,0.32)'}
            strokeWidth="1.25"
          />
        ))}
        {nodes.map((node, idx) => (
          <g key={idx}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r * 2.1}
              fill={node.fill}
              opacity="0.16"
            />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.fill} />
          </g>
        ))}
      </svg>
    </div>
  );
}
