import type { CSSProperties, ReactNode } from "react";
import "./ziome-diagrams.css";

function stepStyle(index: number): CSSProperties {
  return { "--zd-step": index } as CSSProperties;
}

function DiagramFrame({
  label,
  badge,
  ariaLabel,
  ledTone = "indigo",
  className = "",
  children,
}: {
  label: string;
  badge?: ReactNode;
  ariaLabel: string;
  ledTone?: "indigo" | "emerald";
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure className={`zd-stage my-6 ${className}`} role="img" aria-label={ariaLabel}>
      <div className="zd-bar">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={ledTone === "emerald" ? "zd-led zd-led-emerald shrink-0" : "zd-led shrink-0"}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium tracking-[0.11em] text-neutral-300 uppercase">
            {label}
          </span>
        </div>
        {badge ? <div className="min-w-0">{badge}</div> : null}
      </div>
      <div className="zd-body">{children}</div>
    </figure>
  );
}

function AgentGlyph({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4.5" y="7" width="15" height="12" rx="4" />
      <path d="M12 7V4.5m-7.5 8H2.75m16.75 0h1.75M9 12v1.75m6-1.75v1.75" />
    </svg>
  );
}

function CheckGlyph({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.25 8.5 6.5 11.75 12.75 4.75" />
    </svg>
  );
}

/* ==========================================================================
   1. DeployPipelineMockup (01 Proactive Agents)
   ========================================================================== */

type DeployKind = "archive" | "api" | "db" | "sandbox" | "bucket" | "vm";

const deployStages: readonly {
  step: string;
  kind: DeployKind;
  title: string;
  detail: string;
  tag: string;
  terminal: boolean;
}[] = [
  {
    step: "01",
    kind: "archive",
    title: "Source Archive",
    detail: "Packaged agent bundle",
    tag: "agent.tar.gz",
    terminal: false,
  },
  {
    step: "02",
    kind: "api",
    title: "Backend API",
    detail: "Auth & validate",
    tag: "POST /deploy",
    terminal: false,
  },
  {
    step: "03",
    kind: "db",
    title: "Postgres Queue",
    detail: "Workflow job log",
    tag: "builds · queued",
    terminal: false,
  },
  {
    step: "04",
    kind: "sandbox",
    title: "Render Sandbox",
    detail: "Isolated build",
    tag: "ephemeral",
    terminal: false,
  },
  {
    step: "05",
    kind: "bucket",
    title: "Tigris Object",
    detail: "Private bundle",
    tag: "s3://artifact",
    terminal: false,
  },
  {
    step: "06",
    kind: "vm",
    title: "Fly Machine",
    detail: "Rivet actor live",
    tag: "512 MB · READY",
    terminal: true,
  },
];

