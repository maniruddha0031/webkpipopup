/* global React, ReactDOM */
const { useState, useMemo, useEffect } = React;
const D = window.DATA;

/* ===================== ICONS ===================== */
const I = {
  home: (s=18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 11L12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9"/></svg>,
  store: (s=18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 9l1-4h16l1 4v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V9z"/><path d="M5 11v9h14v-9"/></svg>,
  chart: (s=18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 19V5M4 19h16M8 15v-4M12 15V9M16 15v-7"/></svg>,
  clock: (s=18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>,
  layers: (s=18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5M3 18l9 5 9-5"/></svg>,
  bag: (s=18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  cog: (s=18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1A2 2 0 1 1 4.3 17l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1A2 2 0 1 1 7 4.3l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>,
  trend: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>,
  bars: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 20V10M12 20V4M18 20v-7"/></svg>,
  table: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/></svg>,
  bulb: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M9 18h6M10 22h4"/><path d="M12 2a6 6 0 0 0-4 10.5c.7.6 1 1.5 1 2.5v1h6v-1c0-1 .3-1.9 1-2.5A6 6 0 0 0 12 2z"/></svg>,
  line: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 17l5-6 4 3 4-7 5 5"/></svg>,
  search: (s=16) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/></svg>,
  download: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 4v12m0 0l-4-4m4 4l4-4"/><path d="M4 20h16"/></svg>,
  cal: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>,
  x: (s=16) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 6l12 12M18 6L6 18"/></svg>,
  sort: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 4v16m0 0l-3-3m3 3l3-3M17 20V4m0 0l-3 3m3-3l3 3"/></svg>,
  caret: (s=12) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>,
  sparkle: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 3v4M5 17v4M3 5h4M17 19h4"/></svg>,
  cloud: (s=16) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A4 4 0 0 1 17 18H7z"/></svg>
};

/* ===================== Sparkline ===================== */
function Sparkline({ data, color = "#2D3BE0" }) {
  const w = 200, h = 28, pad = 2;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((d, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = h - pad - ((d - min) / range) * (h - pad * 2);
    return [x, y];
  });
  const path = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(" ");
  const areaPath = `${path} L${pts[pts.length - 1][0]},${h} L${pts[0][0]},${h} Z`;
  return (
    <svg className="spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <path d={areaPath} fill={color} opacity="0.1" />
      <path d={path} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="2.2" fill={color} />
    </svg>
  );
}

/* ===================== Rail ===================== */
function Rail({ view, setView }) {
  return (
    <aside className="rail">
      <div className="brand">B</div>
      <nav>
        <button className={view === "overview" ? "active" : ""} onClick={() => setView("overview")} title="Overview">{I.home(18)}</button>
        <button className={view === "stores" ? "active" : ""} onClick={() => setView("stores")} title="Stores">{I.store(18)}</button>
        <button title="Schedule">{I.clock(18)}</button>
        <button title="Inventory">{I.layers(18)}</button>
        <button title="Sales">{I.bag(18)}</button>
        <button title="Reports">{I.chart(18)}</button>
      </nav>
      <div className="spacer" />
      <button className="ibtn" style={{ color: "rgba(246,243,236,0.55)" }} title="Settings">{I.cog(18)}</button>
      <div style={{ height: 10 }} />
      <div className="me">JA</div>
    </aside>
  );
}

/* ===================== Topbar ===================== */
function Topbar({ view }) {
  return (
    <div className="topbar">
      <div className="crumb">
        <div className="eyebrow">{view === "overview" ? "Organization · Overview" : "Organization · Stores"}</div>
        <div className="title">
          {view === "overview" ? "Bayside Group LLC" : "Store Performance"}
        </div>
      </div>
      <div className="tb-spacer" />
      <div className="chip">{I.cloud(16)} 64° · Los Angeles</div>
      <div className="chip"><span className="dot" /> Live · syncing</div>
      <div className="org-switch">
        <div className="oi">B</div>
        Bayside Group LLC
        {I.caret(12)}
      </div>
    </div>
  );
}

/* ===================== KPI Tile ===================== */
function KpiTile({ k, onOpen }) {
  const colorMap = { indigo: "#2D3BE0", sage: "#3E7A59", amber: "#C9862A", rose: "#C0443A" };
  const color = colorMap[k.accent] || "#2D3BE0";
  const deltaClass = (v) => v.startsWith("-") ? "delta-neg" : "delta-pos";
  return (
    <div className="kpi" onClick={onOpen}>
      <div className="lbl">
        <span>{k.label}</span>
        <span className="trend">{I.trend(12)}</span>
      </div>
      <div className="val">{k.value}</div>
      <div className="wtd">WTD <b>{k.wtd}</b></div>
      <Sparkline data={k.sparkline} color={color} />
      <div className="cmp">
        <div className="cmp-row-k">
          <span className="lb">Today</span>
          <span className="vs">vs LW</span>
          <span className={`dv ${deltaClass(k.today.lw)}`}>{k.today.lw}</span>
          <span className="vs">vs LY</span>
          <span className={`dv ${deltaClass(k.today.ly)}`}>{k.today.ly}</span>
        </div>
        <div className="cmp-row-k">
          <span className="lb">WTD</span>
          <span className="vs">vs LW</span>
          <span className={`dv ${deltaClass(k.wtd_d.lw)}`}>{k.wtd_d.lw}</span>
          <span className="vs">vs LY</span>
          <span className={`dv ${deltaClass(k.wtd_d.ly)}`}>{k.wtd_d.ly}</span>
        </div>
      </div>
      <div className="footer">
        <span>{k.footerA.k} <b>{k.footerA.v}</b></span>
        <span>{k.footerB.k} <b>{k.footerB.v}</b></span>
      </div>
    </div>
  );
}

/* ===================== AI Insight Tile ===================== */
function AiTile() {
  return (
    <div className="kpi ai">
      <div className="lbl">
        <span>AI Insight</span>
        <span className="trend">{I.sparkle(12)}</span>
      </div>
      <div className="insights">
        <div className="ins"><span className="pill">Labor</span> up 0.8% above target — concentrated in 2 regions.</div>
        <div className="ins"><span className="pill">SPLH</span> drop detected at 12 stores (avg −6.2%).</div>
        <div className="ins"><span className="pill">Upsell</span> sales up 12.4% · projected $8.2K upside this week.</div>
      </div>
      <button className="more">View all 14 insights →</button>
    </div>
  );
}

/* ===================== Store performance panel ===================== */
function StorePerformance() {
  return (
    <div className="panel">
      <div className="hdr">
        <div>
          <div className="sub">Score · Rank</div>
          <h3>Store performance</h3>
        </div>
        <a href="#">View all 62 →</a>
      </div>
      <div className="perf">
        <div className="col">
          <div className="colhdr"><span>Top 5</span><span>Score</span></div>
          {D.topStores.map(s => (
            <div className="rank-item top" key={s.rank}>
              <div className="rank">{s.rank}</div>
              <div>
                <div className="name">{s.name}</div>
                <div className="city">{s.city}</div>
              </div>
              <div className="score">{s.score}</div>
            </div>
          ))}
        </div>
        <div className="col">
          <div className="colhdr"><span>Bottom 5</span><span>Score</span></div>
          {D.bottomStores.map(s => (
            <div className="rank-item bot" key={s.rank}>
              <div className="rank">{s.rank}</div>
              <div>
                <div className="name">{s.name}</div>
                <div className="city">{s.city}</div>
              </div>
              <div className="score">{s.score}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===================== Net sales by store ===================== */
function NetSales() {
  const stores = D.netSalesByStore.slice(0, 5);
  const max = Math.max(...stores.map(s => s.val));
  return (
    <div className="panel">
      <div className="hdr">
        <div>
          <div className="sub">WTD · top 5 by location</div>
          <h3>Net sales by store</h3>
        </div>
        <a href="#">Open report →</a>
      </div>
      <div className="bars">
        {stores.map((s, i) => (
          <div className="bar-row" key={i}>
            <div className="name">{s.name}</div>
            <div className="bar"><div className="fill" style={{ width: `${(s.val / max) * 100}%` }} /></div>
            <div className="val">${s.val.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===================== Payroll grid (replaces Labor% vs SPLH chart) ===================== */
function PayrollGrid() {
  const rows = D.modules.payroll;
  return (
    <div className="panel">
      <div className="hdr">
        <div>
          <div className="sub">WTD · payroll summary</div>
          <h3>Payroll Module</h3>
        </div>
        <a href="#">View detail →</a>
      </div>
      <div style={{ overflowX: "auto", flex: 1, minHeight: 0 }}>
        <table className="panel-tbl" style={{ height: "100%" }}>
          <thead>
            <tr>
              <th>KPI</th>
              <th>CUR</th>
              <th>WTD</th>
              <th>LW (SD)</th>
              <th>LW (WTD)</th>
              <th>LW (TOT)</th>
            </tr>
          </thead>
          <tbody style={{ verticalAlign: "middle" }}>
            {rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ===================== Module tables ===================== */
function ModuleTable({ title, rows }) {
  return (
    <div className="mod">
      <div className="mod-hdr">
        <h3>{title}</h3>
        <button className="ibtn">{I.chart(14)}</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>KPI</th>
            <th>CUR</th>
            <th>WTD</th>
            <th>LW (SD)</th>
            <th>LW (WTD)</th>
            <th>LW (TOT)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

Object.assign(window, { I, Sparkline, Rail, Topbar, KpiTile, AiTile, StorePerformance, NetSales, PayrollGrid, ModuleTable });
