import { ExternalLink } from 'lucide-react';

const TELEGRAM_DIRECT_URL = 'https://t.me/mad_ede';

export default function Contact() {
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', paddingBottom: '64px' }}>
      <h1 className="page-title" style={{ marginBottom: '12px' }}>
        Contact &amp; Feedback
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '28px', lineHeight: 1.6 }}>
        Have questions about Axnna&apos;s methodology or want to share feedback? Reach out directly on Telegram.
      </p>

      <div
        className="axnna-surface"
        style={{
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '16px',
        }}
      >
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Click below to open Telegram and send your message directly.
        </p>

        <a
          href={TELEGRAM_DIRECT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="button-primary"
        >
          <span>Give Feedback</span>
          <ExternalLink size={16} strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}
