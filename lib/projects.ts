import type { StaticImageData } from "next/image"

import cta from "@/public/logos/cta.webp"
import hearttohelp from "@/public/logos/hearttohelp.png"
import mdesk from "@/public/logos/mdesk.png"
import mrvaluator from "@/public/logos/m.png"
import oripari from "@/public/logos/Oripari.png"

export type ProjectLink = {
  label: string
  href: string
}

/** A short code or data-shape excerpt, copied from a real repo. */
export type CodeSnippet = {
  language: string
  code: string
  caption?: string
  source?: ProjectLink
}

/** One focused engineering story inside a case study. */
export type DeepDive = {
  /** Used as the in-page anchor. */
  id: string
  title: string
  problem: string
  approach: string[]
  tradeoffs?: string[]
  snippet?: CodeSnippet
}

export type ArchitectureNode = {
  id: string
  label: string
  /** One short line under the label. */
  detail?: string
}

/** A horizontal band of the diagram, top to bottom. */
export type ArchitectureLayer = {
  label: string
  nodes: ArchitectureNode[]
}

/** Edges should join nodes in the same or neighbouring layers. */
export type ArchitectureEdge = {
  from: string
  to: string
  label?: string
}

export type Architecture = {
  layers: ArchitectureLayer[]
  edges: ArchitectureEdge[]
  caption?: string
  notes?: string[]
}

export type Challenge = {
  summary: string
  constraints?: string[]
}

export type Project = {
  slug: string
  title: string
  /** One line. Used on cards, in the hero, and in metadata. */
  summary: string
  /** Search title for the case study page. */
  seoTitle: string
  /** Search description for the case study page. */
  seoDescription: string
  /** Client work, freelance, personal, and so on. */
  type: string
  /** Short role for the at-a-glance panel. */
  role: string
  timeline?: string
  team?: string
  status?: string
  platforms: string[]
  stack: string[]
  links: ProjectLink[]
  image?: StaticImageData
  compact?: boolean

  // Case study sections. Every one is optional so thin projects still render cleanly.
  context?: string[]
  challenge?: Challenge
  scope?: string[]
  solution?: string[]
  architecture?: Architecture
  deepDives?: DeepDive[]
  results?: string[]
  lessons?: string[]
  next?: string[]
}

const gh = (repo: string, path = "") =>
  path
    ? `https://github.com/cHANGTEEZY/${repo}/blob/HEAD/${path}`
    : `https://github.com/cHANGTEEZY/${repo}`

// ---------------------------------------------------------------------------
// Facts still missing. None of these are rendered. Fill them in, then add them
// to the matching project below.
//
// Mr. Valuator
// TODO: Play Store URL (the repo has an Android AAB build, but no store link).
// TODO: Timeline (start and launch month).
// TODO: Team size. Did anyone else work on the backend or the web dashboard?
// TODO: Web dashboard repo/URL and its framework. The admin dashboard and the
//       backend API are not public, so the case study only describes them at the
//       level of the endpoints the apps call.
// TODO: How the 100+ bank-specific report formats are produced (where the
//       templates live, how a new bank is added). It is a stated fact, but the
//       code for it is not in the public repos.
// TODO: Metrics a big-tech case study would show: number of valuers or firms
//       using it, valuations captured, time saved per site visit vs paper.
// TODO: Confirm the lessons and next steps in your own words.
//
// TrailNav Nepal
// TODO: Live URL or TestFlight link, if any.
// TODO: Timeline.
// TODO: How far the mobile waves have got. The public app repo has auth, the
//       app shell and shared contracts. Tracking, map packs and the outbox are
//       still planned in the playbook.
// TODO: Test count and coverage numbers, if you want them on the page.
//
// Oripari
// TODO: Google Play URL. GitHub repo, if it can be shown.
// TODO: Which Firebase products it uses (Auth, Firestore, FCM, Storage?).
// TODO: Timeline at Probits and team size. Which features were yours.
// TODO: No download numbers, by request.
//
// MDESK
// TODO: Backend stack (framework and database) is not confirmed. The diagram
//       says "Backend API" on purpose. Do not name a stack until it is confirmed.
// TODO: Timeline and team size.
// TODO: Any detail on the reusable dashboard system (tables, forms, charts?).
// TODO: How auth works (sessions or tokens, which roles) was not specified.
//
// ReceiptRival
// TODO: Store links or a live URL.
// TODO: Confirm that the Hono API plus the receipt-rival client is the
//       successor to the Convex version, or describe how they relate.
// TODO: Who runs the OCR service the Convex action calls. If you built it, it
//       deserves its own deep dive.
//
// Clinical Talent Australia
// TODO: What the dashboard does, its stack, timeline, and team size.
//
// Heart to Help
// TODO: Stack details, what you built (site only? CMS? forms?), timeline.
// ---------------------------------------------------------------------------

