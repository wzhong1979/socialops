import { useEffect, useState } from 'react';
import {
  Flame,
  Network,
  Pause,
  Play,
  Share2,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

type ClusterId = 'all' | 'video' | 'social' | 'community';

interface GraphNode {
  id: string;
  x: number;
  y: number;
  r: number;
  cluster: 'video' | 'social' | 'community' | 'core';
  color: string;
  stroke: string;
  isHub?: boolean;
  label?: string;
  labelZh?: string;
  labelEn?: string;
  metricZh?: string;
  metricEn?: string;
  synergyZh?: string;
  synergyEn?: string;
  labelPos?: 'top' | 'bottom' | 'center';
}

interface GraphEdge {
  from: string;
  to: string;
  curve: number;
  kind: 'intra' | 'bridge';
  color: string;
  animated?: boolean;
  dur?: number;
  dualPacket?: boolean;
}

// Spacious 680x440 coordinate space with ~288 nodes and ~700+ edges
const HUB_NODES: GraphNode[] = [
  {
    id: 'matrix-core',
    x: 344,
    y: 222,
    r: 27,
    cluster: 'core',
    color: '#0D9488',
    stroke: '#5EEAD4',
    isHub: true,
    label: 'Matrix',
    labelZh: '全网品牌影响力',
    labelEn: 'Brand Gravity Hub',
    metricZh: '150亿+ 持续飙升',
    metricEn: '15B+ Rising Impact',
    synergyZh: '7 大主流媒体节点高速交换信号，全网品牌影响力随曝光与口碑持续攀升',
    synergyEn: 'High-speed cross-platform signal exchange steadily compounding global brand influence',
    labelPos: 'center',
  },
  // Community & Buzz Cluster Hubs (Left)
  {
    id: 'x-hub',
    x: 156,
    y: 234,
    r: 22,
    cluster: 'community',
    color: '#818CF8',
    stroke: '#C7D2FE',
    isHub: true,
    label: 'X (Twitter)',
    metricZh: '1,100+ 账号 · ↑38%',
    metricEn: '1,100+ Accts · ↑38%',
    synergyZh: '百号并发话题高频转发与接力，快速引爆舆情扩散曲线',
    synergyEn: 'Rapid 100-acct thread relays accelerate brand buzz velocity',
    labelPos: 'top',
  },
  {
    id: 'reddit-hub',
    x: 112,
    y: 138,
    r: 17,
    cluster: 'community',
    color: '#6366F1',
    stroke: '#A5B4FC',
    isHub: true,
    label: 'Reddit',
    metricZh: '210+ 垂类 · ↑29%',
    metricEn: '210+ Niche · ↑29%',
    synergyZh: '细分社区深度评测与口碑沉淀，推高谷歌与社媒长尾搜索影响力',
    synergyEn: 'Deep community trust signals lifting search & buyer intent',
    labelPos: 'top',
  },
  {
    id: 'fb-hub',
    x: 212,
    y: 328,
    r: 18,
    cluster: 'community',
    color: '#60A5FA',
    stroke: '#BFDBFE',
    isHub: true,
    label: 'Facebook',
    metricZh: '320+ 群组 · ↑31%',
    metricEn: '320+ Groups · ↑31%',
    synergyZh: '精准群组多点互动与口碑回流，持续扩大区域人群渗透率',
    synergyEn: 'Multi-node group sharing compounding regional penetration',
    labelPos: 'bottom',
  },
  // Visual & Lifestyle Cluster Hubs (Top-Right)
  {
    id: 'ig-hub',
    x: 518,
    y: 124,
    r: 22,
    cluster: 'social',
    color: '#F97316',
    stroke: '#FED7AA',
    isHub: true,
    label: 'Instagram',
    metricZh: '680+ Reels · ↑44%',
    metricEn: '680+ Reels · ↑44%',
    synergyZh: '高频承接爆款结构复刻视觉内容，持续抬升品牌主页收藏与高净值触达',
    synergyEn: 'Adapts top hooks into high-retention Reels to expand visual share of voice',
    labelPos: 'top',
  },
  {
    id: 'threads-hub',
    x: 396,
    y: 108,
    r: 16,
    cluster: 'social',
    color: '#FB7185',
    stroke: '#FECDD3',
    isHub: true,
    label: 'Threads',
    metricZh: '260+ 节点 · ↑41%',
    metricEn: '260+ Nodes · ↑41%',
    synergyZh: '与 Instagram 实时互通权重，轻量高频互动不断推高话题讨论热度',
    synergyEn: 'Real-time signal sharing with IG driving continuous conversation lift',
    labelPos: 'top',
  },
  // Short-Video Virality Cluster Hubs (Bottom-Right)
  {
    id: 'tt-hub',
    x: 530,
    y: 304,
    r: 23,
    cluster: 'video',
    color: '#10B981',
    stroke: '#A7F3D0',
    isHub: true,
    label: 'TikTok',
    metricZh: '2,100+ 爆款 · ↑62%',
    metricEn: '2,100+ Viral · ↑62%',
    synergyZh: '高频并发测爆并向全网输送高转化脚本信号，驱动整体影响力指数攀升',
    synergyEn: 'High-frequency hook tests radiate winning creative signals across all channels',
    labelPos: 'bottom',
  },
  {
    id: 'yt-hub',
    x: 406,
    y: 340,
    r: 18,
    cluster: 'video',
    color: '#14B8A6',
    stroke: '#99F6E4',
    isHub: true,
    label: 'YouTube Shorts',
    metricZh: '420+ 搜索 · ↑36%',
    metricEn: '420+ Search · ↑36%',
    synergyZh: '将爆款切片沉淀为长尾视频资产，让品牌在各大媒体池内长期滚雪球曝光',
    synergyEn: 'Turns viral remixes into compounding evergreen search reach',
    labelPos: 'bottom',
  },
];

function seeded(i: number): number {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

interface ClusterSpec {
  cluster: 'community' | 'social' | 'video';
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  count: number;
  hubs: string[];
  colors: string[];
  strokes: string[];
  seedOffset: number;
}

// Expanded ~2.5x node count (280 leaf nodes + 8 hubs = 288 nodes)
const CLUSTER_SPECS: ClusterSpec[] = [
  {
    cluster: 'community',
    cx: 150,
    cy: 234,
    rx: 132,
    ry: 152,
    count: 96,
    hubs: ['x-hub', 'reddit-hub', 'fb-hub'],
    colors: ['#818CF8', '#6366F1', '#8B5CF6', '#60A5FA', '#7C3AED'],
    strokes: ['#C7D2FE', '#A5B4FC', '#DDD6FE', '#BFDBFE', '#C4B5FD'],
    seedOffset: 10,
  },
  {
    cluster: 'social',
    cx: 486,
    cy: 136,
    rx: 168,
    ry: 88,
    count: 86,
    hubs: ['ig-hub', 'threads-hub'],
    colors: ['#F97316', '#FB7185', '#FB923C', '#EA580C', '#F43F5E'],
    strokes: ['#FED7AA', '#FECDD3', '#FFEDD5', '#FDBA74', '#FFE4E6'],
    seedOffset: 400,
  },
  {
    cluster: 'video',
    cx: 496,
    cy: 308,
    rx: 164,
    ry: 94,
    count: 98,
    hubs: ['tt-hub', 'yt-hub'],
    colors: ['#10B981', '#14B8A6', '#2DD4BF', '#059669', '#34D399'],
    strokes: ['#A7F3D0', '#99F6E4', '#CCFBF1', '#6EE7B7', '#D1FAE5'],
    seedOffset: 800,
  },
];

function buildDenseTopology(): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const leafNodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  const edgeKeys = new Set<string>();

  const addEdge = (edge: GraphEdge) => {
    const key =
      edge.from < edge.to ? `${edge.from}|${edge.to}` : `${edge.to}|${edge.from}`;
    if (edgeKeys.has(key)) return;
    edgeKeys.add(key);
    edges.push(edge);
  };

  CLUSTER_SPECS.forEach((spec) => {
    const clusterLeaves: GraphNode[] = [];

    for (let i = 0; i < spec.count; i++) {
      const idx = spec.seedOffset + i;
      const angle = i * 2.39996 + seeded(idx) * 0.62;
      const radial = 0.18 + 0.82 * Math.pow((i + 0.5) / spec.count, 0.58);
      const rawX =
        spec.cx + Math.cos(angle) * spec.rx * radial + (seeded(idx + 3) - 0.5) * 22;
      const rawY =
        spec.cy + Math.sin(angle) * spec.ry * radial + (seeded(idx + 7) - 0.5) * 18;

      const x = Math.max(20, Math.min(660, Math.round(rawX * 10) / 10));
      const y = Math.max(52, Math.min(388, Math.round(rawY * 10) / 10));

      const r = Number((2.2 + seeded(idx + 11) * 4.4).toFixed(1));
      const colorIdx = i % spec.colors.length;

      const node: GraphNode = {
        id: `${spec.cluster}-n${i}`,
        x,
        y,
        r,
        cluster: spec.cluster,
        color: spec.colors[colorIdx],
        stroke: spec.strokes[colorIdx],
      };

      clusterLeaves.push(node);
      leafNodes.push(node);

      // Connect every leaf to its closest hub + second-closest hub when nearby
      const sortedHubs = spec.hubs
        .map((hubId) => {
          const candidate = HUB_NODES.find((h) => h.id === hubId)!;
          return {
            hub: candidate,
            d: Math.hypot(candidate.x - x, candidate.y - y),
          };
        })
        .sort((a, b) => a.d - b.d);

      addEdge({
        from: sortedHubs[0].hub.id,
        to: node.id,
        curve: (seeded(idx + 19) - 0.5) * 26,
        kind: 'intra',
        color: node.color,
        animated: i % 3 === 0,
        dur: 0.72 + seeded(idx + 23) * 0.52,
      });

      if (sortedHubs[1] && i % 3 === 0) {
        addEdge({
          from: node.id,
          to: sortedHubs[1].hub.id,
          curve: (seeded(idx + 29) - 0.5) * 24,
          kind: 'intra',
          color: sortedHubs[1].hub.color,
          animated: i % 6 === 0,
          dur: 0.8 + seeded(idx + 31) * 0.45,
        });
      }
    }

    // 4 nearest-neighbor connections per leaf node -> rich organic web mesh
    clusterLeaves.forEach((a, i) => {
      const neighbors = clusterLeaves
        .map((b, j) => ({
          b,
          j,
          d: i === j ? Infinity : Math.hypot(a.x - b.x, a.y - b.y),
        }))
        .sort((u, v) => u.d - v.d)
        .slice(0, 4);

      neighbors.forEach(({ b, j }, k) => {
        addEdge({
          from: a.id,
          to: b.id,
          curve:
            ((i + j) % 2 === 0 ? 1 : -1) *
            (5 + seeded(spec.seedOffset + i + j) * 14),
          kind: 'intra',
          color: a.color,
          animated: (i + k) % 7 === 0,
          dur: 0.82 + seeded(i + j) * 0.46,
        });
      });
    });
  });

  // Intra-cluster Hub Chords (high speed)
  const hubLinks: GraphEdge[] = [
    { from: 'x-hub', to: 'reddit-hub', curve: -22, kind: 'intra', color: '#818CF8', animated: true, dur: 0.78, dualPacket: true },
    { from: 'x-hub', to: 'fb-hub', curve: 24, kind: 'intra', color: '#818CF8', animated: true, dur: 0.84, dualPacket: true },
    { from: 'reddit-hub', to: 'fb-hub', curve: -36, kind: 'intra', color: '#6366F1', animated: true, dur: 0.92 },
    { from: 'ig-hub', to: 'threads-hub', curve: -20, kind: 'intra', color: '#F97316', animated: true, dur: 0.72, dualPacket: true },
    { from: 'tt-hub', to: 'yt-hub', curve: 22, kind: 'intra', color: '#10B981', animated: true, dur: 0.7, dualPacket: true },
  ];
  hubLinks.forEach(addEdge);

  // Expanded Cross-Platform Bridges & Peer Mesh Chords (2-3x faster, denser exchange)
  const bridgeDefinitions: GraphEdge[] = [
    { from: 'tt-hub', to: 'ig-hub', curve: 46, kind: 'bridge', color: '#F59E0B', animated: true, dur: 0.85, dualPacket: true },
    { from: 'tt-hub', to: 'x-hub', curve: 54, kind: 'bridge', color: '#34D399', animated: true, dur: 0.95, dualPacket: true },
    { from: 'ig-hub', to: 'x-hub', curve: -48, kind: 'bridge', color: '#FB7185', animated: true, dur: 0.92, dualPacket: true },
    { from: 'threads-hub', to: 'reddit-hub', curve: -36, kind: 'bridge', color: '#A78BFA', animated: true, dur: 0.96, dualPacket: true },
    { from: 'yt-hub', to: 'fb-hub', curve: 26, kind: 'bridge', color: '#38BDF8', animated: true, dur: 0.88, dualPacket: true },
    { from: 'tt-hub', to: 'reddit-hub', curve: -58, kind: 'bridge', color: '#2DD4BF', animated: true, dur: 1.05 },
    { from: 'ig-hub', to: 'fb-hub', curve: 44, kind: 'bridge', color: '#FB923C', animated: true, dur: 1.02 },
    { from: 'threads-hub', to: 'tt-hub', curve: -28, kind: 'bridge', color: '#F43F5E', animated: true, dur: 0.84 },
    { from: 'yt-hub', to: 'ig-hub', curve: 32, kind: 'bridge', color: '#14B8A6', animated: true, dur: 0.9 },
    // Direct Satellite Cross-Cluster Web Mesh
    { from: 'community-n2', to: 'social-n4', curve: -24, kind: 'bridge', color: '#C084FC', animated: true, dur: 0.94 },
    { from: 'community-n8', to: 'video-n5', curve: 24, kind: 'bridge', color: '#38BDF8', animated: true, dur: 0.96 },
    { from: 'social-n6', to: 'video-n3', curve: 20, kind: 'bridge', color: '#34D399', animated: true, dur: 0.86 },
    { from: 'social-n12', to: 'video-n14', curve: -20, kind: 'bridge', color: '#FBBF24', animated: true, dur: 0.91 },
    { from: 'community-n15', to: 'social-n10', curve: -18, kind: 'bridge', color: '#F472B6', animated: true, dur: 0.89 },
    { from: 'community-n20', to: 'video-n18', curve: 20, kind: 'bridge', color: '#2DD4BF', animated: true, dur: 0.92 },
    { from: 'community-n32', to: 'social-n28', curve: -26, kind: 'bridge', color: '#818CF8', animated: true, dur: 0.98 },
    { from: 'community-n44', to: 'video-n36', curve: 22, kind: 'bridge', color: '#60A5FA', animated: true, dur: 0.95 },
    { from: 'social-n22', to: 'video-n26', curve: 18, kind: 'bridge', color: '#FB923C', animated: true, dur: 0.84 },
    { from: 'social-n42', to: 'video-n48', curve: -18, kind: 'bridge', color: '#FB7185', animated: true, dur: 0.88 },
    { from: 'community-n58', to: 'video-n62', curve: 28, kind: 'bridge', color: '#34D399', animated: true, dur: 1.0 },
    { from: 'community-n66', to: 'social-n54', curve: -22, kind: 'bridge', color: '#A78BFA', animated: true, dur: 0.97 },
    // Converging Rays to Matrix Core
    { from: 'x-hub', to: 'matrix-core', curve: -16, kind: 'bridge', color: '#818CF8', animated: true, dur: 0.65, dualPacket: true },
    { from: 'fb-hub', to: 'matrix-core', curve: 18, kind: 'bridge', color: '#60A5FA', animated: true, dur: 0.72, dualPacket: true },
    { from: 'reddit-hub', to: 'matrix-core', curve: -24, kind: 'bridge', color: '#6366F1', animated: true, dur: 0.78, dualPacket: true },
    { from: 'ig-hub', to: 'matrix-core', curve: -20, kind: 'bridge', color: '#F97316', animated: true, dur: 0.68, dualPacket: true },
    { from: 'threads-hub', to: 'matrix-core', curve: 15, kind: 'bridge', color: '#FB7185', animated: true, dur: 0.74, dualPacket: true },
    { from: 'tt-hub', to: 'matrix-core', curve: 18, kind: 'bridge', color: '#10B981', animated: true, dur: 0.62, dualPacket: true },
    { from: 'yt-hub', to: 'matrix-core', curve: -14, kind: 'bridge', color: '#2DD4BF', animated: true, dur: 0.7, dualPacket: true },
  ];

  bridgeDefinitions.forEach(addEdge);

  return {
    nodes: [...leafNodes, ...HUB_NODES],
    edges,
  };
}

const { nodes: ALL_NODES, edges: ALL_EDGES } = buildDenseTopology();
const NODE_MAP = Object.fromEntries(ALL_NODES.map((n) => [n.id, n]));

function buildCurvedPath(
  fromId: string,
  toId: string,
  curve: number,
  reverse = false
): string {
  const a = NODE_MAP[reverse ? toId : fromId];
  const b = NODE_MAP[reverse ? fromId : toId];
  if (!a || !b) return '';
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const offset = reverse ? -curve : curve;
  const cx = mx + nx * offset;
  const cy = my + ny * offset;
  return `M ${a.x} ${a.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
}

const MEDIA_INFLUENCE_SPARKS = [
  { id: 'TT', base: 64, color: '#10B981' },
  { id: 'IG', base: 56, color: '#F97316' },
  { id: 'X', base: 52, color: '#818CF8' },
  { id: 'YT', base: 46, color: '#14B8A6' },
  { id: 'FB', base: 40, color: '#60A5FA' },
  { id: 'RD', base: 35, color: '#6366F1' },
  { id: 'TH', base: 43, color: '#FB7185' },
];

export function MatrixMotionDiagram() {
  const { lang, t } = useLanguage();
  const [stage, setStage] = useState(1);
  const [clusterFocus, setClusterFocus] = useState<ClusterId>('all');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const stageTimer = window.setInterval(() => {
      setStage((prev) => (prev + 1) % 3);
    }, 3400);
    const pulseTimer = window.setInterval(() => {
      setTick((prev) => (prev + 1) % 40);
    }, 650);
    return () => {
      window.clearInterval(stageTimer);
      window.clearInterval(pulseTimer);
    };
  }, [isPlaying]);

  const stages = [
    {
      id: 0,
      label: t('01 全网集群', '01 Mesh'),
      caption: t(
        '280+ 活跃账号节点构成 7 大海外平台高密协同网络',
        '288 interconnected nodes across 7 major global media ecosystems'
      ),
      icon: Network,
    },
    {
      id: 1,
      label: t('02 高速流转', '02 Fast Relay'),
      caption: t(
        '热点脚本与爆款信号在节点间高频实时交换，双向加速破圈',
        'Winning creative & engagement signals cascade rapidly across clusters'
      ),
      icon: Share2,
    },
    {
      id: 2,
      label: t('03 势能跃升', '03 Impact Surge'),
      caption: t(
        '各主流媒体品牌声量与认知占比同步持续攀升，形成指数影响力',
        'Share of voice & media influence visibly surge across global channels'
      ),
      icon: Flame,
    },
  ];

  const activeStage = stages[stage];
  const hoveredNode =
    hoveredNodeId && NODE_MAP[hoveredNodeId]?.isHub
      ? NODE_MAP[hoveredNodeId]
      : null;

  // Dynamic rising influence figures to visualize continuous growth across global media
  const influenceIndex = (15.02 + tick * 0.014 + stage * 0.09).toFixed(2);
  const liftPct = (34.2 + tick * 0.4 + stage * 6.5).toFixed(1);
  const stageScaleFactor = stage === 2 ? 1.18 : stage === 1 ? 1.09 : 1;

  const isNodeHighlighted = (node: GraphNode) => {
    if (hoveredNodeId) {
      if (node.id === hoveredNodeId) return true;
      return ALL_EDGES.some(
        (e) =>
          (e.from === hoveredNodeId && e.to === node.id) ||
          (e.to === hoveredNodeId && e.from === node.id)
      );
    }
    if (clusterFocus !== 'all') {
      return node.cluster === clusterFocus || node.cluster === 'core';
    }
    return true;
  };

  const leafNodes = ALL_NODES.filter((n) => !n.isHub);

  return (
    <div className="relative overflow-hidden border-y border-white/[0.12] bg-[#0b0714] shadow-[0_24px_80px_rgba(0,0,0,0.72)]">
      {/* Full-Bleed Canvas With Embedded Floating Controls */}
      <div className="relative bg-[radial-gradient(circle_at_52%_52%,rgba(16,185,129,0.12),transparent_58%),radial-gradient(circle_at_24%_60%,rgba(129,140,248,0.10),transparent_50%),radial-gradient(circle_at_76%_24%,rgba(249,115,22,0.10),transparent_48%)]">
        {/* Top Floating Controls Overlay */}
        <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-2 p-3 lg:absolute lg:inset-x-0 lg:top-0">
          {/* Cluster Filter Bar */}
          <div className="pointer-events-auto inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#0b0714]/82 p-1 backdrop-blur-md">
            {[
              { id: 'all', label: t('全部', 'All'), dot: '#5EEAD4' },
              { id: 'video', label: t('短视频', 'Video'), dot: '#10B981' },
              { id: 'social', label: t('视觉', 'Visual'), dot: '#F97316' },
              { id: 'community', label: t('社区', 'Community'), dot: '#818CF8' },
            ].map((c) => {
              const active = clusterFocus === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setClusterFocus(c.id as ClusterId)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 text-[11px] whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-white/[0.14] font-semibold text-white'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.dot }} />
                  {c.label}
                </button>
              );
            })}
          </div>

          {/* Stage & Playback Bar */}
          <div className="pointer-events-auto inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#0b0714]/82 p-1 backdrop-blur-md">
            {stages.map((s) => {
              const Icon = s.icon;
              const active = stage === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setStage(s.id);
                    setIsPlaying(false);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-white/65 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <Icon className="h-3 w-3 shrink-0" />
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className="sm:hidden">0{s.id + 1}</span>
                </button>
              );
            })}
            <button
              type="button"
              aria-label={
                isPlaying ? t('暂停动图', 'Pause animation') : t('播放动图', 'Play animation')
              }
              onClick={() => setIsPlaying((prev) => !prev)}
              className="ml-0.5 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-white/15 bg-white/[0.04] text-white/80 hover:text-white"
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
          </div>
        </div>

        {/* High-Density Real-Time Network & Rising Influence SVG */}
        <svg
          viewBox="0 0 680 440"
          className="block h-auto w-full select-none"
          role="img"
          aria-label={t(
            '近 300 个社媒账号节点高速交换信息并持续放大各大海外平台品牌影响力的动态网络图',
            'Dense 288-node cross-platform network visualizing rapid signal exchange and rising media influence'
          )}
        >
          <defs>
            <radialGradient id="corePulse" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#14B8A6" stopOpacity={stage === 2 ? '0.45' : '0.32'} />
              <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
            </radialGradient>
            <filter id="bridgeGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft Cluster Fields */}
          <circle cx="150" cy="234" r={136 * stageScaleFactor} fill="rgba(129,140,248,0.038)" />
          <circle cx="486" cy="136" r={124 * stageScaleFactor} fill="rgba(249,115,22,0.038)" />
          <circle cx="496" cy="308" r={132 * stageScaleFactor} fill="rgba(16,185,129,0.045)" />
          <circle cx="344" cy="222" r={112 * stageScaleFactor} fill="url(#corePulse)" />

          {/* Concentric Expanding Brand Influence Waves */}
          {isPlaying &&
            [0, 1, 2].map((waveIdx) => (
              <circle
                key={`wave-${waveIdx}`}
                cx="344"
                cy="222"
                r="28"
                fill="none"
                stroke="#5EEAD4"
                strokeWidth="1.1"
              >
                <animate
                  attributeName="r"
                  from="28"
                  to="185"
                  dur="2.4s"
                  begin={`${waveIdx * 0.8}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="stroke-opacity"
                  from="0.45"
                  to="0"
                  dur="2.4s"
                  begin={`${waveIdx * 0.8}s`}
                  repeatCount="indefinite"
                />
              </circle>
            ))}

          {/* Layer 1: 700+ Dense Mesh Connections & High-Speed Signal Packets (2-3x faster) */}
          {ALL_EDGES.map((edge, idx) => {
            const fromNode = NODE_MAP[edge.from];
            const toNode = NODE_MAP[edge.to];
            if (!fromNode || !toNode) return null;

            const isBridge = edge.kind === 'bridge';
            const reverseFlow = stage === 0 && edge.to === 'matrix-core';
            const pathD = buildCurvedPath(edge.from, edge.to, edge.curve, reverseFlow);

            const matchesHover =
              hoveredNodeId &&
              (edge.from === hoveredNodeId || edge.to === hoveredNodeId);
            const matchesCluster =
              clusterFocus === 'all' ||
              fromNode.cluster === clusterFocus ||
              toNode.cluster === clusterFocus;

            const baseOpacity = hoveredNodeId
              ? matchesHover
                ? 0.88
                : 0.05
              : !matchesCluster
                ? 0.05
                : stage === 1 && isBridge
                  ? 0.65
                  : stage === 2 && edge.to === 'matrix-core'
                    ? 0.82
                    : isBridge
                      ? 0.38
                      : 0.2;

            const shouldAnimatePacket =
              isPlaying &&
              edge.animated &&
              matchesCluster &&
              (stage === 1 || isBridge || idx % 2 === 0);

            const baseDur = edge.dur || 0.85;
            const speedMultiplier = stage === 1 ? 0.72 : stage === 2 ? 0.82 : 1;
            const packetDur = Math.max(0.45, baseDur * speedMultiplier);

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={edge.color}
                  strokeWidth={matchesHover ? 1.7 : isBridge ? 1.15 : 0.52}
                  strokeOpacity={baseOpacity}
                />
                {shouldAnimatePacket && (
                  <>
                    <circle
                      r={isBridge ? 2.4 : 1.5}
                      fill={isBridge ? '#FFFFFF' : edge.color}
                      stroke={edge.color}
                      strokeWidth={isBridge ? 1.2 : 0}
                      filter={isBridge ? 'url(#bridgeGlow)' : undefined}
                    >
                      <animateMotion
                        dur={`${packetDur.toFixed(2)}s`}
                        repeatCount="indefinite"
                        begin={`${((idx % 13) * 0.08).toFixed(2)}s`}
                        path={pathD}
                      />
                    </circle>
                    {edge.dualPacket && (
                      <circle
                        r={1.8}
                        fill={edge.color}
                      >
                        <animateMotion
                          dur={`${packetDur.toFixed(2)}s`}
                          repeatCount="indefinite"
                          begin={`${(((idx % 13) * 0.08) + packetDur * 0.5).toFixed(2)}s`}
                          path={pathD}
                        />
                      </circle>
                    )}
                  </>
                )}
              </g>
            );
          })}

          {/* Layer 2: 280 Leaf & Satellite Account Nodes */}
          {leafNodes.map((node) => {
            const lit = isNodeHighlighted(node);
            return (
              <circle
                key={node.id}
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill={node.color}
                fillOpacity={lit ? 0.82 : 0.12}
                stroke={node.stroke}
                strokeOpacity={lit ? 0.74 : 0.12}
                strokeWidth="0.55"
              />
            );
          })}

          {/* Layer 3: Major Interactive Platform Hubs & Core Influence Ring */}
          {HUB_NODES.map((node, hubIdx) => {
            const lit = isNodeHighlighted(node);
            const isHovered = hoveredNodeId === node.id;
            const dynamicR =
              node.id === 'matrix-core'
                ? node.r + (stage === 2 ? 2.5 : 0)
                : isHovered
                  ? node.r + 2.5
                  : node.r + (stage === 2 ? 1.4 : 0);

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                className="cursor-pointer"
                opacity={lit ? 1 : 0.28}
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
              >
                {/* Pulsing Growth Aura Ring on Each Platform Hub */}
                {isPlaying && node.id !== 'matrix-core' && (
                  <circle
                    cx="0"
                    cy="0"
                    r={node.r + 2}
                    fill="none"
                    stroke={node.stroke}
                    strokeWidth="1"
                  >
                    <animate
                      attributeName="r"
                      from={String(node.r + 1)}
                      to={String(node.r + 12)}
                      dur="1.8s"
                      begin={`${(hubIdx * 0.25).toFixed(2)}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="stroke-opacity"
                      from="0.55"
                      to="0"
                      dur="1.8s"
                      begin={`${(hubIdx * 0.25).toFixed(2)}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                )}

                {node.id === 'matrix-core' && (
                  <circle
                    cx="0"
                    cy="0"
                    r={dynamicR + 7}
                    fill="none"
                    stroke="#5EEAD4"
                    strokeOpacity="0.48"
                    strokeDasharray="3 3"
                  />
                )}
                <circle
                  cx="0"
                  cy="0"
                  r={dynamicR}
                  fill={node.color}
                  fillOpacity="0.96"
                  stroke={node.stroke}
                  strokeWidth={isHovered ? 2.2 : 1.5}
                />

                {node.id === 'matrix-core' ? (
                  <>
                    <text
                      x="0"
                      y="-2"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                    >
                      {influenceIndex}B+
                    </text>
                    <text
                      x="0"
                      y="9.5"
                      textAnchor="middle"
                      fill="#CCFBF1"
                      fontSize="6.8"
                      fontWeight="600"
                    >
                      {t('全网影响力', 'IMPACT')}
                    </text>
                  </>
                ) : (
                  node.label && (
                    <g>
                      <rect
                        x="-56"
                        y={node.labelPos === 'top' ? -(dynamicR + 28) : dynamicR + 3}
                        width="112"
                        height="25"
                        rx="6"
                        fill="#08040f"
                        fillOpacity="0.82"
                        stroke={node.color}
                        strokeOpacity="0.28"
                        strokeWidth="0.7"
                      />
                      <text
                        x="0"
                        y={node.labelPos === 'top' ? -(dynamicR + 7) : dynamicR + 13}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10.5"
                        fontWeight="700"
                        style={{
                          paintOrder: 'stroke',
                          stroke: '#0b0714',
                          strokeWidth: '3.2px',
                          strokeLinejoin: 'round',
                        }}
                      >
                        {node.label}
                      </text>
                      <text
                        x="0"
                        y={node.labelPos === 'top' ? -(dynamicR + 18) : dynamicR + 24}
                        textAnchor="middle"
                        fill={node.stroke}
                        fontSize="8.2"
                        fontFamily="var(--font-mono)"
                        style={{
                          paintOrder: 'stroke',
                          stroke: '#0b0714',
                          strokeWidth: '2.8px',
                          strokeLinejoin: 'round',
                        }}
                      >
                        {lang === 'zh' ? node.metricZh : node.metricEn}
                      </text>
                    </g>
                  )
                )}
              </g>
            );
          })}
        </svg>

        {/* Bottom Floating Telemetry + Live Global Media Influence Growth Bar */}
        <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-2 p-3 lg:absolute lg:inset-x-0 lg:bottom-0">
          {/* Left Caption */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0b0714]/84 px-3 py-1.5 text-[11px] text-white/80 backdrop-blur-md sm:max-w-[58%]">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: hoveredNode ? hoveredNode.color : '#5EEAD4' }}
            />
            <span className="truncate">
              {hoveredNode
                ? `${hoveredNode.label}: ${lang === 'zh' ? hoveredNode.synergyZh : hoveredNode.synergyEn}`
                : activeStage.caption}
            </span>
          </div>

          {/* Right Live Rising Media Influence Meter */}
          <div className="inline-flex items-center gap-2.5 rounded-lg border border-[#5EEAD4]/25 bg-[#08161a]/88 px-3 py-1.5 text-[11px] backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[#5EEAD4]">
              <TrendingUp className="h-3.5 w-3.5 shrink-0" />
              <span className="font-data font-semibold tabular-nums">
                +{liftPct}%
              </span>
              <span className="hidden text-white/65 md:inline">
                {t('各大媒体影响力增速', 'Media Lift')}
              </span>
            </div>

            <div className="flex h-4 items-end gap-0.5">
              {MEDIA_INFLUENCE_SPARKS.map((bar, i) => {
                const wave = Math.sin((tick + i * 3) * 0.45) * 14 + stage * 8;
                const height = Math.min(100, Math.max(24, bar.base + wave));
                return (
                  <span
                    key={bar.id}
                    title={bar.id}
                    className="w-1.5 rounded-t-xs transition-all duration-500"
                    style={{
                      height: `${height}%`,
                      backgroundColor: bar.color,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
