import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart2,
  Bell,
  Check,
  ChevronLeft,
  MessageSquare,
  Minus,
  Settings,
  Shield,
  Target,
} from 'lucide-react';
import { SetupDiagram } from '../components/SetupDiagram';
import { DynamicHero } from './HeroComponents';

function InstrumentStrip() {
  const markets = [
    { symbol: 'EURUSD', schedule: '1H -> 5M' },
    { symbol: 'GBPUSD', schedule: '1H -> 5M' },
    { symbol: 'USDJPY', schedule: '1H -> 5M' },
    { symbol: 'XAUUSD', schedule: '1H -> 5M' },
  ];

  return (
    <div className="instrument-strip">
      <div className="container">
        <div className="instrument-grid">
          {markets.map((m) => (
            <div key={m.symbol} className="instrument-cell">
              <span className="mono" style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '0.02em' }}>
                {m.symbol}
              </span>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {m.schedule}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const COMPARISON_ROWS = [
  { label: 'Market Monitoring', manual: 'Constant screen time', groups: 'Human schedule', axnna: 'Multi-provider 24/5 feed' },
  { label: 'Macro Risk Gate', manual: 'Ad-hoc / missed news', groups: 'Rarely structured', axnna: 'Fail-closed macro veto' },
  { label: 'Signal Filtering', manual: 'Emotional entries', groups: 'Opaque calls', axnna: 'Deterministic >= 40% rule' },
  { label: 'Delivery Channel', manual: 'Chart alerts everywhere', groups: 'Noisy chat spam', axnna: 'Telegram-native alerts' },
  { label: 'Audit & Tracking', manual: 'Unlogged discretion', groups: 'Cherry-picked stats', axnna: 'Forward paper tracked' },
];

function BeforeAfterSummary() {
  return (
    <div className="before-after-grid">
      <div className="glass-card" style={{ padding: '20px 24px' }}>
        <div className="admin-kpi-label" style={{ color: 'var(--error-color)', marginBottom: '8px' }}>Before Axnna</div>
        <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '6px' }}>Manual Screen Fatigue</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.55 }}>
          Watching charts all day, missing calendar releases, and forcing low-quality setups.
        </p>
      </div>
      <div className="glass-card" style={{ padding: '20px 24px' }}>
        <div className="admin-kpi-label" style={{ color: 'var(--success-color)', marginBottom: '8px' }}>After Axnna</div>
        <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '6px' }}>Deterministic Silence</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.55 }}>
          Step away from screens. Alerts trigger only when structure and macro safety agree.
        </p>
      </div>
    </div>
  );
}

