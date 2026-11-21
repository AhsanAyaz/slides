import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadNunito } from "@remotion/google-fonts/Nunito";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

/**
 * The signal graph of the JobList page at tag part-3, and what happens when
 * one signal changes.
 *
 * Real dependencies (src/app/pages/job-list/job-list.ts at part-3):
 *   filtered      reads filter and jobs
 *   counts        reads jobs only
 *   highlightedId linkedSignal with source filter
 *   saveFilter    effect that reads filter and writes localStorage
 *   template      reads filter, filtered, counts, highlightedId
 *
 * Timeline (30fps, 480 frames):
 *   15-50    source signals filter and jobs appear
 *   60-105   edges grow to the computeds, the derived nodes appear
 *   125-180  edges grow to the template and the effect, those nodes appear
 *   205-225  filter.set('interview') appears
 *   225      filter changes; jobs and counts dim
 *   232-272  first hop: pulse leaves filter
 *   280-318  second hop: pulse reaches the template
 *   318-346  the card list shrinks from 8 cards to 2
 *   360-390  closing caption
 *   390-480  hold
 */

const { fontFamily: FONT } = loadNunito("normal", {
  weights: ["400", "700", "800"],
  subsets: ["latin"],
});
const { fontFamily: MONO } = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

const BG = "#08080c";
const INK = "#f4f4f6";
const MUTED = "#9aa0ad";
const PANEL = "#0d1117";
const EDGE = "#20232b";
const WIRE = "#3a3550";
const PINK = "#F5147A";
const PURPLE = "#9B40FF";
const CYAN = "#22d3ee";

const STATUS_COLOR: Record<string, string> = {
  applied: "#38bdf8",
  interview: "#fbbf24",
  offer: "#4ade80",
  rejected: "#f87171",
};

// SEED_JOBS at part-3, in order.
const JOBS = [
  { company: "Northwind Robotics", status: "applied" },
  { company: "Bluefern Analytics", status: "interview" },
  { company: "Lumen Harbor", status: "offer" },
  { company: "Quillstone Labs", status: "rejected" },
  { company: "Larkspur Health Tech", status: "interview" },
  { company: "Mossbyte Games", status: "applied" },
  { company: "Glassbrook Finance", status: "applied" },
  { company: "Saffron Grid", status: "rejected" },
];

const COUNTS: [string, number][] = [
  ["applied", 3],
  ["interview", 2],
  ["offer", 1],
  ["rejected", 2],
];

// Frame marks.
const F_SET = 205;
const F_CHANGE = 225;
const F_HOP1 = 232;
const F_HOP1_END = 272;
const F_HOP2 = 280;
const F_HOP2_END = 318;
const F_SHRINK = 318;
const F_CAPTION = 360;

// Layout.
const NODE_W = 380;
const NODE_H = 150;
const COL1 = 240;
const COL2 = 800;
const ROW1 = 230;
const ROW2 = 520;
const ROW3 = 800;
const TPL_X = 1210;
const TPL_Y = 140;
const TPL_W = 660;
const TPL_H = 760;

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const ramp = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

type Pt = { x: number; y: number };

type EdgeDef = {
  id: string;
  from: Pt;
  to: Pt;
  // Optional quadratic control point.
  c?: Pt;
  grow: [number, number];
  // Pulse window, if this edge carries the change.
  pulse?: [number, number];
  // Edges fed by jobs dim when filter changes.
  dims?: boolean;
};

const pointAt = (e: EdgeDef, t: number): Pt => {
  if (!e.c) {
    return {
      x: e.from.x + (e.to.x - e.from.x) * t,
      y: e.from.y + (e.to.y - e.from.y) * t,
    };
  }
  const u = 1 - t;
  return {
    x: u * u * e.from.x + 2 * u * t * e.c.x + t * t * e.to.x,
    y: u * u * e.from.y + 2 * u * t * e.c.y + t * t * e.to.y,
  };
};

const lengthOf = (e: EdgeDef) => {
  let len = 0;
  let prev = pointAt(e, 0);
  for (let i = 1; i <= 40; i++) {
    const p = pointAt(e, i / 40);
    len += Math.hypot(p.x - prev.x, p.y - prev.y);
    prev = p;
  }
  return len;
};

const pathOf = (e: EdgeDef) =>
  e.c
    ? `M ${e.from.x} ${e.from.y} Q ${e.c.x} ${e.c.y} ${e.to.x} ${e.to.y}`
    : `M ${e.from.x} ${e.from.y} L ${e.to.x} ${e.to.y}`;

