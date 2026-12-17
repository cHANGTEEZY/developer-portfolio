import type { Architecture, ArchitectureNode } from "@/lib/projects"

type ArchitectureDiagramProps = {
  architecture: Architecture
  /** Keeps SVG ids unique when several diagrams share a page. */
  id: string
}

const WIDTH = 760
const LABEL_COL = 104
const PAD_RIGHT = 16
const NODE_GAP = 28
const NODE_HEIGHT = 64
const TOP = 16
const MAX_NODE_WIDTH = 210
const LANE = 26
const MIN_LAYER_GAP = 72

type PlacedNode = ArchitectureNode & {
  x: number
  y: number
  w: number
  layer: number
}

type RoutedEdge = {
  key: string
  path: string
  label?: string
  labelX: number
  labelY: number
}

/** Rough width of a mono label in the SVG, for its background chip. */
function textWidth(text: string, fontSize: number) {
  return text.length * fontSize * 0.62
}

function layoutDiagram(architecture: Architecture) {
  const layerOf = new Map<string, number>()
  architecture.layers.forEach((layer, index) =>
    layer.nodes.forEach((node) => layerOf.set(node.id, index))
  )

  // Only edges between neighbouring layers are drawn.
  const edges = architecture.edges.filter((edge) => {
    const a = layerOf.get(edge.from)
    const b = layerOf.get(edge.to)
    return a !== undefined && b !== undefined && Math.abs(a - b) === 1
  })

  // Each gap grows with the number of edges that cross it, one lane per edge.
  const gaps = architecture.layers.slice(1).map((_, index) => {
    const count = edges.filter((edge) => {
      const a = layerOf.get(edge.from) ?? 0
      const b = layerOf.get(edge.to) ?? 0
      return Math.min(a, b) === index
    }).length
    return Math.max(MIN_LAYER_GAP, 36 + count * LANE)
  })

  const layerY: number[] = []
  let y = TOP
  architecture.layers.forEach((_, index) => {
    layerY.push(y)
    y += NODE_HEIGHT + (gaps[index] ?? 0)
  })
  // y ran one gap past the last layer; the last gaps entry is undefined, so it added 0.
  const height = y + TOP

  const nodes = new Map<string, PlacedNode>()
  const area = WIDTH - LABEL_COL - PAD_RIGHT
  architecture.layers.forEach((layer, layerIndex) => {
    const count = layer.nodes.length
    const w = Math.min(MAX_NODE_WIDTH, (area - (count - 1) * NODE_GAP) / count)
    const total = count * w + (count - 1) * NODE_GAP
    const startX = LABEL_COL + (area - total) / 2
    layer.nodes.forEach((node, nodeIndex) => {
      nodes.set(node.id, {
        ...node,
        x: startX + nodeIndex * (w + NODE_GAP),
        y: layerY[layerIndex],
        w,
        layer: layerIndex,
      })
    })
  })

  const centre = (id: string) => {
    const node = nodes.get(id)
    return node ? node.x + node.w / 2 : 0
  }

  // Spread the edges that leave or enter one side of a node across that side.
  const anchors = new Map<string, number>()
  for (const node of nodes.values()) {
    for (const side of ["top", "bottom"] as const) {
      const attached = edges
        .map((edge, index) => ({ edge, index }))
        .filter(({ edge }) => {
          if (edge.from !== node.id && edge.to !== node.id) return false
          const other = nodes.get(edge.from === node.id ? edge.to : edge.from)
          if (!other) return false
          return side === "bottom"
            ? other.layer > node.layer
            : other.layer < node.layer
        })
        .sort((a, b) => {
          const ax = centre(a.edge.from === node.id ? a.edge.to : a.edge.from)
          const bx = centre(b.edge.from === node.id ? b.edge.to : b.edge.from)
          return ax - bx || a.index - b.index
        })
      attached.forEach(({ index }, k) => {
        const x = node.x + (node.w * (k + 1)) / (attached.length + 1)
        anchors.set(`${index}:${node.id}`, x)
      })
    }
  }

  // Give each edge in a gap its own horizontal lane. Edges that land further
  // right on the lower layer take the higher lanes, which avoids most crossings.
  const lowerAnchorX = (index: number) => {
    const edge = edges[index]
    const from = nodes.get(edge.from)!
    const to = nodes.get(edge.to)!
    const lower = from.layer > to.layer ? from : to
    return anchors.get(`${index}:${lower.id}`) ?? centre(lower.id)
  }
  const laneOf = new Map<number, number>()
  const gapOf = (index: number) => {
    const edge = edges[index]
    return Math.min(nodes.get(edge.from)!.layer, nodes.get(edge.to)!.layer)
  }
  const lanesInGap = new Map<number, number>()
  for (let gapIndex = 0; gapIndex < gaps.length; gapIndex++) {
    const inGap = edges
      .map((_, index) => index)
      .filter((index) => gapOf(index) === gapIndex)
      .sort((a, b) => lowerAnchorX(b) - lowerAnchorX(a))
    inGap.forEach((index, lane) => laneOf.set(index, lane))
    lanesInGap.set(gapIndex, inGap.length)
  }

  const routed: RoutedEdge[] = edges.map((edge, index) => {
    const from = nodes.get(edge.from)!
    const to = nodes.get(edge.to)!
    const gapIndex = gapOf(index)
    const lane = laneOf.get(index) ?? 0
    const count = lanesInGap.get(gapIndex) ?? 1
    const gapTop = layerY[gapIndex] + NODE_HEIGHT
    const gap = gaps[gapIndex]
    const laneY = gapTop + (gap - (count - 1) * LANE) / 2 + lane * LANE

    const down = from.layer < to.layer
    const x1 = anchors.get(`${index}:${from.id}`) ?? centre(from.id)
    const x2 = anchors.get(`${index}:${to.id}`) ?? centre(to.id)
    const y1 = down ? from.y + NODE_HEIGHT : from.y
    const y2 = down ? to.y : to.y + NODE_HEIGHT

    return {
      key: `${edge.from}-${edge.to}-${index}`,
      path: `M ${x1} ${y1} V ${laneY} H ${x2} V ${y2}`,
      label: edge.label,
      labelX: (x1 + x2) / 2,
      labelY: laneY,
    }
  })

  return { nodes, routed, layerY, height }
}

