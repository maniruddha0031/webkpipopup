/* global React, ReactDOM, DATA, I, Rail, Topbar, KpiTile, AiTile, StorePerformance, NetSales, PayrollGrid, ModuleTable, KpiModal */
const { useState, useEffect } = React;

function StoreCard({ s }) {
  const pct = Math.max(6, Math.min(100, s.score));
  return (
    <div className="store-card">
      <div className="head">
        <div className="store-name">{s.name}</div>
        <div className="store-meta">
          <span className="ml">Score · WTD</span>
          <span className="score-num">{s.score}</span>
        </div>
        <div className={`score-bar status-${s.status}`}><div className="f" style={{ width: `${pct}%` }} /></div>
        <div className={`score-tag status-${s.status}`}><span className="d" />{s.status}</div>
      </div>
      <div className="store-kpi">
        <div className="kn"><span className="dt" />Actual Sales</div>
        <div>
          <span className="kv">{s.actualSales}</span>
          <div className="rk">rank <span className="rn">#{s.actualRank}</span></div>
        </div>
      </div>
      <div className="store-kpi">
        <div className="kn food"><span className="dt" />Food Cost %</div>
        <div>
          <span className="kv">{s.foodCost}</span>
          <div className="rk">rank <span className="rn">#{s.foodRank}</span></div>
        </div>
      </div>
      <div className="store-kpi">
        <div className="kn cash"><span className="dt" />Cash +/-</div>
        <div>
          <span className="kv">{s.cash}</span>
          <div className="rk">rank <span className="rn">#{s.cashRank}</span></div>
        </div>
      </div>
      <div className="store-kpi">
        <div className="kn labor"><span className="dt" />Labor %</div>
        <div>
          <span className="kv">{s.labor}</span>
          <div className="rk">rank <span className="rn">#{s.laborRank}</span></div>
        </div>
      </div>
      <div className="store-kpi">
        <div className="kn loss"><span className="dt" />Time Loss</div>
        <div>
          <span className="kv">{s.loss}</span>
          <div className="rk">rank <span className="rn">#{s.lossRank}</span></div>
        </div>
      </div>
      <div className="ai-foot">
        <span className="lb">AI</span>
        <span>{s.insight}</span>
      </div>
    </div>
  );
}

function StoresView() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("worst");
  const base = window.DATA.storeCards;
  const filtered = base.filter(s => s.name.toLowerCase().includes(q.toLowerCase()));
  const sorted = [...filtered].sort((a,b) => sort === "worst" ? a.score - b.score : b.score - a.score);
  return (
    <>
      <div className="stores-toolbar">
        <div className="period">
          <button>Day</button>
          <button className="active">WTD</button>
          <button>MTD</button>
          <button>YTD</button>
        </div>
        <div className="seg-input">{I.cal(14)} 08 / 05 / 2025</div>
        <div className="search">
          {I.search(16)}
          <input placeholder="Search store, city or region" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="pill-sel">All KPIs {I.caret(12)}</div>
        <div className="tb-spacer" style={{ flex: 1 }} />
        <div className="pill-sel" onClick={() => setSort(sort === "worst" ? "best" : "worst")}>
          {I.sort(14)} {sort === "worst" ? "Worst to Best" : "Best to Worst"}
        </div>
        <button className="ibtn">{I.download(14)}</button>
      </div>
      <div className="store-grid">
        {sorted.map(s => <StoreCard key={s.name} s={s} />)}
      </div>
      <div className="note">Showing {sorted.length} of {base.length} stores · Last sync 2 min ago</div>
    </>
  );
}

function Overview({ onOpenKpi }) {
  return (
    <>
      <div className="subhead">
        <div className="period">
          <button>Day</button>
          <button className="active">WTD</button>
          <button>MTD</button>
          <button>QTD</button>
          <button>YTD</button>
        </div>
        <div className="seg-input">{I.cal(14)} 08 / 05 / 2025</div>
        <div className="chip">All regions {I.caret(12)}</div>
        <div className="chip">All concepts {I.caret(12)}</div>
        <div style={{ flex: 1 }} />
        <button className="ibtn" title="Export">{I.download(14)}</button>
      </div>
      <div className="kpi-row">
        {window.DATA.kpis.map(k => <KpiTile key={k.id} k={k} onOpen={() => onOpenKpi(k)} />)}
        <AiTile />
      </div>
      <div className="section-grid">
        <StorePerformance />
        <NetSales />
        <PayrollGrid />
      </div>
      <div className="modules">
        <ModuleTable title="Labor Module" rows={window.DATA.modules.labor} />
        <ModuleTable title="Inventory Module" rows={window.DATA.modules.inventory} />
        <ModuleTable title="Cash & Sales" rows={window.DATA.modules.cashSales} />
      </div>
      <div className="note">KPIs roll up from 62 stores · Last sync 2 min ago</div>
    </>
  );
}

/* Tweaks panel */
const TWEAK_DEFAULS = /*EDITMODE-BEGIN*/{
  "accent": "indigo",
  "density": "comfortable"
}/*EDITMODE-END*/;

function Tweaks({ tweaks, setTweaks, visible }) {
  if (!visible) return null;
  return (
    <div className="tweaks">
      <h5>Tweaks</h5>
      <label>Accent
        <select value={tweaks.accent} onChange={e => setTweaks({ ...tweaks, accent: e.target.value })}>
          <option value="indigo">Indigo ink</option>
          <option value="sage">Forest sage</option>
          <option value="rose">Clay rose</option>
          <option value="amber">Dusk amber</option>
        </select>
      </label>
      <label>Density
        <select value={tweaks.density} onChange={e => setTweaks({ ...tweaks, density: e.target.value })}>
          <option value="comfortable">Comfortable</option>
          <option value="compact">Compact</option>
        </select>
      </label>
    </div>
  );
}

function App() {
  const [view, setView] = useState(() => localStorage.getItem("aiod_view") || "overview");
  const [kpi, setKpi] = useState(null);
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULS);
  const [tweaksOn, setTweaksOn] = useState(false);

  useEffect(() => { localStorage.setItem("aiod_view", view); }, [view]);

  useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      if (e.data.type === "__activate_edit_mode") setTweaksOn(true);
      if (e.data.type === "__deactivate_edit_mode") setTweaksOn(false);
    };
    window.addEventListener("message", onMsg);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", onMsg);
  }, []);

  useEffect(() => {
    const accentMap = { indigo: "#2D3BE0", sage: "#3E7A59", rose: "#C0443A", amber: "#C9862A" };
    document.documentElement.style.setProperty("--indigo", accentMap[tweaks.accent]);
    if (tweaks.density === "compact") {
      document.body.style.fontSize = "13px";
    } else {
      document.body.style.fontSize = "";
    }
  }, [tweaks]);

  return (
    <div className="app">
      <Rail view={view} setView={setView} />
      <div className="main" data-screen-label={view === "overview" ? "01 Overview" : "02 Stores"}>
        <Topbar view={view} />
        {view === "overview" ? <Overview onOpenKpi={setKpi} /> : <StoresView />}
      </div>
      <KpiModal kpi={kpi} onClose={() => setKpi(null)} />
      <Tweaks tweaks={tweaks} setTweaks={setTweaks} visible={tweaksOn} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
