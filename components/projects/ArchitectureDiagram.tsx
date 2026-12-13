export function ArchitectureDiagram({ nodes }: { nodes: string[] }) {
  const width = 720
  const boxWidth = 150
  const gap = 28
  const height = 88
  const total = nodes.length * boxWidth + (nodes.length - 1) * gap
  const start = Math.max(16, (width - total) / 2)

  return (
    <figure className="overflow-x-auto">
      <svg
        role="img"
        aria-label={nodes.join(", then ")}
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto min-w-[640px] w-full text-foreground"
      >
        {nodes.map((label, index) => {
          const x = start + index * (boxWidth + gap)
          const nextX = x + boxWidth
          return (
            <g key={label}>
              {index < nodes.length - 1 ? (
                <line
                  x1={nextX}
                  y1={height / 2}
                  x2={nextX + gap}
                  y2={height / 2}
                  stroke="currentColor"
                  strokeOpacity="0.35"
                />
              ) : null}
              <rect
                x={x}
                y={16}
                width={boxWidth}
                height={56}
                rx={12}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.45"
              />
              <text
                x={x + boxWidth / 2}
                y={height / 2 + 4}
                textAnchor="middle"
                fill="currentColor"
                fontSize="12"
              >
                {label}
              </text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}