function WhyAxnnaComparison() {
  return (
    <>
      <div className="glass-card comparison-desktop" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--surface-elevated)' }}>
              <th style={{ padding: '14px 20px', fontWeight: 500, borderBottom: '1px solid var(--border-color)' }}>Feature</th>
              <th style={{ padding: '14px 20px', fontWeight: 500, borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>Manual Trading</th>
              <th style={{ padding: '14px 20px', fontWeight: 500, borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>Signal Groups</th>
              <th className="comparison-axnna-col" style={{ padding: '14px 20px', fontWeight: 500, borderBottom: '1px solid var(--border-color)', color: 'var(--accent-color)' }}>
                Axnna
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map((row, i) => {
              const rowBorder = i < COMPARISON_ROWS.length - 1 ? '1px solid var(--border-color)' : 'none';
              return (
                <tr key={row.label} style={{ borderBottom: rowBorder }}>
                  <td style={{ padding: '14px 20px', fontWeight: 500 }}>{row.label}</td>
                  <td style={{ padding: '14px 20px', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Minus size={14} strokeWidth={1.5} color="var(--text-muted)" />
                      <span>{row.manual}</span>
                    </span>
                  </td>
                  <td style={{ padding: '14px 20px', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Minus size={14} strokeWidth={1.5} color="var(--text-muted)" />
                      <span>{row.groups}</span>
                    </span>
                  </td>
                  <td className="comparison-axnna-col" style={{ padding: '14px 20px', fontWeight: 500 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Check size={14} strokeWidth={1.5} color="var(--success-color)" />
                      <span>{row.axnna}</span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="comparison-mobile">
        {COMPARISON_ROWS.map((row) => (
          <div key={row.label} className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontWeight: 500, fontSize: '15px' }}>{row.label}</div>
            <div
              className="comparison-axnna-col"
              style={{
                borderRadius: '8px',
                padding: '8px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                fontWeight: 500,
              }}
            >
              <Check size={14} strokeWidth={1.5} color="var(--success-color)" style={{ flexShrink: 0 }} />
              <span>Axnna: {row.axnna}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
              <div>
                <span className="mono" style={{ display: 'block', fontSize: '11px', marginBottom: '2px' }}>Manual</span>
                <span>{row.manual}</span>
              </div>
              <div>
                <span className="mono" style={{ display: 'block', fontSize: '11px', marginBottom: '2px' }}>Groups</span>
                <span>{row.groups}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

interface TabEntry {
  title: string;
  desc: string;
  prompt: string;
  mock: ReactNode;
}

function TelegramTabs() {
  const [activeTab, setActiveTab] = useState<'alert' | 'status' | 'recap'>('alert');

  const content: Record<'alert' | 'status' | 'recap', TabEntry> = {
    alert: {
      title: 'Automated setup alerts',
      desc: 'Instant Telegram delivery whenever geometric alignment reaches 40 points or higher.',
      prompt: 'Auto alert • 14:05 UTC',
      mock: (
        <div className="mono" style={{ fontSize: '12px', lineHeight: 1.6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontWeight: 600 }}>EURUSD</span>
            <span style={{ color: '#4cc38a', fontWeight: 500 }}>LONG 78/100</span>
          </div>
          <div>Entry: 1.17420 | Stop: 1.17280</div>
          <div style={{ color: '#a3a9b8' }}>Target: 1.17740 (R:R 2.29)</div>
        </div>
      ),
    },
    status: {
      title: 'On-demand status',
      desc: 'Query live HTF bias and macroeconomic risk directly inside the bot.',
      prompt: '/status EURUSD',
      mock: (
        <div className="mono" style={{ fontSize: '12px', lineHeight: 1.6 }}>
          <div style={{ fontWeight: 600 }}>AXNNA STATUS: EURUSD</div>
          <div style={{ marginTop: '4px' }}>HTF Bias: BULLISH</div>
          <div style={{ color: '#a3a9b8' }}>Macro Risk: LOW</div>
        </div>
      ),
    },
    recap: {
      title: 'Daily recaps',
      desc: 'End-of-day summary at 21:00 UTC (00:00 EAT) covering active and silence sessions.',
      prompt: 'Daily recap • 21:00 UTC',
      mock: (
        <div className="mono" style={{ fontSize: '12px', lineHeight: 1.6 }}>
          <div style={{ fontWeight: 600 }}>AXNNA DAILY RECAP</div>
          <div style={{ marginTop: '4px', color: '#a3a9b8' }}>Alerted setups: 0 | Rejected: 2</div>
          <div style={{ marginTop: '4px' }}>Silence is a valid signal.</div>
        </div>
      ),
    },
  };

  const tabKeys: Array<'alert' | 'status' | 'recap'> = ['alert', 'status', 'recap'];

  return (
    <div className="section-padding container">
      <div style={{ marginBottom: '28px' }}>
        <h2 className="section-title">Telegram native</h2>
        <p className="section-lead">Your signal terminal delivered without clutter.</p>
      </div>

      <div className="telegram-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: 0 }} role="tablist" aria-label="Telegram bot features">
          {tabKeys.map((key) => {
            const selected = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(key)}
                style={{
                  textAlign: 'left',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  border: '1px solid',
                  borderColor: selected ? 'var(--border-strong)' : 'var(--border-color)',
                  backgroundColor: selected ? 'var(--surface-elevated)' : 'var(--card-bg)',
                  color: 'var(--text-color)',
                  boxShadow: selected ? 'inset 0 1px 0 rgba(255, 255, 255, 0.08)' : 'none',
                  transition: 'border-color 150ms var(--ease-out), background-color 150ms var(--ease-out)',
                }}
              >
                <div style={{ fontSize: '15px', fontWeight: 500, marginBottom: '4px' }}>{content[key].title}</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.5 }}>{content[key].desc}</p>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: '100%', maxWidth: '340px', backgroundColor: '#0e1118', border: '1px solid var(--border-strong)', borderRadius: '20px', height: '276px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 16px 40px rgba(0, 0, 0, 0.24)' }}>
            <div style={{ backgroundColor: '#161b26', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid rgba(238, 240, 245, 0.08)' }}>
              <ChevronLeft size={16} strokeWidth={1.5} color="#7a8296" />
              <div style={{ width: 28, height: 28, borderRadius: '50%', backgroundColor: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bell size={14} strokeWidth={1.5} color="#ffffff" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: '#eef0f5', fontSize: '13px', fontWeight: 500, lineHeight: 1.2 }}>Axnna</span>
                <span className="mono" style={{ color: '#7a8296', fontSize: '11px' }}>@AxnnaSignalsBot</span>
              </div>
            </div>

            <div style={{ flex: 1, padding: '12px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px', backgroundColor: '#0b0e14' }}>
              <div className="mono" style={{ alignSelf: 'flex-end', backgroundColor: '#1d3654', color: '#eef0f5', borderRadius: '10px', borderBottomRightRadius: '4px', padding: '6px 10px', fontSize: '12px' }}>
                {content[activeTab].prompt}
              </div>
              <div
                key={activeTab}
                className="axnna-fade-in"
                style={{ backgroundColor: '#141e2e', border: '1px solid rgba(238, 240, 245, 0.08)', color: '#eef0f5', borderRadius: '12px', borderBottomLeftRadius: '4px', padding: '12px 14px', alignSelf: 'flex-start', width: '100%' }}
              >
                {content[activeTab].mock}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="landing-page">
      <DynamicHero />
      <InstrumentStrip />

      <section id="how-it-works" className="section-padding container">
        <div style={{ marginBottom: '28px' }}>
          <h2 className="section-title">How Axnna works</h2>
          <p className="section-lead">
            A deterministic pipeline from completed candles to Telegram notification.
          </p>
        </div>

        <div className="how-grid">
          {[
            { step: '01', title: 'Market monitoring', desc: 'Tracks 1H and 5M candles with automatic provider failover.', icon: <Activity size={16} strokeWidth={1.5} color="var(--text-muted)" /> },
            { step: '02', title: 'Technical geometry', desc: 'Maps bias, liquidity sweeps, ATR displacement, and FVGs.', icon: <Target size={16} strokeWidth={1.5} color="var(--text-muted)" /> },
            { step: '03', title: 'Macro risk gate', desc: 'Checks upcoming calendar events and vetoes extreme risk.', icon: <Shield size={16} strokeWidth={1.5} color="var(--text-muted)" /> },
            { step: '04', title: 'Deterministic score', desc: 'Scores setups on strict geometry; discards below 40%.', icon: <BarChart2 size={16} strokeWidth={1.5} color="var(--text-muted)" /> },
            { step: '05', title: 'Telegram delivery', desc: 'Pushes Entry, Stop, and Target alerts straight to subscribers.', icon: <Bell size={16} strokeWidth={1.5} color="var(--text-muted)" /> },
          ].map((item) => (
            <div key={item.step} className="glass-card how-card" style={{ padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px', flexShrink: 0 }}>
                <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: 500 }}>{item.step}</span>
                {item.icon}
              </div>
              <div style={{ minWidth: 0 }}>
                <h3 style={{ fontSize: '15px', fontWeight: 500, marginBottom: '4px' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="section-padding container" style={{ paddingTop: '16px' }}>
        <div style={{ marginBottom: '28px' }}>
          <h2 className="section-title">Setup geometry &amp; risk veto</h2>
          <p className="section-lead">
            Data flows one way, from verified OHLC bars through deterministic validation.
          </p>
        </div>

        <SetupDiagram />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', marginTop: '16px' }}>
          <div className="glass-card" style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '16px 20px' }}>
            <Settings size={16} strokeWidth={1.5} color="var(--text-muted)" style={{ marginTop: '3px', flexShrink: 0 }} />
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: 500, marginBottom: '4px' }}>Checkpointed state</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Versioned strategy state persisted per pair in Cloudflare D1.</p>
            </div>
          </div>
          <div className="glass-card" style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '16px 20px' }}>
            <MessageSquare size={16} strokeWidth={1.5} color="var(--text-muted)" style={{ marginTop: '3px', flexShrink: 0 }} />
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: 500, marginBottom: '4px' }}>Direct Telegram push</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Idempotent alert delivery with atomic locks and bounded retries.</p>
            </div>
          </div>
        </div>
      </section>

      <TelegramTabs />

      <section className="section-padding container">
        <BeforeAfterSummary />

        <div style={{ marginBottom: '24px' }}>
          <h2 className="section-title">Why Axnna</h2>
          <p className="section-lead">
            Built to separate market structure from screen noise.
          </p>
        </div>

        <WhyAxnnaComparison />
      </section>

      <section className="section-padding container" style={{ paddingBottom: '16px' }}>
        <div className="glass-card" style={{ maxWidth: '760px', margin: '0 auto', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <AlertTriangle size={16} strokeWidth={1.5} color="var(--error-color)" />
            <h2 style={{ fontSize: '18px', fontWeight: 500 }}>Markets can move against you</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px', lineHeight: 1.6 }}>
            Trading involves substantial risk and losses are possible. Axnna does not guarantee profits. Signal scores reflect internal geometric alignment, not probabilities of profit.
          </p>
          <Link to="/legal/risk" className="button-secondary button-compact">Read full Risk Disclosure</Link>
        </div>
      </section>

      <section className="section-padding container" style={{ textAlign: 'center' }}>
        <h2 className="section-title" style={{ marginBottom: '12px' }}>Ready to connect</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '24px' }}>
          Requires Telegram, internet access, and an understanding of financial market risk.
        </p>
        <Link to="/connect-telegram" className="button-primary">
          Get Axnna on Telegram <ArrowRight size={16} strokeWidth={1.5} />
        </Link>
      </section>
    </div>
  );
}
