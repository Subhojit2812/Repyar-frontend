"use client";

import { useEffect, useMemo, useState } from "react";

const stages = [
  {
    tab: "Dispatch",
    label: "Dispatch activated",
    location: "NH-48 | Bengaluru corridor",
    eta: "ETA 12 min",
    note: "Driver issue logged. Fleet desk has route and vehicle context.",
    status: "Nearest support partner assigned",
    metric: "2.3 km away"
  },
  {
    tab: "Repair",
    label: "Repair underway",
    location: "Surat industrial route",
    eta: "Repair window 38 min",
    note: "Diagnostics started. Ops sees the incident clock and work status.",
    status: "Fuel line and injector inspection",
    metric: "Live milestone updates"
  },
  {
    tab: "Insights",
    label: "Incident closed",
    location: "Jaipur outbound lane",
    eta: "Closed in 54 min",
    note: "Closure log saved with failure type, timeline, and service notes.",
    status: "Recurring issue flagged for review",
    metric: "History pushed to dashboard"
  }
];

const laneMetrics = [
  { value: "342", label: "incidents tracked this month" },
  { value: "18", label: "active repairs right now" },
  { value: "-31%", label: "downtime trend after intervention" }
];

export function FleetCommandDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [running, setRunning] = useState(true);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    if (!running) {
      return;
    }

    const progressInterval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          setActiveIndex((index) => (index + 1) % stages.length);
          return 12;
        }

        return current + 4;
      });
    }, 220);

    return () => window.clearInterval(progressInterval);
  }, [running]);

  const activeStage = useMemo(() => stages[activeIndex], [activeIndex]);

  return (
    <div className="hero-demo-shell">
      <div className="hero-demo-top">
        <div>
          <p className="demo-kicker">REPYAR | LIVE SIMULATION</p>
          <h2>Fleet Control Center</h2>
        </div>

        <button
          className="demo-button"
          onClick={() => {
            setRunning(true);
            setProgress(12);
          }}
          type="button"
        >
          Restart
        </button>
      </div>

      <div className="demo-tabs" role="tablist" aria-label="Fleet control views">
        {stages.map((stage, index) => (
          <button
            key={stage.tab}
            className={index === activeIndex ? "active" : ""}
            onClick={() => {
              setRunning(false);
              setActiveIndex(index);
              setProgress(58);
            }}
            type="button"
          >
            {stage.tab}
          </button>
        ))}
      </div>

      <div className="hero-demo-card glass-card">
        <div className="demo-card-head">
          <div>
            <span className="live-pill">Live repair in progress</span>
            <h3>{activeStage.label}</h3>
          </div>
          <strong>{activeStage.eta}</strong>
        </div>

        <div className="demo-map">
          <div className="map-node pulse" />
          <div className="map-node node-two" />
          <div className="map-route" />
          <div className="map-panel">
            <span>{activeStage.location}</span>
            <strong>{activeStage.metric}</strong>
          </div>
        </div>

        <div className="demo-progress">
          <div className="demo-progress-track">
            <div className="demo-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <p>{activeStage.note}</p>
        </div>

        <div className="demo-status-row">
          <article>
            <span>Current step</span>
            <strong>{activeStage.status}</strong>
          </article>
          <article>
            <span>Ops view</span>
            <strong>Shared live timeline</strong>
          </article>
        </div>
      </div>

      <div className="demo-metric-grid">
        {laneMetrics.map((item) => (
          <article key={item.label} className="glass-card demo-metric-card">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
