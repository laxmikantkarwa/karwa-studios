"use client";

import { useState, type KeyboardEvent } from "react";

const nodeData = {
  tokens: {
    title: "DESIGN TOKENS",
    tag: "THEME CONTRACT",
    desc: "Tailwind-backed tokens encode type, spacing and colour once, driving fluid multi-locale layouts with RTL support and WCAG 2.1 AA contrast across 140+ portals.",
  },
  react: {
    title: "REACT / HOC LAYER",
    tag: "COMPOSITION",
    desc: "Reusable Higher-Order Component decorators wrap authorization, telemetry and error boundaries around normalized Redux state, cutting duplicated code by 40%.",
  },
  graphql: {
    title: "GRAPHQL GATEWAY",
    tag: "FEDERATED SCHEMA",
    desc: "A Node.js gateway federates disparate microservices into one GraphQL schema with cookie-secured session tokens and instantaneous client updates.",
  },
  edge: {
    title: "AWS EDGE",
    tag: "S3 / CLOUDFRONT",
    desc: "Zero-downtime CI/CD pipelines gate every release on TypeScript checks and Jest regression suites before rolling out to AWS S3 and CloudFront edge locations.",
  },
} as const;

type NodeKey = keyof typeof nodeData;

const nodes: { key: NodeKey; label: string; sub: string; x: number; width: number }[] = [
  { key: "tokens", label: "DESIGN", sub: "TOKENS", x: 8, width: 64 },
  { key: "react", label: "REACT", sub: "HOC LAYER", x: 96, width: 60 },
  { key: "graphql", label: "GRAPHQL", sub: "GATEWAY", x: 180, width: 60 },
  { key: "edge", label: "AWS", sub: "EDGE", x: 264, width: 48 },
];

export function EnterpriseArchitecture() {
  const [active, setActive] = useState<NodeKey>("react");
  const data = nodeData[active];

  const onKeyDown = (key: NodeKey) => (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActive(key);
    }
  };

  return (
    <>
      {/* Interactive Node-Flow SVG Diagram */}
      <div className="w-full bg-surface-container-low rounded-lg p-space-sm">
        {" "}
        <svg className="w-full h-auto" fill="none" viewBox="0 0 320 110" xmlns="http://www.w3.org/2000/svg">
          {/* Connecting Data Paths */}
          <path d="M72 55 H96" stroke="#bcf53b" strokeDasharray="3 3" strokeWidth="1.5">
          </path>
          <path d="M156 55 H180" stroke="#bcf53b" strokeDasharray="3 3" strokeWidth="1.5">
          </path>
          <path d="M240 55 H264" stroke="#e3e2e5" strokeDasharray="3 3" strokeWidth="1.5">
          </path>
          {nodes.map((node) => {
            const isActive = node.key === active;
            const cx = node.x + node.width / 2;
            return (
              <g
                aria-label={`Inspect ${nodeData[node.key].title}`}
                aria-pressed={isActive}
                className="cursor-pointer arch-node"
                data-node={node.key}
                key={node.key}
                onClick={() => setActive(node.key)}
                onKeyDown={onKeyDown(node.key)}
                role="button"
                tabIndex={0}
              >
                <rect fill={isActive ? "#292a2c" : "#1f2022"} height="46" rx="6" width={node.width} x={node.x} y="32">
                </rect>
                <text fill={isActive ? "#bcf53b" : "#e3e2e5"} fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="500" textAnchor="middle" x={cx} y="52">
                  {node.label}
                </text>
                <text fill="#c3c9af" fontFamily="JetBrains Mono, monospace" fontSize="7" textAnchor="middle" x={cx} y="65">
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
        {" "}
      </div>
      {/* Node Inspector Readout */}
      <div aria-live="polite" className="bg-surface-container p-space-sm rounded-lg flex flex-col gap-space-xs" id="arch-readout">
        <div className="flex items-center justify-between">
          <span className="font-label-md text-label-md text-primary-fixed" id="arch-title">
            {data.title}
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant" id="arch-tag">
            {data.tag}
          </span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant" id="arch-desc">
          {data.desc}
        </p>
      </div>
    </>
  );
}
