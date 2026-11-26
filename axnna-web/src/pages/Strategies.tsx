import { useEffect, useState } from 'react';
import { BarChart2, ShieldAlert, Target, TrendingUp } from 'lucide-react';
import { SetupDiagram } from '../components/SetupDiagram';

interface PerformanceSummary {
  totalTrackedSetups: number;
  openTrades: number;
  pendingTrades: number;
  closedTrades: number;
  expiredOrCancelled: number;
  wins: number;
  losses: number;
  winRate: number | null;
  totalR: number;
  averageR: number | null;
}

interface InstrumentPerformanceRow {
  instrument: string;
  closedTrades: number;
  wins: number;
  losses: number;
  winRate: number | null;
  totalR: number;
  averageR: number | null;
}

interface ScoreBandPerformanceRow {
  band: string;
  closedTrades: number;
  wins: number;
  losses: number;
  winRate: number | null;
  averageR: number | null;
}

interface PerformancePayload {
  mode: string;
  generatedAt: string;
  summary: PerformanceSummary;
  byInstrument: InstrumentPerformanceRow[];
  byScoreBand: ScoreBandPerformanceRow[];
}

function formatMetric(val: number | null, suffix = ''): string {
  if (val === null) return '--';
  const sign = suffix === 'R' && val > 0 ? '+' : '';
  return `${sign}${val}${suffix}`;
}

export default function Strategies() {
  const [perf, setPerf] = useState<PerformancePayload | null>(null);
  const [perfLoading, setPerfLoading] = useState(true);
  const [perfError, setPerfError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/performance')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<PerformancePayload>;
      })
      .then((data) => {
        if (active) setPerf(data);
      })
      .catch(() => {
        if (active) setPerfError(true);
      })
      .finally(() => {
        if (active) setPerfLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div style={{ maxWidth: '940px', margin: '0 auto', paddingBottom: '48px' }}>
      <h1 className="page-title" style={{ marginBottom: '12px' }}>
        Strategy methodology
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '28px', lineHeight: 1.6, maxWidth: '640px' }}>
        Axnna evaluates price action using a deterministic state machine, removing discretion and ambiguity from market structure.
      </p>

      <div style={{ marginBottom: '24px' }}>
        <SetupDiagram />
      </div>

      {/* Read-Only Forward Simulation Track Record */}
      <section className="glass-card" style={{ marginBottom: '24px', padding: '24px' }} aria-label="Forward Simulation Track Record">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div>
            <span className="admin-kpi-label">Forward paper simulation</span>
            <h2 style={{ fontSize: '18px', fontWeight: 500, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={16} strokeWidth={1.5} color="var(--text-secondary)" /> Signal track record
            </h2>
          </div>
          <span className="admin-badge">Simulated • not live execution</span>
        </div>

        {perfLoading && (
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Loading forward simulation metrics...</p>
        )}

        {!perfLoading && perfError && (
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Forward performance metrics are temporarily unavailable. Check System Status for live pipeline health.
          </p>
        )}

        {!perfLoading && perf && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="perf-kpi-grid">
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border-color)' }}>
                <div className="admin-kpi-label">Closed trades</div>
                <div className="mono" style={{ fontSize: '24px', fontWeight: 500, marginTop: '8px', lineHeight: 1 }}>{perf.summary.closedTrades}</div>
                <div className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>
                  {perf.summary.openTrades} open • {perf.summary.pendingTrades} pending
                </div>
              </div>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border-color)' }}>
                <div className="admin-kpi-label">Win rate</div>
                <div className="mono" style={{ fontSize: '24px', fontWeight: 500, marginTop: '8px', lineHeight: 1 }}>
                  {formatMetric(perf.summary.winRate, '%')}
                </div>
                <div className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>
                  {perf.summary.wins}W / {perf.summary.losses}L
                </div>
              </div>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border-color)' }}>
                <div className="admin-kpi-label">Average R</div>
                <div className="mono" style={{ fontSize: '24px', fontWeight: 500, marginTop: '8px', lineHeight: 1 }}>
                  {formatMetric(perf.summary.averageR, 'R')}
                </div>
                <div className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>
                  Net of modeled costs
                </div>
              </div>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border-color)' }}>
                <div className="admin-kpi-label">Cumulative R</div>
                <div className="mono" style={{ fontSize: '24px', fontWeight: 500, marginTop: '8px', lineHeight: 1, color: perf.summary.totalR > 0 ? 'var(--success-color)' : undefined }}>
                  {perf.summary.closedTrades > 0 ? formatMetric(perf.summary.totalR, 'R') : '--'}
                </div>
                <div className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>
                  {perf.summary.totalTrackedSetups} total tracked
                </div>
              </div>
            </div>

            {perf.summary.closedTrades === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.55 }}>
                Forward simulation tracking is active across EURUSD, GBPUSD, USDJPY, and XAUUSD. Aggregate win-rate and R-multiple breakdowns populate here automatically as approved setups close.
              </p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)' }}>
                  <div className="admin-kpi-label" style={{ marginBottom: '10px' }}>By instrument</div>
                  {perf.byInstrument.map((row) => (
                    <div key={row.instrument} className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                      <span>{row.instrument}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {row.closedTrades} ({formatMetric(row.winRate, '%')}) | {formatMetric(row.totalR, 'R')}
                      </span>
                    </div>
                  ))}
                </div>
                <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)' }}>
                  <div className="admin-kpi-label" style={{ marginBottom: '10px' }}>By score band</div>
                  {perf.byScoreBand.map((row) => (
                    <div key={row.band} className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
                      <span>Score {row.band}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {row.closedTrades} ({formatMetric(row.winRate, '%')}) | Avg {formatMetric(row.averageR, 'R')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <div className="strategy-grid" style={{ marginBottom: '24px' }}>
        <div className="glass-card" style={{ padding: '20px' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 500, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart2 size={16} strokeWidth={1.5} color="var(--text-muted)" /> Market structure
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.55 }}>
            Maps swing highs and swing lows across 1H and 5M timeframes. Setups qualify only when price sweeps defined liquidity pools.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 500, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Target size={16} strokeWidth={1.5} color="var(--text-muted)" /> Displacement &amp; FVG
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.55 }}>
            Measures candle range against ATR, verifying body dominance, close location, and a clean Fair Value Gap imbalance.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 500, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldAlert size={16} strokeWidth={1.5} color="var(--text-muted)" /> Macro risk gate
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.55 }}>
            Technical setups are vetoed automatically if high-impact releases like NFP or CPI fall inside the risk window.
          </p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '20px 24px', backgroundColor: 'var(--surface-elevated)' }}>
        <h3 style={{ fontSize: '15px', fontWeight: 500, marginBottom: '6px' }}>Transparency notice</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.55 }}>
          Macro rules are documented openly while exact scoring weights remain internal. Setups below <span className="mono">40</span> are silently discarded. Simulated performance includes modeled spread, slippage, and commission, and does not guarantee future results.
        </p>
      </div>
    </div>
  );
}
