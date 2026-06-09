/* global React, DATA, I, Sparkline */
const { useState: useStateM, useMemo: useMemoM } = React;

/* ===================== KPI Drill-down Modal ===================== */
function KpiModal({ kpi, onClose }) {
  const [mode, setMode] = useStateM("historical"); // historical | stores
  const [view, setView] = useStateM("bars"); // bars | line | table | ai
  const [sort, setSort] = useStateM("rank"); // rank | az
  const [selected, setSelected] = useStateM([1,2,3,4,5]);
  const [cmp, setCmp] = useStateM("cur_lw");

  const stores = window.DATA.modalStores;
  const sorted = useMemoM(() => {
    const arr = [...stores];
    if (sort === "az") arr.sort((a,b)=>a.name.localeCompare(b.name));
    else arr.sort((a,b)=>a.rank-b.rank);
    return arr;
  }, [sort]);

  const visible = stores.filter(s => selected.includes(s.rank));
  const toggle = (r) => setSelected(selected.includes(r) ? selected.filter(x=>x!==r) : [...selected, r]);

  return (
    <div className={`modal-wrap ${kpi ? "open" : ""}`} onClick={(e) => { if (e.target.classList.contains("modal-wrap")) onClose(); }}>
      {kpi && (
        <div className="modal">
          <header>
            <div className="sel">
              <span style={{ width: 16, height: 16, background: "var(--indigo-soft)", borderRadius: 4, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--indigo)" }}>{I.chart(11)}</span>
              <b>{kpi.label}</b>
              {I.caret(12)}
            </div>
            <div className="tabs">
              <button className={mode === "historical" ? "active" : ""} onClick={() => setMode("historical")}>Historical</button>
              <button className={mode === "stores" ? "active" : ""} onClick={() => setMode("stores")}>Store vs Store</button>
            </div>
            <div className="viewtoggle">
              <button className={view === "bars" ? "active" : ""} onClick={() => setView("bars")} title="Bars">{I.bars(14)}</button>
              <button className={view === "line" ? "active" : ""} onClick={() => setView("line")} title="Trend">{I.line(14)}</button>
              <button className={view === "table" ? "active" : ""} onClick={() => setView("table")} title="Table">{I.table(14)}</button>
              <button className={view === "ai" ? "active" : ""} onClick={() => setView("ai")} title="AI Insights">{I.bulb(14)}</button>
            </div>
            <button className="ibtn" style={{ marginLeft: 8 }}>{I.download(14)}</button>
            <button className="ibtn" onClick={onClose}>{I.x(16)}</button>
          </header>
          <div className="body">
            {mode === "historical" ? (
              <div className="side">
                <h4>Comparison</h4>
                {window.DATA.comparisons.map(c => (
                  <div key={c.id} className={`cmp-row ${c.dir} ${cmp === c.id ? "active" : ""}`} onClick={() => setCmp(c.id)}>
                    <div className="t">{c.title}<span className="d">{c.delta}</span></div>
                    <div className="s">{c.sub}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="side">
                <h4>Stores · {selected.length}/{stores.length}</h4>
                <div className="store-search">{I.search(14)}<input placeholder="Search" /></div>
                <div className="sortseg">
                  <button className={sort === "rank" ? "active" : ""} onClick={() => setSort("rank")}>By Rank</button>
                  <button className={sort === "az" ? "active" : ""} onClick={() => setSort("az")}>A–Z</button>
                </div>
                {sorted.map(s => (
                  <div key={s.rank} className={`store-chip ${selected.includes(s.rank) ? "selected" : "muted"}`} onClick={() => toggle(s.rank)}>
                    <span>{s.name}</span>
                    <span className="n">{s.rank}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="chart-area">
              {view === "bars" && <BarsView stores={visible} kpi={kpi} />}
              {view === "line" && <LineView stores={visible} kpi={kpi} />}
              {view === "table" && <TableView stores={visible} kpi={kpi} />}
              {view === "ai" && <AiView stores={visible} kpi={kpi} />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BarsView({ stores, kpi }) {
  const w = 620, h = 340, pad = { t: 20, r: 20, b: 60, l: 50 };
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const max = Math.max(50, ...stores.map(s => s.val));
  const bx = i => pad.l + (i + 0.5) * (iw / Math.max(stores.length, 1));
  const bw = stores.length ? Math.min(54, (iw / stores.length) * 0.55) : 20;
  const y = v => pad.t + ih - (v / max) * ih;

  return (
    <>
      <svg className="chart-svg" viewBox={`0 0 ${w} ${h}`}>
        {[0, 10, 20, 30, 40, 50].map((v, i) => (
          <g key={i}>
            <line x1={pad.l} x2={w - pad.r} y1={y(v)} y2={y(v)} stroke="#EEF0F4" strokeDasharray={i === 0 ? "" : "2 3"} />
            <text x={pad.l - 6} y={y(v) + 3} fontSize="10" fontFamily="Inter, system-ui, sans-serif" textAnchor="end" fill="#8A90A0">{v}%</text>
          </g>
        ))}
        {stores.map((s, i) => (
          <g key={s.rank}>
            <rect x={bx(i) - bw / 2} y={y(s.val)} width={bw} height={ih - (y(s.val) - pad.t)} fill="#2D3BE0" opacity="0.85" rx="2" />
            <text x={bx(i)} y={y(s.val) - 6} fontSize="11" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" fill="#0E1116" fontWeight="600">{s.val}%</text>
            <text x={bx(i)} y={h - 36} fontSize="10.5" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" fill="#2A2F38">{s.name.split(" ")[0]}</text>
            <text x={bx(i)} y={h - 22} fontSize="9.5" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" fill="#8A90A0">{s.name.split(" ")[1] || ""}</text>
          </g>
        ))}
      </svg>
      <div className="x-label">{kpi.label.toUpperCase()} · CURRENT</div>
    </>
  );
}

function LineView({ stores, kpi }) {
  const w = 620, h = 340, pad = { t: 20, r: 20, b: 50, l: 50 };
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const days = 7;
  const series = stores.map((s, idx) => {
    const base = s.val;
    return Array.from({length: days}, (_, i) => Math.max(5, base + Math.sin(i * 0.9 + idx) * 8 + (idx - 2) * 2));
  });
  const max = Math.max(...series.flat(), 50);
  const x = i => pad.l + (i / (days - 1)) * iw;
  const y = v => pad.t + ih - (v / max) * ih;
  const colors = ["#2D3BE0", "#C9862A", "#3E7A59", "#C0443A", "#1E289E", "#8A5BD9", "#5D6F2F", "#C25B93"];

  return (
    <>
      <svg className="chart-svg" viewBox={`0 0 ${w} ${h}`}>
        {[0, 15, 30, 45].map((v, i) => (
          <g key={i}>
            <line x1={pad.l} x2={w - pad.r} y1={y(v)} y2={y(v)} stroke="#EEF0F4" strokeDasharray={i === 0 ? "" : "2 3"} />
            <text x={pad.l - 6} y={y(v) + 3} fontSize="10" fontFamily="Inter, system-ui, sans-serif" textAnchor="end" fill="#8A90A0">{v}%</text>
          </g>
        ))}
        {series.map((s, i) => {
          const path = s.map((v, j) => `${j === 0 ? "M" : "L"}${x(j)},${y(v)}`).join(" ");
          return <path key={i} d={path} fill="none" stroke={colors[i % colors.length]} strokeWidth="1.6" />;
        })}
        {Array.from({length: days}).map((_, i) => (
          <text key={i} x={x(i)} y={h - 22} fontSize="10" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" fill="#5A6070">D{i+1}</text>
        ))}
      </svg>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 4, fontSize: 11, fontFamily: "Inter, system-ui, sans-serif", color: "#5A6070" }}>
        {stores.map((s, i) => (
          <span key={s.rank}><span style={{ display: "inline-block", width: 10, height: 2, background: colors[i%colors.length], marginRight: 6, verticalAlign: "middle" }} />{s.name}</span>
        ))}
      </div>
    </>
  );
}

function TableView({ stores, kpi }) {
  return (
    <div style={{ overflow: "auto" }}>
      <table className="datatable">
        <thead>
          <tr>
            <th>Store</th>
            <th>Rank</th>
            <th>Current</th>
            <th>WTD</th>
            <th>LW</th>
            <th>LY</th>
            <th>Δ vs Target</th>
          </tr>
        </thead>
        <tbody>
          {stores.map(s => (
            <tr key={s.rank}>
              <td>{s.name}</td>
              <td>{s.rank}</td>
              <td>{s.val}%</td>
              <td>{(s.val - 2).toFixed(1)}%</td>
              <td>{(s.val + 3).toFixed(1)}%</td>
              <td>{(s.val - 4).toFixed(1)}%</td>
              <td style={{ color: s.val > 25 ? "#C0443A" : "#3E7A59" }}>{s.val > 25 ? "+" : "−"}{Math.abs(s.val - 25).toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AiView({ stores, kpi }) {
  return (
    <div className="ai-panel">
      <h5>AI Analysis · {kpi.label}</h5>
      <div className="hl">Labor % is trending 4.2pts above target, driven by 3 specific stores.</div>
      <div className="block"><b>Root cause</b> — Lakeside #3340 (44%) and Southbay #1122 (24%) are running consistently above plan. Shift-level data shows evening coverage exceeds forecast demand by ~22%.</div>
      <div className="block"><b>Recommendation</b> — Reduce PM shift coverage by 1 associate at the flagged stores from Tue–Thu. Estimated weekly savings: <b>$3,820</b> with no projected SPLH impact.</div>
      <div className="block"><b>Related signal</b> — SPLH correlation with labor % has weakened from 0.74 to 0.51 this quarter — a possible indicator of overstaffing vs demand shifts.</div>
    </div>
  );
}

window.KpiModal = KpiModal;