export const projects: Project[] = [
  {
    slug: "mr-valuator",
    title: "Mr. Valuator",
    summary:
      "Freelance web dashboard, freelancer portal, and Expo field app for site capture.",
    seoTitle: "Mr. Valuator Case Study · Offline-First Expo & React App",
    seoDescription:
      "Offline-first Expo field app with SQLite and MapLibre, plus a Refine freelancer portal and web dashboard for property valuers across Nepal.",
    type: "Freelance client project",
    role: "Freelance developer. Field app, web dashboard, and freelancer portal.",
    status: "Live on the App Store",
    platforms: ["iPhone and iPad", "Android build", "Web"],
    stack: [
      "Expo SDK 54",
      "React Native",
      "expo-router",
      "expo-sqlite",
      "MapLibre",
      "GalliMaps",
      "react-hook-form",
      "Zod",
      "Zustand",
      "TanStack Query",
      "Better Auth",
      "expo-print",
      "Refine",
      "Ant Design",
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/np/app/mr-valuator/id6761289671",
      },
      { label: "Field app repo", href: gh("evaluation_employee") },
      { label: "Freelancer portal repo", href: gh("evaluation_freelancer") },
    ],
    image: mrvaluator,
    context: [
      "In Nepal, banks need a property valuation before they lend against land or a house. A valuer goes to the site, checks the plot, notes the risks, takes photos, and writes a report in the format that bank asks for.",
      "Mr. Valuator moves that work from paper to a structured digital flow, from the site visit to report-ready data. It is built for banks, valuation firms, engineers, surveyors, and field teams across Nepal.",
    ],
    challenge: {
      summary:
        "The app has to work where the valuer is standing, not where the Wi-Fi is. A half-filled form can never be lost, and every report has to match what the bank expects.",
      constraints: [
        "Sites often have weak or no signal. Capture has to work fully offline and sync later.",
        "The form is long. It runs over seven steps, from location to payment.",
        "Land is measured in local units. Hills use ropani, aana, paisa, and dam. The Terai uses bigha, kattha, and dhur.",
        "Each bank wants its own report. Export covers 100+ bank-specific formats.",
        "Photos are big and mobile data is not free, so re-uploading the same images is a real cost.",
        "Valuers, freelancers, and admins need different access.",
      ],
    },
    scope: [
      "Built the Expo field app end to end: map capture, the seven-step form, local storage, sync, PDF receipts, and auth with biometrics.",
      "Built the freelancer portal in Refine and Ant Design: dashboard, assignments, open jobs, and a points wallet.",
      "Built the web dashboard for admins, with role-based access.",
      "Shipped the field app to the App Store for iPhone and iPad.",
    ],
    solution: [
      "The field app is offline-first. Every valuation is written to SQLite on the device first. The network is only used when it is there.",
      "A valuer starts on a map. They move the map under a fixed centre pin to mark the plot. The app then asks GalliMaps for that point's ward, heritage sites, flood and landslide zones, water bodies, and transmission lines, and fills in the risk fields.",
      "The rest of the form is split into seven steps: Property Location, Basic Details, Property Details, Building & Documents, Site Plan, Property Images, and Payment & Details. A draft is saved each time the valuer moves to the next step.",
      "When the phone is back online, the app syncs finished valuations to the backend, which files them into a Google Drive folder per evaluation. Freelancers see their assignments, open jobs, and points in the portal.",
    ],
    architecture: {
      caption:
        "The field app owns its data and syncs when it can. The portal and the dashboard talk to the same backend.",
      layers: [
        {
          label: "Clients",
          nodes: [
            {
              id: "field",
              label: "Expo field app",
              detail: "SQLite, drafts, sync",
            },
            {
              id: "portal",
              label: "Freelancer portal",
              detail: "Refine + Ant Design",
            },
            {
              id: "dashboard",
              label: "Web dashboard",
              detail: "Admin, role-based",
            },
          ],
        },
        {
          label: "Services",
          nodes: [
            {
              id: "galli",
              label: "GalliMaps",
              detail: "Tiles, property data",
            },
            {
              id: "api",
              label: "Backend API",
              detail: "Auth, banks, sync",
            },
          ],
        },
        {
          label: "Storage",
          nodes: [
            {
              id: "drive",
              label: "Google Drive",
              detail: "Folder per valuation",
            },
          ],
        },
      ],
      edges: [
        { from: "field", to: "galli", label: "lat/lng to risks" },
        { from: "field", to: "api", label: "POST /api/sync/valuation" },
        { from: "portal", to: "api", label: "/api/freelancer/*" },
        { from: "dashboard", to: "api", label: "admin" },
        { from: "api", to: "drive", label: "files + folder id" },
      ],
      notes: [
        "The backend and the dashboard are private. This diagram only shows what the public field app and portal call.",
      ],
    },
    deepDives: [
      {
        id: "offline-first-sync",
        title: "Offline-first storage and sync",
        problem:
          "A valuer can spend an hour at a site with no signal. If the app is killed or the phone dies, the work cannot vanish. And when the signal comes back, sync should just happen, without draining data or the battery.",
        approach: [
          "SQLite on the device is the source of truth. It holds tables for valuations, images, a sync queue, audit logs, and payments. New columns are added with small additive migrations, so old installs upgrade in place.",
          "The open form is also saved as a versioned draft, with the step the valuer was on. Reopening the app puts them back where they stopped.",
          "A hook listens for network changes. It waits three seconds for the connection to settle, then syncs if auto-sync is on, the user is signed in, nothing else is syncing, and the last run was more than five minutes ago. Users can also limit auto-sync to Wi-Fi.",
          "Sync walks the pending valuations one at a time. Each row is marked syncing, then synced or error with the message. An expired session stops with a clear 'log in again' message instead of failing silently.",
        ],
        tradeoffs: [
          "One valuation at a time is slower than parallel uploads. On a weak connection it is more reliable, and the progress bar stays honest.",
          "Status lives on the row, not only in a queue. That makes the sync screen a simple query.",
        ],
        snippet: {
          language: "ts",
          caption: "The checks before an automatic sync.",
          source: {
            label: "lib/sync/auto-sync.ts",
            href: gh("evaluation_employee", "lib/sync/auto-sync.ts"),
          },
          code: `const isConnected =
  networkState.isConnected && networkState.isInternetReachable !== false
if (!isConnected) return
if (
  autoSyncOnWifiOnly &&
  networkState.type !== Network.NetworkStateType.WIFI
) {
  return // Wi-Fi only mode, not on Wi-Fi
}
const now = Date.now()
if (now - lastAutoSyncRef.current < MIN_AUTO_SYNC_INTERVAL_MS) {
  return // too soon since the last auto-sync (5 min)
}`,
        },
      },
      {
        id: "skip-unchanged-photos",
        title: "Not paying twice for the same photos",
        problem:
          "A valuation carries property photos, document photos, and a site plan. If the valuer fixes one typo and syncs again, sending every image again wastes mobile data and time.",
        approach: [
          "Before each sync the app hashes every image with SHA-256. After a successful sync it stores those hashes on the row.",
          "Next time, it compares the new hashes with the stored ones. If nothing changed, it sends the form data with empty image lists and an imagesUnchanged flag, and the server keeps the files it already has.",
        ],
        tradeoffs: [
          "Hashing costs some CPU on the phone. That is cheap next to uploading the same megabytes again on mobile data.",
          "The check is all or nothing. One changed photo resends the set. It keeps the server side simple.",
        ],
        snippet: {
          language: "ts",
          caption: "Hash, compare, and only send images when they changed.",
          source: {
            label: "lib/sync/sync-manager.ts",
            href: gh("evaluation_employee", "lib/sync/sync-manager.ts"),
          },
          code: `const currentHashes: SyncedImageHashes = {
  propertyImages: await Promise.all(propertyImages.map((b) => sha256Hex(b))),
  sitePlan: sitePlanImage ? await sha256Hex(sitePlanImage) : null,
  documentPhotos: await Promise.all(documentImages.map((b) => sha256Hex(b))),
}
const storedHashes = parseSyncedImageHashes(valuation.synced_image_hashes ?? null)
const imagesUnchanged = imageHashesMatch(storedHashes, currentHashes)

const bodyPropertyImages = imagesUnchanged ? [] : propertyImages
const bodyDocumentImages = imagesUnchanged ? [] : documentImages`,
        },
      },
      {
        id: "map-first-capture",
        title: "Map-first capture with risk data filled in",
        problem:
          "Typing a location and then looking up flood zones, heritage areas, and power lines by hand is slow and easy to get wrong.",
        approach: [
          "The location step uses MapLibre with GalliMaps tiles. The pin stays in the centre and the valuer moves the map, which is easier to aim with a thumb than dragging a pin.",
          "When the point is set, the app calls the GalliMaps property evaluation API with the latitude and longitude. It returns the ward, old ward and VDC, conservation and heritage areas, disaster zones, water bodies, and transmission lines, and the form uses those to fill the risk fields.",
          "For orientation there is a live compass. The site plan is drawn on an SVG plotter and saved as a PNG with view-shot, so it can go into the report like any other image.",
        ],
        tradeoffs: [
          "The risk data depends on a third-party API. If it fails, the valuer can still fill the fields by hand.",
        ],
        snippet: {
          language: "ts",
          caption:
            "The compass turns the short way round, so 359° to 1° is a small step and not a full spin.",
          source: {
            label: "components/CompassView.tsx",
            href: gh("evaluation_employee", "components/CompassView.tsx"),
          },
          code: `function shortestArc(from: number, to: number): number {
  const delta = ((to - from + 540) % 360) - 180
  return from + delta
}`,
        },
      },
      {
        id: "local-units",
        title: "Nepali land units and bank details",
        problem:
          "Deeds use ropani or bigha depending on the region. Banks want consistent numbers, and every valuation must name the right bank and branch.",
        approach: [
          "A unit converter turns every local unit into square metres first, then out to any other unit. One base unit means one set of constants to get right.",
          "The bank and branch pickers load from the backend, so a new bank or branch shows up without an app release.",
          "Each valuation gets a reference built from the client name, a three-letter district prefix, and the plot number.",
        ],
        snippet: {
          language: "ts",
          caption: "Base constants. Everything converts through square metres.",
          source: {
            label: "lib/nepal-unit-converter.ts",
            href: gh("evaluation_employee", "lib/nepal-unit-converter.ts"),
          },
          code: `const ROPANI_M2 = 508.72
const AANA_PER_ROPANI = 16
const PAISA_PER_ROPANI = 64
const DAM_PER_ROPANI = 256
const BIGHA_M2 = 6772.63
const KATTHA_PER_BIGHA = 20
const DHUR_PER_BIGHA = 400`,
        },
      },
    ],
    results: [
      "Live on the App Store for iPhone and iPad.",
      "Valuers can capture a full site visit with no signal and sync it later.",
      "Report export covers 100+ bank-specific formats.",
      "Payment receipts are generated as PDFs on the device with expo-print and can be shared from the app.",
      "The freelancer portal ships with a multi-stage Dockerfile that runs as a non-root user, plus a Vercel config for SPA routing.",
    ],
    lessons: [
      "Writing to the device first made every other feature simpler. Sync became a background job instead of something every screen had to handle.",
      "Writing the plan down first helped. The repo has a 493-line plan that lists edge cases, like the app being killed mid-form, before any code was written.",
    ],
    next: [
      "Move to a batch sync endpoint with client event IDs, like TrailNav, so a retry can never create a duplicate valuation.",
      "Upload photos on their own, resumable, instead of as base64 inside one JSON request.",
      "Add automated tests around the sync manager and the unit converter.",
    ],
  },
  {
    slug: "trailnav-nepal",
    title: "TrailNav Nepal",
    summary:
      "Expo app and Hono API for geospatial trail data, built with parallel coding agents.",
    seoTitle: "TrailNav Nepal Case Study · PostGIS, Hono & Expo App",
    seoDescription:
      "Expo trekking app and geospatial REST API for Nepal trails, built with MapLibre, Bun, Hono, PostGIS, and Cloudflare R2. The API is built and tested.",
    type: "Personal project",
    role: "Solo. API design, architecture playbook, agent orchestration, and review.",
    status: "API built and tested. Mobile app in progress.",
    platforms: ["iOS and Android (Expo)", "REST API"],
    stack: [
      "Expo SDK 58",
      "MapLibre",
      "expo-sqlite",
      "Bun",
      "Hono",
      "PostgreSQL",
      "PostGIS",
      "Drizzle ORM",
      "Better Auth",
      "Arcjet",
      "Cloudflare R2",
      "Zod",
      "Docker",
      "GitHub Actions",
      "Claude Code",
      "Cursor",
    ],
    links: [
      { label: "App repo", href: gh("trailnav-nepal") },
      { label: "API repo", href: gh("trailnav-api") },
    ],
    context: [
      "Trekking routes in Nepal go far past phone coverage. Trekkers want trails, nearby teahouses and water sources, and safety reports, and they want to record their own tracks.",
      "TrailNav is an Expo app and a Hono API for that. I also used it to see how far I could push parallel coding agents on a real codebase, with me as the architect and reviewer.",
    ],
    challenge: {
      summary:
        "A phone may record for days without a connection. When it comes back, the server has to accept a pile of changes without duplicates and without losing newer data.",
      constraints: [
        "Offline for long stretches. Writes queue on the device and arrive later, maybe more than once.",
        "Map queries by bounding box and by distance from a point.",
        "GPX files from real devices, with noisy GPS altitude.",
        "Photo and GPX uploads should not pass through the API server.",
        "Public auth and API routes need rate limits and abuse protection.",
        "Agents trained on older docs write outdated Expo and MapLibre code unless they are told otherwise.",
      ],
    },
    scope: [
      "Designed and built the API: modules for trails, waypoints, tracks, safety, packs, media, moderation, sync, and users, with role-based access.",
      "Wrote a 550-line architecture and agent playbook that splits the mobile work into parallel waves with shared guardrails.",
      "Ran the agents with Claude Code and Cursor, and reviewed and tested every agent's output.",
      "Set up Docker, CI, and the OpenAPI docs.",
    ],
    solution: [
      "The API runs on Bun with Hono, with Postgres and PostGIS behind Drizzle. Every request is validated with Zod, and the same contracts live in the app repo so both sides agree on shapes.",
      "Offline writes go up in batches to POST /sync/batch. Each item carries a client event ID, so a retry is recognised and answered as a duplicate instead of being applied twice. Changes come down with GET /sync/pull?since=.",
      "Photos and GPX files go straight to Cloudflare R2 with presigned URLs. The API only signs the upload.",
      "Arcjet adds a shield, a sliding-window limit of 100 requests a minute on the API and 30 on auth, and blocks disposable or invalid emails at signup.",
    ],
    architecture: {
      caption:
        "The app writes locally and syncs in batches. The API only signs uploads, so files go straight to R2.",
      layers: [
        {
          label: "Device",
          nodes: [
            {
              id: "app",
              label: "Expo app",
              detail: "SQLite outbox, MapLibre",
            },
          ],
        },
        {
          label: "API",
          nodes: [
            {
              id: "api",
              label: "Hono on Bun",
              detail: "Arcjet, Better Auth, Zod",
            },
          ],
        },
        {
          label: "Data",
          nodes: [
            {
              id: "pg",
              label: "PostGIS",
              detail: "Trails, tracks, sync log",
            },
            {
              id: "r2",
              label: "Cloudflare R2",
              detail: "Photos, GPX",
            },
          ],
        },
      ],
      edges: [
        { from: "app", to: "api", label: "POST /sync/batch" },
        { from: "api", to: "app", label: "GET /sync/pull?since=" },
        { from: "api", to: "pg", label: "ST_DWithin, ST_Intersects" },
        { from: "api", to: "r2", label: "presigned PUT URL" },
      ],
      notes: [
        "Photos and GPX files upload from the app straight to R2 with the presigned URL.",
        "The mobile outbox and offline map packs are planned in Wave 3 of the playbook. The API side of sync is built and tested.",
      ],
    },
    deepDives: [
      {
        id: "idempotent-sync",
        title: "Idempotent batch sync",
        problem:
          "A phone that was offline sends a batch. The response gets lost on a bad connection, so the phone sends the same batch again. Nothing should be created twice, and an old edit should not overwrite a newer one.",
        approach: [
          "Each item in a batch has a clientEventId made on the device, plus the entity, the operation, the payload, and the time it changed on the device. A batch holds up to 100 items.",
          "The server checks the sync log first. If it has already seen that clientEventId, it answers duplicate with the server ID it gave the first time.",
          "Then it checks ownership, compares the server's updatedAt with the client's time to catch stale updates, and validates the payload. Every outcome is written to the sync log, so the next retry is a cheap lookup.",
          "Each item gets its own result: accepted, duplicate, conflict, or rejected. One bad item does not fail the whole batch.",
        ],
        tradeoffs: [
          "Per-item results mean the client has more cases to handle. The upside is that one bad record never blocks a whole trek of good ones.",
          "Stale checks trust the device clock. That is fine for one user's own tracks, which is what syncs today.",
        ],
        snippet: {
          language: "ts",
          caption: "The batch contract both repos share.",
          source: {
            label: "src/contracts/sync.ts",
            href: gh("trailnav-api", "src/contracts/sync.ts"),
          },
          code: `export const SyncBatchItemSchema = z.object({
  clientEventId: EntityIdSchema,
  entityType: SyncEntityTypeSchema, // recorded_track | safety_report | waypoint_photo
  entityId: EntityIdSchema,
  operation: SyncOperationSchema, // create | update | delete
  payload: z.record(z.string(), z.unknown()),
  clientUpdatedAt: IsoTimestampSchema,
})

export const SyncBatchRequestSchema = z.object({
  deviceId: z.string().min(1),
  items: z.array(SyncBatchItemSchema).max(100),
})

// per item: "accepted" | "duplicate" | "conflict" | "rejected"`,
        },
      },
      {
        id: "postgis-queries",
        title: "Map queries in PostGIS",
        problem:
          "The map asks for trails inside the visible area and for waypoints near the trekker, like teahouses, water sources, passes, viewpoints, and monasteries. Doing that in app code would mean loading far too much data.",
        approach: [
          "Small typed helpers wrap the PostGIS calls, so queries stay readable in Drizzle.",
          "Bounding-box search uses ST_Intersects with ST_MakeEnvelope. Radius search casts to geography and uses ST_DWithin, so the radius is in real metres.",
          "Trail lines can come back simplified with ST_SimplifyPreserveTopology to keep responses small for overview maps.",
        ],
        tradeoffs: [
          "Geography casts are slower than plain geometry. Correct distances in metres matter more on mountain trails than the small speed gain.",
        ],
        snippet: {
          language: "ts",
          caption: "Radius search in metres.",
          source: {
            label: "src/db/postgis.ts",
            href: gh("trailnav-api", "src/db/postgis.ts"),
          },
          code: `export function stDWithinMeters(
  column: AnyPgColumn,
  lon: number,
  lat: number,
  radiusMeters: number,
): SQL {
  return sql\`ST_DWithin(\${column}::geography,
    ST_SetSRID(ST_MakePoint(\${lon}, \${lat}), 4326)::geography,
    \${radiusMeters})\`
}`,
        },
      },
      {
        id: "gpx-elevation",
        title: "GPX import and honest elevation numbers",
        problem:
          "GPS altitude jumps around by a few metres all the time. If you add up every little rise, a flat walk shows hundreds of metres of climbing.",
        approach: [
          "GPX files are parsed into a LineString with altitude and time for each point.",
          "Distance adds up haversine segments. Elevation gain uses a 3 m deadband: a change only counts once the altitude moves more than 3 m from the last counted point.",
          "Jumps of more than 250 m between points are flagged as spikes instead of being trusted.",
        ],
        snippet: {
          language: "ts",
          caption: "The deadband that filters GPS altitude noise.",
          source: {
            label: "src/shared/geo/metrics.ts",
            href: gh("trailnav-api", "src/shared/geo/metrics.ts"),
          },
          code: `const deadbandDelta = alt - anchorAltitude
if (deadbandDelta > deadbandM) {
  elevationGainM += deadbandDelta
  anchorAltitude = alt
} else if (deadbandDelta < -deadbandM) {
  elevationLossM += Math.abs(deadbandDelta)
  anchorAltitude = alt
}`,
        },
      },
      {
        id: "agent-playbook",
        title: "Building with parallel coding agents",
        problem:
          "Several agents working at once will step on each other, and each one tends to write code for older versions of Expo and MapLibre.",
        approach: [
          "I wrote the architecture and agent playbook first. It sets the repo boundaries, the app's folder layout, the packages to install, and the MCP servers each agent can use.",
          "The work is split into waves. Wave 0 is one lead agent laying the foundation. Wave 1 runs three agents in parallel: local database, geo maths, and the map engine. Later waves cover tracking, safety, and the sync engine.",
          "Every agent gets the same guardrails: the Expo SDK 58 file system API, MapLibre v11's renamed components, background location rules, and SQLite in WAL mode. AGENTS.md tells agents to read the versioned Expo docs first, and CLAUDE.md points Claude Code at it.",
          "I reviewed and tested every agent's output before it merged.",
        ],
        tradeoffs: [
          "Writing the playbook took real time before any code. It paid back by keeping agents in their lanes.",
        ],
        snippet: {
          language: "md",
          caption: "One of the guardrails every agent prompt includes.",
          source: {
            label: "docs/ARCHITECTURE_AND_AGENT_PLAYBOOK.md",
            href: gh(
              "trailnav-nepal",
              "docs/ARCHITECTURE_AND_AGENT_PLAYBOOK.md"
            ),
          },
          code: `- Never write network requests inside the background GPS
  callback — append raw points straight to SQLite (WAL mode).
- Enable PRAGMA journal_mode = WAL; and PRAGMA foreign_keys = ON;
  on DB open.`,
        },
      },
    ],
    results: [
      "API covered by 9 test files: sync, RBAC, PostGIS, GPX and tracks, trails and waypoints, packs and media, moderation, contracts, and the app shell.",
      "GitHub Actions runs typecheck, tests, and a production build on every push and pull request to main.",
      "Multi-stage Docker image on Bun slim, running as a non-root user with a health check. Docker Compose brings up PostGIS 16 locally.",
      "OpenAPI docs served with Scalar.",
      "The app shares the API's contracts, so request and response shapes match on both sides.",
    ],
    lessons: [
      "Agents are fast, but only inside clear lanes. The guardrails list did more for code quality than any single prompt.",
      "Designing the sync contract before the app made the offline story much easier to reason about.",
    ],
    next: [
      "Build the mobile outbox from Wave 3, with clientEventIds made on the device.",
      "Offline map packs for whole regions.",
      "Field-test track recording on a real trek and tune the GPS smoothing.",
    ],
  },
  {
    slug: "oripari",
    title: "Oripari",
    summary:
      "React Native and Firebase community app for Nepalis in Australia, shipped to both stores.",
    seoTitle: "Oripari Case Study · React Native & Firebase Community App",
    seoDescription:
      "React Native and Firebase community app for Nepalis in Australia, with rooms, jobs, events, chat, and real-time notifications on iOS and Android.",
    type: "Product work at Probits",
    role: "Web & Mobile Developer at Probits. Built the app and shipped it to both stores.",
    status: "Live on Google Play and the App Store",
    platforms: ["iPhone", "Android"],
    stack: ["React Native", "Firebase"],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/np/app/oripari/id6737851096",
      },
    ],
    image: oripari,
    context: [
      "Nepalis in Australia, many of them students, look for rooms, jobs, and community events in lots of different places. Oripari puts those in one app.",
    ],
    challenge: {
      summary:
        "One app has to cover several very different needs, and people have to be able to trust what they see.",
      constraints: [
        "Rooms for rent and shared places across Australia, with direct contact to the owner.",
        "Part-time, full-time, and casual jobs.",
        "Local community and cultural events.",
        "Daily horoscope, chat with astrologers, and a Nepali calendar with festivals and reminders.",
      ],
    },
    scope: [
      "Built the React Native app with Firebase behind it.",
      "Shipped it to Google Play and the App Store.",
    ],
    solution: [
      "The app is organised around rooms, jobs, events, and astrology, with search and filters across listings.",
      "It has in-app chat, real-time notifications for new rooms, jobs, and events, and verified posts.",
    ],
    architecture: {
      layers: [
        {
          label: "Client",
          nodes: [
            {
              id: "app",
              label: "React Native app",
              detail: "iOS and Android",
            },
          ],
        },
        {
          label: "Backend",
          nodes: [{ id: "firebase", label: "Firebase" }],
        },
      ],
      edges: [{ from: "app", to: "firebase", label: "data, chat, alerts" }],
    },
    results: ["Shipped to Google Play and the App Store."],
  },
  {
    slug: "mdesk",
    title: "MDESK",
    summary:
      "Institute-management SaaS for education consultancies, with a reusable React dashboard.",
    seoTitle: "MDESK Case Study · Institute Management SaaS in React",
    seoDescription:
      "Institute-management SaaS built in React for education consultancies, covering admissions, student records, fees, and live attendance. The product is live.",
    type: "Product work at Margintop Solutions",
    role: "Frontend / Full-Stack Developer at Margintop Solutions. I built MDESK end to end.",
    status: "Live",
    platforms: ["Web"],
    stack: ["React", "REST API", "Auth", "Next.js (public site)"],
    links: [
      {
        label: "Live site",
        href: "https://mdesk.margintopsolutions.com.np/",
      },
    ],
    image: mdesk,
    compact: true,
    context: [
      "Education consultancies and institutes run on admissions, students, classes, and fees.",
      "MDESK is an institute-management SaaS for them. It covers admissions, student records, fees, and live attendance. Consultancies such as Starbridge use it.",
    ],
    challenge: {
      summary:
        "Every part of the institute has to be connected. An admission becomes a student record, and that record drives fees and attendance.",
      constraints: [
        "Admissions, student records, fees, and attendance all sit on the same students, so the data has to stay in step.",
        "Attendance is live. Teachers mark it in class on a phone, and the office sees it as it happens.",
        "Staff need to sign in, and access has to be handled through auth.",
      ],
    },
    scope: [
      "Built MDESK end to end: the React frontend, REST API integration, and auth.",
      "Built the reusable React dashboard system that the modules are built on.",
    ],
    solution: [
      "The dashboard is a React app. It talks to the backend through a REST API, and auth controls who can sign in.",
      "The product is split into modules: Inquiry, Courses, Classes, Students, Attendance, and Finance. Admissions start as inquiries, student records hold each student's course and payment status, and fees track payments, dues, and balances.",
      "Attendance is phone-first. Teachers mark it in class and it syncs live to the office.",
    ],
    architecture: {
      caption:
        "The React dashboard talks to the backend through a REST API. Auth gates access.",
      layers: [
        {
          label: "Client",
          nodes: [
            {
              id: "dashboard",
              label: "React dashboard",
              detail: "Reusable dashboard system",
            },
          ],
        },
        {
          label: "API",
          nodes: [
            {
              id: "rest",
              label: "REST API",
              detail: "Auth and data",
            },
          ],
        },
        {
          label: "Backend",
          nodes: [{ id: "backend", label: "Backend API" }],
        },
      ],
      edges: [
        { from: "dashboard", to: "rest", label: "REST calls, auth" },
        { from: "rest", to: "backend", label: "requests" },
      ],
    },
    deepDives: [
      {
        id: "reusable-dashboard",
        title: "One reusable dashboard for every module",
        problem:
          "MDESK has several modules: inquiries, courses, classes, students, attendance, and finance. They all need the same kind of dashboard screens.",
        approach: [
          "I built a reusable React dashboard system, and the modules are built on it. A new module starts from the same dashboard instead of a new one.",
        ],
      },
      {
        id: "rest-and-auth",
        title: "REST API integration and auth",
        problem:
          "The dashboard needs the institute's data from the backend, and only signed-in staff should reach it.",
        approach: [
          "I connected the React frontend to the backend through its REST API, so the modules load and save their data through it.",
          "I also built the auth side, so staff sign in before they can use the dashboard.",
        ],
      },
    ],
    results: [
      "Live at mdesk.margintopsolutions.com.np.",
      "Consultancies such as Starbridge use MDESK. The public site lists the institutes that run on it.",
    ],
  },
  {
    slug: "receipt-rival",
    title: "ReceiptRival",
    summary:
      "Expo and Convex bill-splitting app with real-time data, plus a Hono API.",
    seoTitle:
      "ReceiptRival Case Study · Expo, Convex & Hono Bill-Splitting App",
    seoDescription:
      "Expo bill-splitting app with Convex for real-time splits, plus a Hono and PostgreSQL API and an offline SQLite client that syncs receipts later.",
    type: "Personal project",
    role: "Solo. Expo apps, Convex backend, and the Hono API.",
    status: "In development",
    platforms: ["iOS and Android (Expo)", "REST API"],
    stack: [
      "Expo",
      "Convex",
      "Better Auth",
      "expo-sqlite",
      "Bun",
      "Hono",
      "PostgreSQL",
      "Drizzle ORM",
      "Arcjet",
      "Zod",
      "Docker",
    ],
    links: [
      { label: "App repo (Convex)", href: gh("ReceiptRival") },
      { label: "Offline client repo", href: gh("receipt-rival") },
      { label: "API repo", href: gh("receipt-rival-api") },
    ],
    context: [
      "Splitting a bill is easy until someone says they will pay you back later. ReceiptRival keeps receipts, splits, and who owes whom in one place, with a bit of humour about the friends who never settle up.",
    ],
    challenge: {
      summary:
        "Money has to add up exactly, receipts get added in places with bad signal, and a retried upload must never create a second payment.",
      constraints: [
        "Split amounts must always equal the total.",
        "Receipts are often added at a restaurant, offline or on weak data.",
        "Uploads get retried, so the API has to be idempotent.",
      ],
    },
    scope: [
      "Built the first app on Expo and Convex, with Better Auth, receipt scanning, splits, and a rivals list.",
      "Built a Hono API on Postgres with modules for friends, splits, payments, settlements, receipt sync, and a leaderboard.",
      "Built an Expo client with a local SQLite outbox that syncs against that API.",
    ],
    solution: [
      "In the Convex app, a receipt photo goes to a Convex action, which sends it to an OCR service and gets the parsed receipt back. Splits and rivals are Convex queries and mutations, so every screen updates in real time.",
      "The offline client writes receipts to SQLite first, queues the change in an outbox, and syncs when it can. Pull uses an opaque cursor, so the device only downloads what changed.",
      "On the API, each sync operation is stored with a SHA-256 hash of its request. The same operation sent again gets the stored response back.",
      "A leaderboard scores late payers by how late they are, how many debts are overdue, and how much they owe, and rewards the ones who settle.",
    ],
    architecture: {
      caption:
        "The newer stack: the app writes locally and syncs through an idempotent API.",
      layers: [
        {
          label: "Device",
          nodes: [
            {
              id: "client",
              label: "Expo client",
              detail: "SQLite outbox, cursor",
            },
          ],
        },
        {
          label: "API",
          nodes: [
            {
              id: "api",
              label: "Hono on Bun",
              detail: "Arcjet, Better Auth",
            },
          ],
        },
        {
          label: "Data",
          nodes: [
            {
              id: "pg",
              label: "Postgres",
              detail: "Payments, sync ops",
            },
          ],
        },
      ],
      edges: [
        { from: "client", to: "api", label: "push bundle, upload" },
        { from: "api", to: "pg", label: "one transaction" },
      ],
      notes: [
        "The first version runs on Convex instead: Expo app, Convex queries and mutations, and a Convex action for OCR.",
      ],
    },
    deepDives: [
      {
        id: "balanced-splits",
        title: "Splits that always add up",
        problem:
          "With tax, tip, and uneven shares, rounding can leave a split a cent off. A bill app that does not add up loses trust fast.",
        approach: [
          "The createSplit mutation checks the amounts on the server, not only in the form.",
          "The creator's share plus every participant's share must equal the total within one cent. If 'Me' is not in the split, my share must be zero.",
        ],
        snippet: {
          language: "ts",
          caption: "The server-side balance check.",
          source: {
            label: "convex/splits.ts",
            href: gh("ReceiptRival", "convex/splits.ts"),
          },
          code: `const AMOUNT_TOLERANCE = 0.01

function assertAmountsBalance(
  total: number,
  includeMe: boolean,
  creatorAmount: number,
  participantSum: number,
) {
  const sum = (includeMe ? creatorAmount : 0) + participantSum
  if (Math.abs(sum - total) > AMOUNT_TOLERANCE) {
    throw new ConvexError("Amounts must add up to the split total (within $0.01).")
  }
}`,
        },
      },
      {
        id: "idempotent-receipts",
        title: "Idempotent receipt sync",
        problem:
          "The phone retries when it does not hear back. Without protection, one receipt becomes two payments.",
        approach: [
          "Every operation from the device has an ID. The API stores it with a hash of the request, unique per user, operation type, and ID.",
          "If the same ID comes back with the same hash, the API replays the stored response. If it comes back with a different body, the API answers 409 IDEMPOTENCY_CONFLICT instead of guessing.",
          "Receipt images use the same idea: the hash covers the payment, the upload ID, and a SHA-256 of the file bytes.",
          "Tests check that a bundle with client-made IDs is accepted and that duplicate IDs inside one bundle are rejected.",
        ],
        tradeoffs: [
          "Storing responses costs a bit of space. It makes retries free and safe.",
        ],
        snippet: {
          language: "ts",
          caption: "Same ID, different body: refuse it.",
          source: {
            label: "src/modules/payment/receipt-sync.service.ts",
            href: gh(
              "receipt-rival-api",
              "src/modules/payment/receipt-sync.service.ts"
            ),
          },
          code: `const existing = await receiptSyncRepository.findImageOperation(userId, uploadId)
if (existing) {
  if (existing.requestHash !== requestHash) {
    return {
      ok: false,
      code: "IDEMPOTENCY_CONFLICT",
      message: "This upload ID was already used for a different image",
      status: 409,
    }
  }
  if (existing.response) {
    return {
      ok: true,
      data: { image: existing.response as unknown as ReceiptImage, replayed: true },
    }
  }
}`,
        },
      },
      {
        id: "offline-outbox",
        title: "A local outbox with background sync",
        problem: "Adding a receipt should feel instant, even with no signal.",
        approach: [
          "The client keeps payments, items, participants, and receipt images in SQLite, with an outbox table and a per-account sync cursor.",
          "A sync run pushes ready outbox items, then uploads images for payments that have synced, then pulls pages of changes from the cursor. It stops early on an auth error.",
          "A background task runs the same sync when the OS wakes the app and the device is online.",
        ],
        snippet: {
          language: "sql",
          caption: "The outbox table.",
          source: {
            label: "src/offline/migrations.ts",
            href: gh("receipt-rival", "src/offline/migrations.ts"),
          },
          code: `CREATE TABLE IF NOT EXISTS outbox (
  id TEXT PRIMARY KEY NOT NULL,
  account_id TEXT NOT NULL,
  aggregate_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  state TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  next_attempt_at TEXT NOT NULL,
  last_error TEXT,
  lease_until TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);`,
        },
      },
    ],
    results: [
      "Two working backends: Convex for the real-time version, and a Hono and Postgres API for the offline-first version.",
      "API tests for health routes and receipt bundle validation.",
      "The API ships with a multi-stage Dockerfile and a Vercel config.",
    ],
    next: [
      "Publish to the stores.",
      "More tests on settlements and the leaderboard scoring.",
    ],
  },
  {
    slug: "clinical-talent",
    title: "Clinical Talent Australia",
    summary: "Site and dashboard, built at Margintop Solutions.",
    seoTitle: "Clinical Talent Australia · Next.js Site and Dashboard",
    seoDescription:
      "Healthcare staffing website and dashboard for Clinical Talent Australia, with a Next.js public site and locale routes, built at Margintop Solutions.",
    type: "Client work at Margintop Solutions",
    role: "Frontend / Full-Stack Developer at Margintop Solutions. Built the site and the dashboard.",
    status: "Live",
    platforms: ["Web"],
    stack: ["Next.js"],
    links: [
      {
        label: "Live site",
        href: "https://clinicaltalent.com.au/en",
      },
    ],
    image: cta,
    compact: true,
    context: [
      "Clinical Talent Australia is a healthcare staffing agency. It places nurses, doctors, and support workers with facilities across Australia, from cities to remote communities.",
    ],
    scope: ["Built the public site and the dashboard."],
    solution: [
      "The public site is a Next.js app with locale-based routes, such as /en.",
    ],
    results: ["Live at clinicaltalent.com.au."],
  },
  {
    slug: "heart-to-help",
    title: "Heart to Help",
    summary:
      "Website for an NDIS disability support provider in Sydney, built freelance.",
    seoTitle: "Heart to Help · NDIS Disability Support Website",
    seoDescription:
      "Website for Heart to Help, an NDIS disability support provider in Sydney and Waitara, built freelance as a Next.js app with ImageKit images.",
    type: "Freelance client project",
    role: "Freelance developer.",
    status: "Live",
    platforms: ["Web"],
    stack: ["Next.js"],
    links: [
      {
        label: "Live site",
        href: "https://hearttohelp.com.au/",
      },
    ],
    image: hearttohelp,
    compact: true,
    context: [
      "Heart to Help Services is an NDIS disability support provider in Sydney and Waitara, NSW.",
    ],
    solution: [
      "The site is a Next.js app. Images are served through ImageKit.",
    ],
    results: ["Live at hearttohelp.com.au."],
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
