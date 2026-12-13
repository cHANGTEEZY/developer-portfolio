export function ArchitectureDiagram({ nodes }: { nodes: string[] }) {
  const boxWidth = 150
  const gap = 28
  const rowHeight = 88
  const width = 720
  const total = nodes.length * boxWidth + (nodes.length - 1) * gap
  const start = Math.max(16, (width - total) / 2)
  const stackWidth = 280
  const stackHeight = nodes.length * 72 + 16

  return (
    <figure>
      <figcaption className="sr-only">{nodes.join(", then ")}</figcaption>
      <svg
        aria-hidden
        viewBox={`0 0 ${stackWidth} ${stackHeight}`}
        className="h-auto w-full text-foreground sm:hidden"
      >
        {nodes.map((label, index) => {
          const y = 8 + index * 72
          return (
            <g key={label}>
              {index < nodes.length - 1 ? (
                <line
                  x1={stackWidth / 2}
                  y1={y + 48}
                  x2={stackWidth / 2}
                  y2={y + 64}
                  stroke="currentColor"
                  strokeOpacity="0.35"
                />
              ) : null}
              <rect
                x={16}
                y={y}
                width={stackWidth - 32}
                height={48}
                rx={12}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.45"
              />
              <text
                x={stackWidth / 2}
                y={y + 30}
                textAnchor="middle"
                fill="currentColor"
                fontSize="14"
              >
                {label}
              </text>
            </g>
          )
        })}
      </svg>
      <svg
        aria-hidden
        viewBox={`0 0 ${width} ${rowHeight}`}
        className="hidden h-auto w-full text-foreground sm:block"
      >
        {nodes.map((label, index) => {
          const x = start + index * (boxWidth + gap)
          const nextX = x + boxWidth
          return (
            <g key={label}>
              {index < nodes.length - 1 ? (
                <line
                  x1={nextX}
                  y1={rowHeight / 2}
                  x2={nextX + gap}
                  y2={rowHeight / 2}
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
                y={rowHeight / 2 + 4}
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
