import { Activity, Shield, Zap } from 'lucide-react';

export default function About() {
  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', paddingBottom: '48px' }}>
      <h1 className="page-title" style={{ marginBottom: '12px' }}>About Axnna</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '32px', lineHeight: 1.6 }}>
        We built Axnna because monitoring charts manually is emotional, exhausting, and prone to error.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <Activity color="var(--text-muted)" size={16} strokeWidth={1.5} />
            <h2 style={{ fontSize: '18px', fontWeight: 500 }}>The problem</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.65 }}>
            Most retail traders lose money because they lack consistency. They chase price action, ignore macroeconomic context, and fail to filter out low-probability environments. Traditional signal groups offer no transparency into their methodology, operating as black boxes that promote gambling over structured execution.
          </p>
        </section>

        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <Shield color="var(--text-muted)" size={16} strokeWidth={1.5} />
            <h2 style={{ fontSize: '18px', fontWeight: 500 }}>Our philosophy</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.65, marginBottom: '12px' }}>
            Axnna is built on a simple premise: <strong style={{ color: 'var(--text-color)', fontWeight: 500 }}>Silence is a valid signal.</strong>
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.65 }}>
            We do not believe in generating constant alerts to justify a subscription. Our mathematical state engine requires alignment between Higher Timeframe bias, structural sweeps, displacement, and macroeconomic event safety. If a candidate setup scores a 35%, it is silently discarded. Only structures achieving our minimum 40% internal confidence threshold ever reach your Telegram inbox.
          </p>
        </section>

        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <Zap color="var(--text-muted)" size={16} strokeWidth={1.5} />
            <h2 style={{ fontSize: '18px', fontWeight: 500 }}>Telegram first</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.65 }}>
            We bypassed clunky web dashboards for alert delivery. By integrating natively with Telegram, Axnna ensures that when the market aligns, the data arrives instantly in a structured, readable format right on your mobile device.
          </p>
        </section>
      </div>
    </div>
  );
}