const right = COL1 + NODE_W / 2;
const left2 = COL2 - NODE_W / 2;
const right2 = COL2 + NODE_W / 2;

const EDGES: EdgeDef[] = [
  // Step 2: sources to computeds and the linkedSignal.
  {
    id: "filter-filtered",
    from: { x: right, y: ROW2 },
    to: { x: left2, y: ROW2 },
    grow: [60, 85],
    pulse: [F_HOP1, F_HOP1_END],
  },
  {
    id: "jobs-filtered",
    from: { x: right, y: ROW3 - 30 },
    to: { x: left2, y: ROW2 + 30 },
    grow: [65, 90],
    dims: true,
  },
  {
    id: "jobs-counts",
    from: { x: right, y: ROW3 },
    to: { x: left2, y: ROW3 },
    grow: [65, 90],
    dims: true,
  },
  {
    id: "filter-highlighted",
    from: { x: right - 30, y: ROW2 - NODE_H / 2 },
    to: { x: left2, y: ROW1 + 20 },
    grow: [60, 85],
    pulse: [F_HOP1, F_HOP1_END],
  },
  // Step 3: into the template and the effect.
  {
    id: "filter-effect",
    from: { x: COL1, y: ROW2 - NODE_H / 2 },
    to: { x: COL1, y: ROW1 + NODE_H / 2 },
    grow: [125, 150],
    pulse: [F_HOP1, F_HOP1_END - 8],
  },
  {
    id: "filter-template",
    from: { x: right, y: ROW2 - 40 },
    c: { x: COL2, y: 320 },
    to: { x: TPL_X, y: 390 },
    grow: [125, 155],
    pulse: [F_HOP1, F_HOP2_END - 6],
  },
  {
    id: "highlighted-template",
    from: { x: right2, y: ROW1 },
    to: { x: TPL_X, y: 250 },
    grow: [130, 155],
    pulse: [F_HOP2, F_HOP2_END],
  },
  {
    id: "filtered-template",
    from: { x: right2, y: ROW2 },
    to: { x: TPL_X, y: ROW2 },
    grow: [130, 155],
    pulse: [F_HOP2, F_HOP2_END],
  },
  {
    id: "counts-template",
    from: { x: right2, y: ROW3 },
    to: { x: TPL_X, y: ROW3 },
    grow: [130, 155],
    dims: true,
  },
];

const Edge: React.FC<{ e: EdgeDef; frame: number; dim: number }> = ({
  e,
  frame,
  dim,
}) => {
  const len = lengthOf(e);
  const grown = ramp(frame, e.grow[0], e.grow[1]);
  const lit = e.pulse
    ? interpolate(frame, e.pulse, [0, 1], {
        ...clamp,
        easing: Easing.inOut(Easing.cubic),
      })
    : 0;
  const opacity = e.dims ? 1 - 0.7 * dim : 1;

  // Arrowhead at the end, oriented along the tangent.
  const end = pointAt(e, 1);
  const before = pointAt(e, 0.97);
  const angle =
    (Math.atan2(end.y - before.y, end.x - before.x) * 180) / Math.PI;
  const headOpacity = interpolate(grown, [0.85, 1], [0, 1], clamp);
  const headColor = lit >= 1 ? PINK : PURPLE;

  const dot = pointAt(e, lit);
  const dotOpacity = e.pulse
    ? interpolate(
        frame,
        [e.pulse[0], e.pulse[0] + 3, e.pulse[1] - 2, e.pulse[1] + 4],
        [0, 1, 1, 0],
        clamp,
      )
    : 0;

  return (
    <g opacity={opacity}>
      <path
        d={pathOf(e)}
        fill="none"
        stroke={e.dims && dim > 0 ? WIRE : PURPLE}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - grown)}
      />
      {e.pulse ? (
        <path
          d={pathOf(e)}
          fill="none"
          stroke={PINK}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - lit)}
          opacity={lit > 0 ? 1 : 0}
        />
      ) : null}
      <polygon
        points="0,-11 20,0 0,11"
        fill={headColor}
        opacity={headOpacity}
        transform={`translate(${end.x - 18 * Math.cos((angle * Math.PI) / 180)} ${end.y - 18 * Math.sin((angle * Math.PI) / 180)}) rotate(${angle})`}
      />
      {e.pulse ? (
        <circle
          cx={dot.x}
          cy={dot.y}
          r={13}
          fill={PINK}
          opacity={dotOpacity}
          style={{ filter: `drop-shadow(0 0 14px ${PINK})` }}
        />
      ) : null}
    </g>
  );
};

