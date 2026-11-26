import { SegmentedControl } from 'glisse';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Bell, ChevronLeft, MessageSquare, Target } from 'lucide-react';

export function HeroMarketIntelligence() {
  return (
    <div className="glass-card" style={{ width: '100%', maxWidth: '380px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', marginBottom: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={16} strokeWidth={1.5} color="var(--text-secondary)" />
          <h3 style={{ fontSize: '14px', fontWeight: 500 }}>Market monitor</h3>
        </div>
        <span className="admin-badge admin-badge--ok">24/5 feed</span>
      </div>
      {[
        { pair: 'EURUSD', tf: '1H -> 5M', session: 'Active' },
        { pair: 'GBPUSD', tf: '1H -> 5M', session: 'Active' },
        { pair: 'USDJPY', tf: '1H -> 5M', session: 'Active' },
        { pair: 'XAUUSD', tf: '1H -> 5M', session: 'Active' },
      ].map((item) => (
        <div key={item.pair} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <span className="mono" style={{ fontSize: '13px', fontWeight: 500 }}>{item.pair}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.tf}</span>
            <span className="axnna-status-dot" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function HeroSignalAnalysis() {
  return (
    <div className="glass-card" style={{ width: '100%', maxWidth: '380px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', marginBottom: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Target size={16} strokeWidth={1.5} color="var(--text-secondary)" />
          <h3 style={{ fontSize: '14px', fontWeight: 500 }}>Deterministic scoring</h3>
        </div>
        <span className="admin-badge">Fail-closed</span>
      </div>
      {[
        { label: 'HTF structural bias', value: 'PASS' },
        { label: 'Liquidity sweep', value: 'CONFIRMED' },
        { label: 'Displacement + FVG', value: 'ALIGNED' },
        { label: 'Macro event risk gate', value: 'CLEAR' },
      ].map((step) => (
        <div key={step.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{step.label}</span>
          <span className="mono" style={{ fontSize: '12px', fontWeight: 500, color: 'var(--success-color)' }}>{step.value}</span>
        </div>
      ))}
    </div>
  );
}

export function HeroTelegramMock() {
  return (
    <div style={{ width: '100%', maxWidth: '340px', backgroundColor: '#0e1118', border: '1px solid var(--border-strong)', borderRadius: '20px', height: '280px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 16px 40px rgba(0, 0, 0, 0.28)' }}>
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
          /status EURUSD
        </div>
        <div
          className="axnna-fade-in"
          style={{ backgroundColor: '#141e2e', border: '1px solid rgba(238, 240, 245, 0.08)', color: '#eef0f5', borderRadius: '12px', borderBottomLeftRadius: '4px', padding: '12px 14px', width: '100%' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
            <span className="mono" style={{ fontWeight: 600 }}>EURUSD</span>
            <span className="mono" style={{ color: '#4cc38a', fontWeight: 500 }}>LONG 78/100</span>
          </div>
          <div className="mono" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', fontSize: '12px' }}>
            <div style={{ color: '#a3a9b8' }}>Entry</div>
            <div style={{ textAlign: 'right' }}>1.17420</div>
            <div style={{ color: '#a3a9b8' }}>Stop</div>
            <div style={{ textAlign: 'right' }}>1.17280</div>
            <div style={{ color: '#a3a9b8' }}>Target</div>
            <div style={{ textAlign: 'right' }}>1.17740</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const STAGE_ITEMS = [
  { value: '0', label: '01 Monitor' },
  { value: '1', label: '02 Evaluate' },
  { value: '2', label: '03 Deliver' },
];

export function DynamicHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userSelected, setUserSelected] = useState(false);

  useEffect(() => {
    if (userSelected) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 3);
    }, 5500);
    return () => clearInterval(timer);
  }, [userSelected]);

  const visuals = [
    <HeroMarketIntelligence key="monitor" />,
    <HeroSignalAnalysis key="evaluate" />,
    <HeroTelegramMock key="deliver" />,
  ];

  return (
    <section style={{ padding: '48px 0 56px' }}>
      <div className="container hero-grid">
        <div style={{ minWidth: 0 }}>
          <h1 className="hero-title" style={{ marginBottom: '20px' }}>
            Market structure alerts, delivered only when rules align
          </h1>

          <p style={{ fontSize: '17px', color: 'var(--text-secondary)', marginBottom: '28px', maxWidth: '500px', lineHeight: 1.55 }}>
            Axnna monitors 1H bias and 5M liquidity setups across EURUSD, GBPUSD, USDJPY, and XAUUSD, vetting macro event risk before sending setups scoring{' '}
            <span className="mono" style={{ color: 'var(--text-color)' }}>40+</span> directly to Telegram.
          </p>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link to="/connect-telegram" className="button-primary">
              <MessageSquare size={16} strokeWidth={1.5} />
              Connect Telegram
            </Link>
            <a href="#how-it-works" className="button-secondary">
              How it works
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <SegmentedControl
            className="axnna-segmented"
            aria-label="Pipeline preview stages"
            items={STAGE_ITEMS}
            value={String(activeIndex)}
            onValueChange={(val) => {
              setUserSelected(true);
              setActiveIndex(Number(val));
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'center', width: '100%', minHeight: '284px', alignItems: 'center' }}>
            <div key={`visual-${activeIndex}`} className="axnna-fade-in" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
              {visuals[activeIndex]}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