function labelFor(architecture: Architecture, id: string) {
  for (const layer of architecture.layers) {
    const node = layer.nodes.find((n) => n.id === id)
    if (node) return node.label
  }
  return id
}

export function ArchitectureDiagram({
  architecture,
  id,
}: ArchitectureDiagramProps) {
  const { nodes, routed, layerY, height } = layoutDiagram(architecture)
  const markerId = `arrow-${id}`

  const description = architecture.edges
    .map(
      (edge) =>
        `${labelFor(architecture, edge.from)} to ${labelFor(architecture, edge.to)}${edge.label ? `: ${edge.label}` : ""}`
    )
    .join(". ")

  return (
    <figure className="rounded-2xl border border-border p-4 sm:p-6">
      <svg
        aria-labelledby={`${markerId}-title`}
        viewBox={`0 0 ${WIDTH} ${height}`}
        className="hidden h-auto w-full text-foreground sm:block"
      >
        <title
          id={`${markerId}-title`}
        >{`Architecture diagram. ${description}.`}</title>
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path
              d="M 0 0 L 10 5 L 0 10 z"
              fill="currentColor"
              fillOpacity="0.6"
            />
          </marker>
        </defs>

        {architecture.layers.map((layer, index) => (
          <g key={layer.label}>
            {index > 0 ? (
              <line
                x1={0}
                x2={WIDTH}
                y1={layerY[index] - 12}
                y2={layerY[index] - 12}
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeDasharray="4 6"
              />
            ) : null}
            <text
              x={0}
              y={layerY[index] + NODE_HEIGHT / 2 + 4}
              fill="currentColor"
              fillOpacity="0.55"
              fontSize="11"
              fontFamily="var(--font-mono, ui-monospace), monospace"
              letterSpacing="1.4"
            >
              {layer.label.toUpperCase()}
            </text>
          </g>
        ))}

        {routed.map((edge) => (
          <path
            key={edge.key}
            d={edge.path}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.25"
            strokeLinejoin="round"
            markerEnd={`url(#${markerId})`}
          />
        ))}

        {routed.map((edge) =>
          edge.label ? (
            <g key={`label-${edge.key}`}>
              <rect
                x={edge.labelX - (textWidth(edge.label, 11) + 14) / 2}
                y={edge.labelY - 9}
                width={textWidth(edge.label, 11) + 14}
                height={18}
                rx={9}
                style={{ fill: "var(--background)" }}
                stroke="currentColor"
                strokeOpacity="0.15"
              />
              <text
                x={edge.labelX}
                y={edge.labelY + 4}
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.8"
                fontSize="11"
                fontFamily="var(--font-mono, ui-monospace), monospace"
              >
                {edge.label}
              </text>
            </g>
          ) : null
        )}

        {[...nodes.values()].map((node) => (
          <g key={node.id}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={NODE_HEIGHT}
              rx={14}
              style={{ fill: "var(--background)" }}
              stroke="currentColor"
              strokeOpacity="0.45"
            />
            <text
              x={node.x + node.w / 2}
              y={node.detail ? node.y + 28 : node.y + NODE_HEIGHT / 2 + 5}
              textAnchor="middle"
              fill="currentColor"
              fontSize="14"
              fontWeight="600"
            >
              {node.label}
            </text>
            {node.detail ? (
              <text
                x={node.x + node.w / 2}
                y={node.y + 47}
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.6"
                fontSize="11.5"
              >
                {node.detail}
              </text>
            ) : null}
          </g>
        ))}
      </svg>

      {/* Small screens: the same diagram as stacked layers and a list of connections. */}
      <div className="space-y-5 sm:hidden">
        {architecture.layers.map((layer, index) => (
          <div key={layer.label}>
            <p className="font-mono text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase">
              {index + 1}. {layer.label}
            </p>
            <ul className="mt-2 grid gap-2">
              {layer.nodes.map((node) => (
                <li
                  key={node.id}
                  className="rounded-xl border border-border px-3 py-2"
                >
                  <span className="block font-sans text-sm font-semibold text-foreground">
                    {node.label}
                  </span>
                  {node.detail ? (
                    <span className="block font-sans text-xs text-muted-foreground">
                      {node.detail}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="font-mono text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase">
            Connections
          </p>
          <ul className="mt-2 space-y-1.5">
            {architecture.edges.map((edge, index) => (
              <li
                key={`${edge.from}-${edge.to}-${index}`}
                className="font-sans text-xs leading-5 text-foreground/90"
              >
                <span className="font-medium">
                  {labelFor(architecture, edge.from)}
                </span>
                <span aria-hidden className="text-muted-foreground">
                  {" → "}
                </span>
                <span className="sr-only"> to </span>
                <span className="font-medium">
                  {labelFor(architecture, edge.to)}
                </span>
                {edge.label ? (
                  <span className="block font-mono text-[0.7rem] text-muted-foreground">
                    {edge.label}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {architecture.caption ? (
        <figcaption className="mt-4 font-sans text-xs leading-6 text-muted-foreground">
          {architecture.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