function DeployGraphic({ kind }: { kind: DeployKind }) {
  switch (kind) {
    case "archive":
      return (
        <div className="zd-visual-archive" aria-hidden="true">
          <svg viewBox="0 0 44 44" className="size-11" fill="none">
            <rect x="7" y="12" width="30" height="25" rx="5" fill="url(#zd-arc-grad)" stroke="#a5b4fc" strokeWidth="1.4" />
            <path d="M5.5 11.5C5.5 9.57 7.07 8 9 8h26c1.93 0 3.5 1.57 3.5 3.5v2.5h-33v-2.5Z" fill="#282b3a" stroke="#c7d2fe" strokeWidth="1.4" />
            <path d="M22 14v13" stroke="#818cf8" strokeWidth="1.4" strokeDasharray="2.5 2.5" strokeLinecap="round" />
            <rect x="18" y="25" width="8" height="6" rx="1.8" fill="#232638" stroke="#c7d2fe" strokeWidth="1.25" />
            <defs>
              <linearGradient id="zd-arc-grad" x1="7" y1="12" x2="37" y2="37" gradientUnits="userSpaceOnUse">
                <stop stopColor="#252836" />
                <stop offset="1" stopColor="#13141a" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );
    case "api":
      return (
        <div className="zd-visual-glyph zd-tile-mini size-11 text-indigo-200" aria-hidden="true">
          <svg viewBox="0 0 28 28" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="5.5" cy="14" r="2.25" />
            <circle cx="22.5" cy="7.5" r="2.25" />
            <circle cx="22.5" cy="20.5" r="2.25" />
            <path d="M7.75 14h4.75l4-5.5h3.75" />
            <path d="M12.5 14l4 5.5h3.75" />
            <circle cx="13" cy="14" r="2" fill="currentColor" />
          </svg>
        </div>
      );
    case "db":
      return (
        <div className="zd-visual-db" aria-hidden="true">
          <svg viewBox="0 0 44 44" className="size-11" fill="none">
            <ellipse cx="22" cy="10" rx="15" ry="5" fill="#272933" stroke="#a5b4fc" strokeWidth="1.4" />
            <path d="M7 10v22c0 2.76 6.72 5 15 5s15-2.24 15-5V10" fill="url(#zd-db-grad)" stroke="#a5b4fc" strokeWidth="1.4" />
            <path d="M7 17.5c0 2.76 6.72 5 15 5s15-2.24 15-5" stroke="#818cf8" strokeOpacity="0.65" strokeWidth="1.2" />
            <path d="M7 25c0 2.76 6.72 5 15 5s15-2.24 15-5" stroke="#818cf8" strokeOpacity="0.5" strokeWidth="1.2" />
            <defs>
              <linearGradient id="zd-db-grad" x1="7" y1="10" x2="37" y2="37" gradientUnits="userSpaceOnUse">
                <stop stopColor="#262834" />
                <stop offset="1" stopColor="#14151b" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );
    case "sandbox":
      return (
        <div className="zd-visual-sandbox" aria-hidden="true">
          <svg viewBox="0 0 44 44" className="size-11" fill="none">
            <rect x="4" y="4" width="36" height="36" rx="9" stroke="#a5b4fc" strokeOpacity="0.5" strokeWidth="1.3" strokeDasharray="3.5 3" fill="#171820" />
            <path d="M22 12l9 5.2v10.4L22 32.8l-9-5.2V17.2L22 12Z" fill="#232638" stroke="#c7d2fe" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M13 17.2 22 22.4l9-5.2M22 22.4v10.4" stroke="#818cf8" strokeWidth="1.25" />
          </svg>
        </div>
      );
    case "bucket":
      return (
        <div className="zd-visual-bucket" aria-hidden="true">
          <svg viewBox="0 0 44 44" className="size-11" fill="none">
            <path d="M9 12.5 12.2 33c.35 2.1 4.6 3.7 9.8 3.7s9.45-1.6 9.8-3.7L35 12.5" fill="url(#zd-s3-grad)" stroke="#a5b4fc" strokeWidth="1.4" />
            <ellipse cx="22" cy="12.5" rx="13" ry="4.2" fill="#262938" stroke="#c7d2fe" strokeWidth="1.4" />
            <path d="M16.5 22.5 22 25.5l5.5-3M22 19.5v6" stroke="#c7d2fe" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16.5 22.5 22 19.5l5.5 3v6L22 31.5l-5.5-3v-6Z" stroke="#818cf8" strokeOpacity="0.7" strokeWidth="1.1" strokeLinejoin="round" />
            <defs>
              <linearGradient id="zd-s3-grad" x1="9" y1="12" x2="35" y2="37" gradientUnits="userSpaceOnUse">
                <stop stopColor="#252836" />
                <stop offset="1" stopColor="#13141a" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );
    case "vm":
      return (
        <div className="zd-visual-vm" aria-hidden="true">
          <div className="zd-vm-blade">
            <span className="zd-vm-led" />
            <span className="zd-vm-vent" />
            <span className="font-mono text-[8px] text-[#a7dfc6]">VM</span>
          </div>
          <div className="zd-vm-blade">
            <span className="size-1.5 rounded-full bg-indigo-300/80" />
            <span className="zd-vm-vent" />
            <span className="font-mono text-[8px] text-indigo-200">ACT</span>
          </div>
        </div>
      );
  }
}