type NodeProps = {
  x: number;
  y: number;
  name: string;
  kind: string;
  kindColor: string;
  value: React.ReactNode;
  appear: number;
  flashAt?: number;
  dim?: number;
};

const Node: React.FC<NodeProps> = ({
  x,
  y,
  name,
  kind,
  kindColor,
  value,
  appear,
  flashAt,
  dim = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - appear, fps, config: { damping: 16 } });

  // Flash peaks on arrival, then settles to a lasting pink border.
  const flash =
    flashAt === undefined
      ? 0
      : interpolate(
          frame,
          [flashAt, flashAt + 6, flashAt + 30],
          [0, 1, 0.4],
          clamp,
        );
  const touched = flashAt !== undefined && frame >= flashAt;

  return (
    <div
      style={{
        position: "absolute",
        left: x - NODE_W / 2,
        top: y - NODE_H / 2,
        width: NODE_W,
        height: NODE_H,
        boxSizing: "border-box",
        padding: "14px 24px",
        borderRadius: 18,
        backgroundColor: PANEL,
        border: `3px solid ${touched ? PINK : EDGE}`,
        boxShadow: `0 0 ${10 + 50 * flash}px rgba(245,20,122,${0.9 * flash}), 0 20px 50px rgba(0,0,0,0.45)`,
        opacity: enter * (1 - 0.65 * dim),
        transform: `translateY(${(1 - enter) * 24}px) scale(${1 + 0.05 * Math.max(0, flash - 0.4)})`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontFamily: MONO,
          fontWeight: 700,
          fontSize: 40,
          color: INK,
          lineHeight: "48px",
        }}
      >
        {name}
      </span>
      <span
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: kindColor,
          lineHeight: "34px",
        }}
      >
        {kind}
      </span>
      <div
        style={{
          fontFamily: MONO,
          fontSize: 28,
          color: MUTED,
          lineHeight: "34px",
        }}
      >
        {value}
      </div>
    </div>
  );
};

