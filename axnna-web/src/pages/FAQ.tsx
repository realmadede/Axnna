import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'What is Axnna?',
    a: 'Axnna is an automated market-analysis engine. It monitors financial markets 24/5, evaluates structural alignment using a deterministic pipeline, and delivers formatted setup signals natively through Telegram.',
  },
  {
    q: 'How does Axnna work?',
    a: 'Axnna constantly processes market candles, tracks liquidity pools, computes structural displacement, and normalizes fundamental macroeconomic data. When all geometric and contextual conditions align according to our internal strategy definitions, a notification is generated.',
  },
  {
    q: 'Where do I receive signals?',
    a: 'All eligible signals are delivered strictly through the official Axnna Telegram bot. We do not use email or SMS.',
  },
  {
    q: 'Does Axnna execute trades automatically?',
    a: 'No. Axnna is purely an analytical notification layer. It does not execute trades, manage margin, or connect to your broker. You are entirely responsible for your own execution and risk management.',
  },
  {
    q: 'What does the signal score mean?',
    a: 'The Axnna Score (e.g., 78%) is an internal confidence metric representing how closely a setup aligns with our ideal structural and fundamental geometry.',
  },
  {
    q: 'Why is 40% the minimum score?',
    a: 'Axnna filters out weak noise while keeping valid setups accessible. Any setup that scores below our 40% threshold is silently discarded so only aligned structures reach Telegram.',
  },
  {
    q: 'Does a 40% score mean a trade has a 40% chance of winning?',
    a: 'NO. The Axnna score is an internal geometric alignment measurement, NOT a probability of profit. Even a 90% score simply means the structure is highly aligned to our model; it can still result in a financial loss.',
  },
  {
    q: 'Which markets does Axnna monitor?',
    a: 'Currently, Axnna focuses on major foreign exchange instruments (EURUSD, GBPUSD, USDJPY) and Gold (XAUUSD).',
  },
  {
    q: 'Can Axnna guarantee profits?',
    a: 'Absolutely not. Trading involves substantial risk of loss. Axnna is a structural analysis tool, not a crystal ball.',
  },
  {
    q: 'What happens during major market events?',
    a: 'Axnna incorporates a Fundamental Engine that actively monitors macroeconomic calendars (e.g., NFP, CPI, Central Bank decisions). If a critical event is imminent, Axnna categorizes it as EXTREME EVENT RISK and may suppress technical signals to prevent exposure to untradable volatility.',
  },
  {
    q: 'How do I connect Telegram?',
    a: 'Click Connect Telegram. You will receive a one-time deep link. Open the official bot or copy the /start command to link your account instantly.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', paddingBottom: '48px' }}>
      <h1 className="page-title" style={{ marginBottom: '8px' }}>
        Frequently asked questions
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '24px' }}>
        Methodology boundaries, scoring thresholds, and Telegram setup.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {FAQS.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={faq.q} className="faq-item">
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.5}
                  color="var(--text-muted)"
                  style={{
                    flexShrink: 0,
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 160ms var(--ease-out)',
                  }}
                />
              </button>
              {isOpen && <div className="faq-body axnna-fade-in">{faq.a}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