function PipelineStageNode({
  stage,
  index,
}: {
  stage: (typeof deployStages)[number];
  index: number;
}) {
  return (
    <div
      className="zd-pipeline-node zd-pipeline-item flex flex-col items-center px-2.5 py-3 text-center"
      data-kind={stage.kind}
      data-terminal={stage.terminal ? "true" : undefined}
      style={stepStyle(index)}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span
          className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
            stage.terminal ? "text-[#a7dfc6]" : "text-indigo-300"
          }`}
        >
          {stage.step}
        </span>
        <span className="zd-pipeline-dot shrink-0" aria-hidden="true" />
      </div>

      <div className="my-2.5 flex h-12 items-center justify-center">
        <DeployGraphic kind={stage.kind} />
      </div>

      <p className="text-[13px] font-semibold tracking-[-0.01em] text-neutral-100">
        {stage.title}
      </p>
      <p className="mt-0.5 text-[11px] text-neutral-400">{stage.detail}</p>
      <span
        className={`mt-2 rounded-full border px-2 py-0.5 font-mono text-[9.5px] ${
          stage.terminal
            ? "border-[#a7dfc6]/30 bg-[#a7dfc6]/10 text-[#a7dfc6]"
            : "border-white/8 bg-black/35 text-neutral-400"
        }`}
      >
        {stage.tag}
      </span>
    </div>
  );
}

function HorizontalConnector() {
  return (
    <div className="hidden items-center justify-center sm:flex" aria-hidden="true">
      <svg viewBox="0 0 28 16" className="h-4 w-7" fill="none">
        <path
          d="M2 8h21m0 0-4.5-4.5M23 8l-4.5 4.5"
          stroke="rgba(199, 210, 254, 0.35)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function DeployPipelineMockup() {
  return (
    <DiagramFrame
      label="Deploy Pipeline"
      className="zd-pipeline"
      ariaLabel="Animated deployment pipeline triggered by ziome deploy --agent support, flowing into Source Archive, Backend API, Postgres Queue, Render Sandbox, Tigris Object Storage, and Fly Machine with Rivet Actor."
      badge={
        <span className="zd-indigo-pill inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-[0.06em] uppercase">
          6 stages
        </span>
      }
    >
      {/* Trigger terminal feeding Stage 01 */}
      <div className="flex flex-col items-start">
        <div className="zd-trigger-terminal inline-flex max-w-full items-center gap-2 rounded-xl px-3 py-2 font-mono text-[11.5px] text-neutral-100">
          <span className="flex gap-1 pr-1" aria-hidden="true">
            <span className="size-1.5 rounded-full bg-neutral-400/70" />
            <span className="size-1.5 rounded-full bg-neutral-500/60" />
            <span className="size-1.5 rounded-full bg-neutral-600/60" />
          </span>
          <span className="text-indigo-300 select-none">$</span>
          <span className="truncate">ziome deploy --agent support</span>
        </div>
        <svg viewBox="0 0 180 28" className="h-7 w-44" fill="none" aria-hidden="true">
          <path className="zd-pipeline-bridge-line" d="M88 2 V26" />
          <path className="zd-pipeline-trigger-pulse" d="M88 2 V26" pathLength={100} />
          <path
            d="M84 21.5 88 26l4-4.5"
            stroke="rgba(199, 210, 254, 0.45)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-1.5">
        <PipelineStageNode stage={deployStages[0]} index={0} />
        <HorizontalConnector />
        <PipelineStageNode stage={deployStages[1]} index={1} />
        <HorizontalConnector />
        <PipelineStageNode stage={deployStages[2]} index={2} />
      </div>

      {/* Desktop handoff bridge between Row 1 (Postgres Queue) and Row 2 (Render Sandbox) */}
      <div className="my-1.5 hidden sm:block" aria-hidden="true">
        <svg viewBox="0 0 600 28" className="h-7 w-full" fill="none">
          <path
            className="zd-pipeline-bridge-line"
            d="M506 2 V10 C506 14 502 14 496 14 H104 C98 14 94 14 94 18 V26"
          />
          <path
            className="zd-pipeline-bridge-pulse"
            d="M506 2 V10 C506 14 502 14 496 14 H104 C98 14 94 14 94 18 V26"
            pathLength={100}
          />
        </svg>
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-stretch gap-2.5 sm:mt-0 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-1.5">
        <PipelineStageNode stage={deployStages[3]} index={3} />
        <HorizontalConnector />
        <PipelineStageNode stage={deployStages[4]} index={4} />
        <HorizontalConnector />
        <PipelineStageNode stage={deployStages[5]} index={5} />
      </div>

      <div className="zd-recessed mt-3.5 px-3 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-neutral-400">
          <span>PIPELINE TRACE · 6 STAGES</span>
          <span className="text-[#a7dfc6]">support@ord · rivet actor synced</span>
        </div>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/8">
          <div className="zd-pipeline-progress-fill" />
        </div>
      </div>
    </DiagramFrame>
  );
}

export function SignalWakeMockup() {
  return (
    <DiagramFrame
      label="Signal Wake"
      className="zd-sigwake"
      ariaLabel="Signals from an Agent Inbox, Webhook, and Peer Agent converge into a queue and wake the sleeping agent."
    >
      <div className="mx-auto flex max-w-sm flex-col items-center py-2">
        {/* 1. Three signal sources: Inbox, Webhook, Peer */}
        <div className="grid w-full grid-cols-3 gap-2">
          <div className="flex flex-col items-center gap-1.5">
            <div className="zd-tile-mini relative size-12 text-indigo-200" aria-hidden="true">
              <span className="zd-sigwake-ring zd-sigwake-ring-1" />
              <svg viewBox="0 0 28 28" className="relative z-10 size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="6" width="22" height="16" rx="3.5" />
                <path d="m4.5 8 9.5 7.25L23.5 8" />
              </svg>
            </div>
            <p className="text-[12px] font-medium text-neutral-200">Inbox</p>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <div className="zd-tile-mini relative size-12 text-indigo-200" aria-hidden="true">
              <span className="zd-sigwake-ring zd-sigwake-ring-2" />
              {/* Classic 3-node Webhook icon */}
              <svg viewBox="0 0 24 24" className="relative z-10 size-5" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
                <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
                <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
              </svg>
            </div>
            <p className="text-[12px] font-medium text-neutral-200">Webhook</p>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <div className="zd-tile-mini relative size-12 text-indigo-200" aria-hidden="true">
              <span className="zd-sigwake-ring zd-sigwake-ring-3" />
              <AgentGlyph className="relative z-10 size-5" />
            </div>
            <p className="text-[12px] font-medium text-neutral-200">Peer</p>
          </div>
        </div>

        {/* Converging hairline wires + tapered signal pulses into Queue */}
        <svg viewBox="0 0 360 54" className="h-[3.375rem] w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="zd-sw-grad" x1="0" y1="0" x2="0" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.2" />
              <stop offset="65%" stopColor="#c7d2fe" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#e0e7ff" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path className="zd-sw-fan-wire" d="M60 2 C60 28 180 22 180 52" />
          <path className="zd-sw-fan-wire" d="M180 2 V52" />
          <path className="zd-sw-fan-wire" d="M300 2 C300 28 180 22 180 52" />

          <path className="zd-sw-fan-beam zd-sw-fan-1" d="M60 2 C60 28 180 22 180 52" stroke="url(#zd-sw-grad)" pathLength={100} />
          <path className="zd-sw-fan-beam zd-sw-fan-2" d="M180 2 V52" stroke="url(#zd-sw-grad)" pathLength={100} />
          <path className="zd-sw-fan-beam zd-sw-fan-3" d="M300 2 C300 28 180 22 180 52" stroke="url(#zd-sw-grad)" pathLength={100} />
        </svg>

        {/* 2. Queue */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="zd-sigwake-queue flex size-12 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#15161c] p-2.5" aria-hidden="true">
            <span className="zd-sigwake-slot zd-sigwake-slot-1" />
            <span className="zd-sigwake-slot zd-sigwake-slot-2" />
            <span className="zd-sigwake-slot zd-sigwake-slot-3" />
          </div>
          <p className="text-[12px] font-medium text-neutral-200">Queue</p>
        </div>

        {/* Vertical beam: Queue -> Agent */}
        <div className="zd-sigwake-conduit" aria-hidden="true">
          <span className="zd-sigwake-beam zd-sigwake-beam-2" />
        </div>

        {/* 3. Sleeping -> Awake Agent */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="zd-sigwake-agent zd-tile-mini relative size-12 text-neutral-300" aria-hidden="true">
            <span className="zd-sigwake-awake-glow" />
            <AgentGlyph className="zd-sigwake-bot relative z-10 size-5" />
            <span className="zd-sigwake-zzz font-mono text-[9px] text-neutral-400">z</span>
          </div>
          <p className="text-[12px] font-medium text-neutral-200">Agent</p>
        </div>
      </div>
    </DiagramFrame>
  );
}

export function ObjectiveDecisionMockup() {
  return (
    <DiagramFrame
      label="Objective Check"
      className="zd-pipeline"
      ledTone="emerald"
      ariaLabel="The agent checks its objectives, takes action, and returns to sleep."
    >
      <div className="grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-1.5">
        <div className="zd-pipeline-node flex flex-col items-center justify-center px-3 py-4 text-center" style={stepStyle(0)}>
          <div className="flex h-10 items-center justify-center text-indigo-200" aria-hidden="true">
            <svg viewBox="0 0 36 36" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="18" cy="18" r="12" fill="#1b1d27" />
              <circle cx="18" cy="18" r="7" strokeOpacity="0.65" />
              <circle cx="18" cy="18" r="2.5" fill="#c7d2fe" stroke="none" />
            </svg>
          </div>
          <p className="mt-2.5 text-[13px] font-semibold text-neutral-100">Check Objectives</p>
        </div>

        <HorizontalConnector />

        <div className="zd-pipeline-node flex flex-col items-center justify-center px-3 py-4 text-center" style={stepStyle(2)}>
          <div className="flex h-10 items-center justify-center text-[#a7dfc6]" aria-hidden="true">
            <div className="zd-tile-mini size-9">
              <CheckGlyph className="size-4" />
            </div>
          </div>
          <p className="mt-2.5 text-[13px] font-semibold text-neutral-100">Take Action</p>
        </div>

        <HorizontalConnector />

        <div className="zd-pipeline-node flex flex-col items-center justify-center px-3 py-4 text-center" style={stepStyle(4)}>
          <div className="flex h-10 items-center justify-center text-neutral-300" aria-hidden="true">
            <svg viewBox="0 0 36 36" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M25.5 21.5A9.5 9.5 0 0 1 14.5 10.5a9.5 9.5 0 1 0 11 11Z" fill="#1a1b22" />
            </svg>
          </div>
          <p className="mt-2.5 text-[13px] font-semibold text-neutral-100">Back to Sleep</p>
        </div>
      </div>
    </DiagramFrame>
  );
}

/* ==========================================================================
   2. WakeOnDemandMockup (01 Proactive Agents)
   ========================================================================== */

export function WakeOnDemandMockup() {
  return (
    <DiagramFrame
      label="Wake-on-Demand Console"
      className="zd-wake"
      ariaLabel="Animated wake-on-demand timeline showing a sleeping Fly Machine waking up when an incoming signal arrives for support@agentmail.to with signalId sig_9f4a, connecting to its Rivet Actor, evaluating objectives to triage urgent billing tickets, and draining back to idle."
      badge={
        <span className="zd-indigo-pill inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-[0.06em] uppercase">
          fly-machine · auto-wake
        </span>
      }
    >
      <div className="zd-wake-rail space-y-3">
        <div className="zd-wake-rail-track" aria-hidden="true">
          <span className="zd-wake-rail-pulse" />
        </div>

        {/* Stage 1: Incoming signal while machine is asleep */}
        <div className="zd-wake-row grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3" data-phase="1" style={stepStyle(0)}>
          <div className="pt-2.5">
            <span className="zd-wake-node-dot font-mono text-[10px] font-semibold">01</span>
          </div>
          <div className="zd-card zd-wake-card p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.1em] text-indigo-300 uppercase">
                Incoming Signal
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-neutral-400">
                SLEEPING (0m idle)
              </span>
            </div>
            <div className="zd-recessed mt-2.5 px-3 py-2 font-mono text-[11px]">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-neutral-200">
                <span>support@agentmail.to</span>
                <span className="text-indigo-300">signalId: sig_9f4a</span>
              </div>
              <p className="mt-1 font-sans text-xs text-neutral-400">
                Subject: Urgent duplicate billing charge on account #4821
              </p>
            </div>
          </div>
        </div>

        {/* Stage 2: Cloud Signal Inbox queues & boots machine */}
        <div className="zd-wake-row grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3" data-phase="2" style={stepStyle(1)}>
          <div className="pt-2.5">
            <span className="zd-wake-node-dot font-mono text-[10px] font-semibold">02</span>
          </div>
          <div className="zd-card zd-wake-card p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.1em] text-indigo-300 uppercase">
                Cloud Signal Inbox
              </span>
              <span className="zd-indigo-pill rounded-full px-2 py-0.5 font-mono text-[10px] font-medium">
                BOOTING → RIVET CONNECTED
              </span>
            </div>
            <p className="mt-2 text-xs text-neutral-300">
              Queues <span className="font-mono text-neutral-100">sig_9f4a</span>, starts Fly Machine on demand, and attaches stateful Rivet Actor.
            </p>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/50 ring-1 ring-white/8">
              <div className="zd-wake-boot-fill" />
            </div>
          </div>
        </div>

        {/* Stage 3: Actor evaluates objectives, executes turn, drains */}
        <div className="zd-wake-row grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3" data-phase="3" style={stepStyle(2)}>
          <div className="pt-2.5">
            <span className="zd-wake-node-dot font-mono text-[10px] font-semibold">03</span>
          </div>
          <div className="zd-card zd-wake-card p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.1em] text-[#a7dfc6] uppercase">
                Actor Turn &amp; Drain
              </span>
              <span className="zd-emerald-pill rounded-full px-2 py-0.5 font-mono text-[10px] font-medium">
                IDLE DRAIN
              </span>
            </div>
            <div className="zd-recessed mt-2.5 space-y-1.5 px-3 py-2 font-mono text-[11px]">
              <p className="flex items-start gap-2 text-neutral-200">
                <span className="text-indigo-300" aria-hidden="true">◆</span>
                <span>Objective matched: Triage urgent billing tickets</span>
              </p>
              <p className="flex items-start gap-2 text-[#a7dfc6]">
                <CheckGlyph className="mt-0.5 size-3.5 shrink-0" />
                <span>Turn completed · refunded duplicate invoice &amp; replied</span>
              </p>
              <p className="flex items-start gap-2 text-neutral-400">
                <span aria-hidden="true">◌</span>
                <span>Inbox empty · checkpointed state &amp; returned to SLEEPING</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}

export function AiSdkToolAuthMockup() {
  const permissions = [
    { name: "Read", key: "org:project:read", highlight: false },
    { name: "Archive", key: "org:project:archive", highlight: true },
  ] as const;

  return (
    <figure
      className="zd-showcase-stage my-6"
      role="img"
      aria-label="Custom permissions UI showing the Projects feature with Read (org:project:read) and Archive (org:project:archive) permissions."
    >
      <div className="zd-figma-window mx-auto w-full max-w-[33rem] p-4 sm:p-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-4">
          <span className="text-[15px] font-medium tracking-[-0.02em] text-neutral-100">
            Custom permissions
          </span>
          <span className="zd-figma-pill-btn text-xs font-medium text-indigo-300">
            + New feature
          </span>
        </div>

        {/* Recessed feature group well */}
        <div className="zd-figma-well p-3.5">
          <div className="flex items-center gap-2 pb-3">
            <svg viewBox="0 0 16 16" className="size-3.5 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
            </svg>
            <span className="text-[13.5px] font-medium text-neutral-100">Projects</span>
            <span className="font-mono text-[11px] text-neutral-500">project</span>
          </div>

          <div className="zd-figma-list overflow-hidden rounded-xl">
            <div className="divide-y divide-white/[0.06]">
              {permissions.map((perm) => (
                <div
                  key={perm.key}
                  className={`flex items-center justify-between gap-3 px-3.5 py-3 ${
                    perm.highlight ? "zd-figma-row-lifted" : ""
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={perm.highlight ? "zd-figma-check zd-figma-check-active" : "zd-figma-check"}
                      aria-hidden="true"
                    >
                      <CheckGlyph className="size-2.5" />
                    </span>
                    <span className={`text-[13px] font-medium ${perm.highlight ? "text-white" : "text-neutral-300"}`}>
                      {perm.name}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[11.5px] ${
                      perm.highlight ? "text-indigo-200" : "text-neutral-500"
                    }`}
                  >
                    {perm.key}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/[0.06] bg-white/[0.015] py-2.5 text-center text-[11.5px] font-medium text-indigo-300/90">
              + Create permission
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function AiSdkM2mMockup() {
  return (
    <DiagramFrame
      label="Agent-to-Agent M2M"
      className="zd-m2m"
      ledTone="emerald"
      ariaLabel="Research Agent sends a scoped Clerk M2M token to Summarizer Agent, which verifies it and returns a response."
    >
      <div className="mx-auto grid max-w-lg grid-cols-[5.5rem_minmax(0,1fr)_5.5rem] items-center gap-3 py-3 sm:gap-5">
        {/* Left: Research Agent */}
        <div className="flex flex-col items-center gap-2">
          <div className="zd-tile-mini relative size-13 text-indigo-200" aria-hidden="true">
            <AgentGlyph className="relative z-10 block size-6 shrink-0" />
          </div>
          <span className="text-center text-xs font-medium text-neutral-200">Research</span>
        </div>

        {/* Center: Clean parallel animated pulse tracks aligned to tile centers */}
        <div className="flex flex-col gap-3 pb-6" aria-hidden="true">
          <div className="flex flex-col gap-1">
            <span className="text-center font-mono text-[10px] text-indigo-300">M2M token</span>
            <div className="zd-m2m-track">
              <span className="zd-m2m-rail" />
              <span className="zd-m2m-pulse zd-m2m-pulse-out" />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <div className="zd-m2m-track">
              <span className="zd-m2m-rail" />
              <span className="zd-m2m-pulse zd-m2m-pulse-in" />
            </div>
            <span className="text-center font-mono text-[10px] text-[#a7dfc6]">verified</span>
          </div>
        </div>

        {/* Right: Summarizer Agent */}
        <div className="flex flex-col items-center gap-2">
          <div className="zd-tile-mini relative size-13 text-[#a7dfc6]" aria-hidden="true">
            <span className="zd-m2m-verify-glow" />
            <AgentGlyph className="relative z-10 block size-6 shrink-0" />
          </div>
          <span className="text-center text-xs font-medium text-neutral-200">Summarizer</span>
        </div>
      </div>
    </DiagramFrame>
  );
}

/* ==========================================================================
   3. Http402FlowMockup (02 Agent Commerce)
   ========================================================================== */

export function Http402FlowMockup() {
  return (
    <DiagramFrame
      label="HTTP 402 Flow"
      className="zd-pipeline"
      ariaLabel="Animated 4-step HTTP 402 payment flow: 402 Paywall, Budget Lock, mppx Signer, and 200 OK Settled."
    >
      <div className="grid grid-cols-1 items-stretch gap-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] sm:gap-1.5">
        <div className="zd-pipeline-node flex flex-col items-center justify-center px-2.5 py-3.5 text-center" style={stepStyle(0)}>
          <div className="flex h-10 items-center justify-center text-indigo-200" aria-hidden="true">
            <svg viewBox="0 0 36 36" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="6" y="15" width="24" height="15" rx="4" fill="#1c1e28" />
              <path d="M12 15v-3.5a6 6 0 1 1 12 0V15" />
              <circle cx="18" cy="22.5" r="2" fill="#c7d2fe" stroke="none" />
            </svg>
          </div>
          <p className="mt-2 text-[13px] font-semibold text-neutral-100">402 Paywall</p>
          <span className="mt-1.5 font-mono text-[10px] text-neutral-400">$0.08</span>
        </div>

        <HorizontalConnector />

        <div className="zd-pipeline-node flex flex-col items-center justify-center px-2.5 py-3.5 text-center" style={stepStyle(1)}>
          <div className="flex h-10 items-center justify-center">
            <DeployGraphic kind="db" />
          </div>
          <p className="mt-2 text-[13px] font-semibold text-neutral-100">Reserve</p>
          <span className="mt-1.5 font-mono text-[10px] text-neutral-400">budget lock</span>
        </div>

        <HorizontalConnector />

        <div className="zd-pipeline-node flex flex-col items-center justify-center px-2.5 py-3.5 text-center" style={stepStyle(3)}>
          <div className="flex h-10 items-center justify-center text-indigo-200" aria-hidden="true">
            <svg viewBox="0 0 36 36" className="size-9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="13" cy="18" r="6" fill="#1c1e28" />
              <circle cx="13" cy="18" r="2" fill="#c7d2fe" stroke="none" />
              <path d="M19 18h11m-3.5 0v3.5m-3.5-3.5v2.5" />
            </svg>
          </div>
          <p className="mt-2 text-[13px] font-semibold text-neutral-100">Sign</p>
          <span className="mt-1.5 font-mono text-[10px] text-neutral-400">mppx</span>
        </div>

        <HorizontalConnector />

        <div className="zd-pipeline-node flex flex-col items-center justify-center px-2.5 py-3.5 text-center" data-terminal="true" style={stepStyle(5)}>
          <div className="flex h-10 items-center justify-center text-[#a7dfc6]" aria-hidden="true">
            <div className="zd-tile-mini size-9">
              <CheckGlyph className="size-4" />
            </div>
          </div>
          <p className="mt-2 text-[13px] font-semibold text-neutral-100">200 OK</p>
          <span className="mt-1.5 font-mono text-[10px] text-[#a7dfc6]">settled</span>
        </div>
      </div>
    </DiagramFrame>
  );
}

/* ==========================================================================
   4. IdentityRecordMockup (03 Verifiable Identity)
   ========================================================================== */

const identityFields = [
  { key: "Owner", value: "0x7a3e...9f1c", mono: true },
  { key: "Inbox", value: "field-01@agentmail.to", mono: true },
  { key: "Endpoint", value: "https://agents.ziome.com/field-01/mcp", mono: true },
  { key: "Wallet", value: "TEE Server Wallet · EIP-7702 (Gas Sponsored)", mono: false },
  { key: "Discovery", value: "agent0-sdk Subgraph", mono: true },
] as const;

export function IdentityRecordMockup() {
  return (
    <DiagramFrame
      label="ERC-8004 · Agent Identity"
      ledTone="emerald"
      ariaLabel="Hardware-satin ERC-8004 Agent Identity card for token 42431:1042 on Tempo Moderato, verified on Subgraph, linking Owner 0x7a3e...9f1c, Inbox field-01@agentmail.to, Endpoint https://agents.ziome.com/field-01/mcp, TEE Server Wallet with EIP-7702 gas sponsorship, and agent0-sdk Subgraph discovery."
      badge={
        <span className="zd-emerald-pill inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] uppercase">
          <span className="zd-led zd-led-emerald" aria-hidden="true" />
          Subgraph Verified
        </span>
      }
    >
      <div className="zd-id-card p-4 sm:p-5">
        <div className="zd-id-shimmer" aria-hidden="true" />

        {/* Token ID & Chain Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3.5">
            <div className="zd-tile-mini size-12 shrink-0 text-indigo-300">
              <AgentGlyph className="size-6" />
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.12em] text-neutral-400 uppercase">
                Onchain Token ID
              </p>
              <p className="mt-0.5 font-mono text-xl font-semibold tracking-[-0.02em] text-neutral-100 sm:text-2xl">
                42431:1042
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-1 sm:items-end">
            <span className="zd-indigo-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium">
              Tempo Moderato
            </span>
            <span className="font-mono text-[10px] text-neutral-400">
              Registry · ERC-8004
            </span>
          </div>
        </div>

        {/* Metadata rows */}
        <div className="mt-3.5 space-y-2">
          {identityFields.map((field, index) => (
            <div
              key={field.key}
              className="zd-id-row flex items-start justify-between gap-3 px-3 py-2 sm:items-center"
              style={stepStyle(index)}
            >
              <div className="grid min-w-0 flex-1 grid-cols-1 gap-0.5 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:items-center sm:gap-3">
                <span className="font-mono text-[10px] tracking-[0.1em] text-neutral-400 uppercase">
                  {field.key}
                </span>
                <span
                  className={`min-w-0 text-xs text-neutral-100 sm:text-[13px] ${
                    field.mono ? "font-mono break-all sm:break-normal" : "font-sans font-medium"
                  }`}
                >
                  {field.value}
                </span>
              </div>
              <span
                className="zd-id-check mt-0.5 inline-flex shrink-0 items-center sm:mt-0"
                style={stepStyle(index)}
                aria-hidden="true"
              >
                <CheckGlyph className="size-3.5" />
              </span>
            </div>
          ))}
        </div>

        {/* Bottom verification strip */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3 font-mono text-[10px] text-neutral-400">
          <span>IDENTITY → WALLET → ENDPOINT BOUND</span>
          <span className="text-[#a7dfc6]">ATTESTATION VALID</span>
        </div>
      </div>
    </DiagramFrame>
  );
}

/* ==========================================================================
   5. EmergentScenarioMockup (04 Emergent Systems)
   ========================================================================== */

const emergentSteps = [
  {
    num: "1",
    title: "Query ERC-8004 Subgraph",
    detail: "Discover capable peers by skill tag",
    final: false,
  },
  {
    num: "2",
    title: "Verify vision-agent",
    detail: "Check #2091 identity & MCP endpoint",
    final: false,
  },
  {
    num: "3",
    title: "Pay HTTP 402 ($0.12)",
    detail: "Sign scoped USDC credential via mppx",
    final: false,
  },
  {
    num: "4",
    title: "Receive analysis & settle",
    detail: "Ingest reef imagery report & close loop",
    final: true,
  },
] as const;

export function EmergentScenarioMockup() {
  return (
    <DiagramFrame
      label="Peer-to-Peer Agent Scenario"
      className="zd-emergent"
      ariaLabel="Animated peer-to-peer scenario between field-agent (monitoring coral recovery and needing satellite image analysis) and vision-agent (ERC-8004 #2091 with a 402 Endpoint): field-agent queries the ERC-8004 Subgraph, verifies vision-agent, pays $0.12 over HTTP 402, and receives the analysis and settles."
      badge={
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-neutral-300">
          NO PRE-WIRED INTEGRATION
        </span>
      }
    >
      {/* Sovereign Agent Pair + Glowing Bidirectional Signal Bridge */}
      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[minmax(0,1fr)_5.5rem_minmax(0,1fr)] sm:gap-2">
        {/* Left Node: field-agent */}
        <div className="zd-card zd-emergent-agent-left p-3.5">
          <div className="flex items-center gap-2.5">
            <div className="zd-tile-mini size-9 shrink-0 text-indigo-300">
              <AgentGlyph className="size-4.5" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold text-neutral-100">field-agent</p>
              <p className="font-mono text-[10px] text-neutral-400">Sovereign requester</p>
            </div>
          </div>
          <div className="zd-recessed mt-2.5 space-y-1 px-2.5 py-2 text-xs">
            <p className="text-neutral-300">
              <span className="font-mono text-[10px] text-neutral-400 uppercase">Goal: </span>
              Monitor coral recovery
            </p>
            <p className="text-indigo-200">
              <span className="font-mono text-[10px] text-indigo-300 uppercase">Gap: </span>
              Needs satellite image analysis
            </p>
          </div>
        </div>

        {/* Center Animated SVG Signal Path (horizontal on sm+, compact on mobile) */}
        <div className="flex items-center justify-center" aria-hidden="true">
          <svg
            viewBox="0 0 96 64"
            className="hidden h-16 w-full sm:block"
            fill="none"
          >
            {/* Outbound discovery + 402 payment arc */}
            <path className="zd-emergent-track" d="M6 22 Q48 4 90 22" />
            <path
              className="zd-emergent-pulse-out"
              d="M6 22 Q48 4 90 22"
              pathLength={100}
            />
            {/* Return analysis + settlement arc */}
            <path className="zd-emergent-track zd-emergent-track-return" d="M90 42 Q48 60 6 42" />
            <path
              className="zd-emergent-pulse-in"
              d="M90 42 Q48 60 6 42"
              pathLength={100}
            />
            <circle cx="6" cy="22" r="2.2" fill="#c7d2fe" />
            <circle cx="90" cy="22" r="2.2" fill="#c7d2fe" />
            <circle cx="90" cy="42" r="2.2" fill="#a7dfc6" />
            <circle cx="6" cy="42" r="2.2" fill="#a7dfc6" />
          </svg>

          {/* Compact mobile vertical connector */}
          <svg viewBox="0 0 120 26" className="h-6 w-28 sm:hidden" fill="none">
            <path className="zd-emergent-track" d="M40 2 V24" />
            <path className="zd-emergent-pulse-out" d="M40 2 V24" pathLength={100} />
            <path className="zd-emergent-track zd-emergent-track-return" d="M80 24 V2" />
            <path className="zd-emergent-pulse-in" d="M80 24 V2" pathLength={100} />
          </svg>
        </div>

        {/* Right Node: vision-agent */}
        <div className="zd-card zd-emergent-agent-right p-3.5">
          <div className="flex items-center gap-2.5">
            <div className="zd-tile-mini size-9 shrink-0 text-[#a7dfc6]">
              <AgentGlyph className="size-4.5" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold text-neutral-100">vision-agent</p>
              <p className="font-mono text-[10px] text-[#a7dfc6]">ERC-8004 #2091</p>
            </div>
          </div>
          <div className="zd-recessed mt-2.5 space-y-1 px-2.5 py-2 text-xs">
            <p className="font-mono text-[11px] text-neutral-200">402 Endpoint · $0.12 / call</p>
            <p className="text-neutral-400">Satellite imagery &amp; reef delta scoring</p>
          </div>
        </div>
      </div>

      {/* 4 Synchronized Exchange Steps */}
      <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {emergentSteps.map((step, index) => (
          <div
            key={step.num}
            className="zd-card zd-emergent-step flex items-start gap-2.5 px-3 py-2.5"
            data-final={step.final ? "true" : undefined}
            style={stepStyle(index)}
          >
            <span
              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md font-mono text-[10px] font-semibold ${
                step.final
                  ? "bg-[#a7dfc6]/15 text-[#a7dfc6]"
                  : "bg-indigo-300/15 text-indigo-300"
              }`}
            >
              {step.num}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-neutral-100">
                {step.title}
              </p>
              <p className="mt-0.5 text-[11px] text-neutral-400">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

/* ==========================================================================
   6. ComparisonTable (reusable across any MDX case study)
   ========================================================================== */

export type ComparisonTableProps = {
  caption?: string;
  headers: string[];
  rows: string[][];
};

export function ComparisonTable({ caption, headers, rows }: ComparisonTableProps) {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#111113]/90 shadow-[inset_0_1px_rgba(255,255,255,0.06),0_12px_28px_-18px_rgba(0,0,0,0.85)]">
      {caption ? (
        <div className="border-b border-white/8 bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
          {caption}
        </div>
      ) : null}
      <div className="overflow-x-auto">
        <table
          className="w-full border-collapse text-left text-sm leading-relaxed"
          aria-label={caption}
        >
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.025]">
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-4 py-3 font-mono text-[11px] font-medium tracking-[0.09em] whitespace-nowrap text-indigo-300 uppercase"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/8">
            {rows.map((row, rowIndex) => (
              <tr
                key={`${row[0] ?? "row"}-${rowIndex}`}
                className="transition-colors hover:bg-white/[0.02]"
              >
                {row.map((cell, colIndex) => (
                  <td
                    key={`${rowIndex}-${colIndex}`}
                    className={`px-4 py-3 align-top ${
                      colIndex === 0
                        ? "min-w-[8rem] font-medium text-neutral-100"
                        : "text-neutral-300"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