export const SignalGraph: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const header = ramp(frame, 0, 20);
  const setChip = spring({
    frame: frame - F_SET,
    fps,
    config: { damping: 14 },
  });
  const changed = frame >= F_CHANGE;
  // jobs, counts and their edges fade back when filter changes.
  const dim = ramp(frame, F_CHANGE, F_CHANGE + 20);

  const filteredValue = frame >= F_HOP1_END ? "2 jobs" : "8 jobs";
  const activeFilter = frame >= F_HOP2_END - 6 ? "interview" : "all";

  const tplEnter = spring({ frame: frame - 150, fps, config: { damping: 16 } });
  const tplFlash = interpolate(
    frame,
    [F_HOP2_END, F_HOP2_END + 6, F_HOP2_END + 30],
    [0, 1, 0.4],
    clamp,
  );
  const tplTouched = frame >= F_HOP2_END;

  const shrink = ramp(frame, F_SHRINK, F_SHRINK + 28);
  const pill = spring({
    frame: frame - (F_HOP1_END + 4),
    fps,
    config: { damping: 14 },
  });
  const caption = spring({
    frame: frame - F_CAPTION,
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BG, fontFamily: FONT, color: INK }}>
      {/* brand glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 80% 15%, rgba(245,20,122,0.14), transparent 55%),
                       radial-gradient(circle at 15% 90%, rgba(155,64,255,0.16), transparent 55%)`,
        }}
      />

      {/* header */}
      <div
        style={{
          position: "absolute",
          left: 50,
          top: 44,
          fontSize: 36,
          fontWeight: 800,
          color: MUTED,
          opacity: header,
        }}
      >
        The signal graph of the job list
      </div>

      {/* the change */}
      <div
        style={{
          position: "absolute",
          left: 700,
          top: 34,
          fontFamily: MONO,
          fontSize: 36,
          fontWeight: 700,
          color: INK,
          padding: "8px 22px",
          borderRadius: 12,
          backgroundColor: "rgba(245,20,122,0.14)",
          border: `2px solid ${PINK}`,
          opacity: setChip,
          transform: `translateY(${(1 - setChip) * -14}px)`,
        }}
      >
        filter.set(<span style={{ color: PINK }}>&apos;interview&apos;</span>)
      </div>

      {/* edges */}
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        {EDGES.map((e) => (
          <Edge key={e.id} e={e} frame={frame} dim={dim} />
        ))}
      </svg>

      {/* step 1: sources */}
      <Node
        x={COL1}
        y={ROW2}
        name="filter"
        kind="signal"
        kindColor={CYAN}
        value={
          <span style={{ color: changed ? PINK : MUTED }}>
            {changed ? "'interview'" : "'all'"}
          </span>
        }
        appear={15}
        flashAt={F_CHANGE}
      />
      <Node
        x={COL1}
        y={ROW3}
        name="jobs"
        kind="signal"
        kindColor={CYAN}
        value="8 jobs"
        appear={25}
        dim={dim}
      />

      {/* step 2: derived */}
      <Node
        x={COL2}
        y={ROW1}
        name="highlightedId"
        kind="linkedSignal"
        kindColor="#c79bff"
        value="null"
        appear={82}
        flashAt={F_HOP1_END}
      />
      <Node
        x={COL2}
        y={ROW2}
        name="filtered"
        kind="computed"
        kindColor="#c79bff"
        value={
          <span style={{ color: frame >= F_HOP1_END ? PINK : MUTED }}>
            {filteredValue}
          </span>
        }
        appear={82}
        flashAt={F_HOP1_END}
      />
      <Node
        x={COL2}
        y={ROW3}
        name="counts"
        kind="computed"
        kindColor="#c79bff"
        value="4 totals"
        appear={88}
        dim={dim}
      />

      {/* counts did not re-run */}
      <div
        style={{
          position: "absolute",
          left: COL2 - NODE_W / 2,
          width: NODE_W,
          top: ROW3 + NODE_H / 2 + 14,
          textAlign: "center",
          fontSize: 28,
          fontWeight: 700,
          color: MUTED,
          opacity: pill * 0.95,
        }}
      >
        not re-run
      </div>

      {/* step 3: effect */}
      <Node
        x={COL1}
        y={ROW1}
        name="saveFilter"
        kind="effect"
        kindColor="#fbbf24"
        value="writes localStorage"
        appear={148}
        flashAt={F_HOP1_END - 8}
      />

      {/* step 3: the JobList template */}
      <div
        style={{
          position: "absolute",
          left: TPL_X,
          top: TPL_Y,
          width: TPL_W,
          height: TPL_H,
          boxSizing: "border-box",
          padding: "24px 30px",
          borderRadius: 22,
          backgroundColor: PANEL,
          border: `3px solid ${tplTouched ? PINK : EDGE}`,
          boxShadow: `0 0 ${10 + 60 * tplFlash}px rgba(245,20,122,${0.9 * tplFlash}), 0 30px 80px rgba(0,0,0,0.45)`,
          opacity: tplEnter,
          transform: `translateY(${(1 - tplEnter) * 26}px)`,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40 }}>
            JobList template
          </span>
        </div>

        <div
          style={{
            marginTop: 14,
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 28,
            color: MUTED,
          }}
        >
          <span>active filter</span>
          <span
            style={{
              fontFamily: MONO,
              fontWeight: 700,
              color: BG,
              backgroundColor: PINK,
              borderRadius: 10,
              padding: "2px 14px",
            }}
          >
            {activeFilter}
          </span>
        </div>

        {/* card list */}
        <div style={{ marginTop: 16, height: 432 }}>
          {JOBS.map((job) => {
            const keep = job.status === "interview";
            const h = keep ? 1 : 1 - shrink;
            return (
              <div
                key={job.company}
                style={{
                  height: 54 * h,
                  opacity: keep
                    ? 1
                    : 1 - interpolate(shrink, [0, 0.5], [0, 1], clamp),
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: 48,
                    boxSizing: "border-box",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 16px",
                    borderRadius: 10,
                    backgroundColor: "#11151c",
                    border: `1px solid ${EDGE}`,
                    fontSize: 28,
                  }}
                >
                  <span>{job.company}</span>
                  <span
                    style={{
                      fontSize: 28,
                      fontWeight: 700,
                      color: STATUS_COLOR[job.status],
                    }}
                  >
                    {job.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* stats bar */}
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            borderRadius: 12,
            backgroundColor: "#11151c",
            border: `1px solid ${EDGE}`,
            padding: "10px 0",
          }}
        >
          {COUNTS.map(([status, n]) => (
            <div
              key={status}
              style={{
                flex: 1,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  fontSize: 44,
                  fontWeight: 800,
                  color: STATUS_COLOR[status],
                }}
              >
                {n}
              </span>
              <span style={{ fontSize: 28, color: MUTED }}>{status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* closing caption */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 960,
          display: "flex",
          justifyContent: "center",
          opacity: caption,
          transform: `translateY(${(1 - caption) * 14}px)`,
        }}
      >
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            borderLeft: `6px solid ${PURPLE}`,
            paddingLeft: 20,
          }}
        >
          Change a signal. Angular updates the components that read it.
        </div>
      </div>
    </AbsoluteFill>
  );
};
