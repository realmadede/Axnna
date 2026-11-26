import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Clock, Copy, LogOut, MessageSquare } from 'lucide-react';

const SESSION_STORAGE_KEY = 'axnna_tg_session_token';

interface SessionInitResponse {
  token?: string;
}

interface SessionStatusResponse {
  status?: 'PENDING' | 'CONNECTED' | 'EXPIRED' | 'DISCONNECTED' | 'NOT_FOUND';
  alreadyConnected?: boolean;
}

type ConnectionStatus =
  | 'CHECKING'
  | 'WAITING'
  | 'CONNECTED'
  | 'ALREADY_CONNECTED'
  | 'DISCONNECTED'
  | 'EXPIRED'
  | 'RATE_LIMITED'
  | 'ERROR';

export default function ConnectTelegram() {
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>('CHECKING');
  const [copied, setCopied] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);

  const createNewSession = useCallback(() => {
    setStatus('CHECKING');
    fetch('/api/telegram/session', { method: 'POST' })
      .then(async (res) => {
        if (res.status === 429) {
          setStatus('RATE_LIMITED');
          return;
        }
        const data = (await res.json()) as SessionInitResponse;
        if (!data.token) {
          setStatus('ERROR');
          return;
        }
        setToken(data.token);
        setStatus('WAITING');
      })
      .catch(() => setStatus('ERROR'));
  }, []);

  useEffect(() => {
    const savedToken = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!savedToken) {
      createNewSession();
      return;
    }

    fetch(`/api/telegram/session/${savedToken}`)
      .then((res) => (res.ok ? (res.json() as Promise<SessionStatusResponse>) : { status: 'NOT_FOUND' as const }))
      .then((data) => {
        if (data.status === 'CONNECTED') {
          setToken(savedToken);
          setStatus('ALREADY_CONNECTED');
          return;
        }
        localStorage.removeItem(SESSION_STORAGE_KEY);
        window.dispatchEvent(new Event('axnna-tg-changed'));
        createNewSession();
      })
      .catch(() => createNewSession());
  }, [createNewSession]);

  useEffect(() => {
    if (status !== 'WAITING' || !token) return;

    const interval = setInterval(() => {
      fetch(`/api/telegram/session/${token}`)
        .then((res) => res.json() as Promise<SessionStatusResponse>)
        .then((data) => {
          if (data.status === 'CONNECTED') {
            localStorage.setItem(SESSION_STORAGE_KEY, token);
            window.dispatchEvent(new Event('axnna-tg-changed'));
            setStatus(data.alreadyConnected ? 'ALREADY_CONNECTED' : 'CONNECTED');
            clearInterval(interval);
          } else if (data.status === 'EXPIRED') {
            setStatus('EXPIRED');
            clearInterval(interval);
          }
        })
        .catch(() => {});
    }, 2000);

    return () => clearInterval(interval);
  }, [token, status]);

  const startCommand = token ? `/start ${token}` : '';

  const copyCommand = async () => {
    if (!startCommand || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(startCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-secure context
    }
  };

  const handleDisconnect = async () => {
    const activeToken = token || localStorage.getItem(SESSION_STORAGE_KEY);
    setDisconnecting(true);
    try {
      if (activeToken) {
        await fetch('/api/telegram/disconnect', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: activeToken }),
        });
      }
      localStorage.removeItem(SESSION_STORAGE_KEY);
      window.dispatchEvent(new Event('axnna-tg-changed'));
      setToken(null);
      setStatus('DISCONNECTED');
    } catch {
      setStatus('ERROR');
    } finally {
      setDisconnecting(false);
    }
  };

  return (
    <div className="container section-padding" style={{ maxWidth: '620px' }}>
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '24px' }}>
        <div style={{ textAlign: 'center' }}>
          <span className="admin-kpi-label">Telegram linking</span>
          <h1 className="page-title" style={{ marginTop: '6px' }}>
            Connect Telegram
          </h1>
        </div>

        {status === 'WAITING' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', fontSize: '13px' }}>
            <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border-color)' }}>
              <div className="mono" style={{ color: 'var(--text-color)', fontWeight: 500, fontSize: '12px' }}>01 Open bot</div>
              <div style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Launch @AxnnaSignalsBot</div>
            </div>
            <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border-color)' }}>
              <div className="mono" style={{ color: 'var(--text-color)', fontWeight: 500, fontSize: '12px' }}>02 Tap Start</div>
              <div style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Verify one-time token</div>
            </div>
            <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border-color)' }}>
              <div className="mono" style={{ color: 'var(--text-color)', fontWeight: 500, fontSize: '12px' }}>03 Receive alerts</div>
              <div style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Setups + /status + /recap</div>
            </div>
          </div>
        )}

        {status === 'CHECKING' && (
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: '14px' }}>Checking Telegram connection status...</p>
        )}

        {status === 'WAITING' && token && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.55, fontSize: '14px' }}>
              Click below to open Telegram and press Start, or copy the verification command directly into the bot chat.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
              <a
                href={`https://t.me/AxnnaSignalsBot?start=${token}`}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
              >
                <MessageSquare size={16} strokeWidth={1.5} />
                Open Telegram App
              </a>
              <button type="button" className="button-secondary" onClick={copyCommand}>
                {copied ? <Check size={16} strokeWidth={1.5} color="var(--success-color)" /> : <Copy size={16} strokeWidth={1.5} />}
                <span>{copied ? 'Copied command' : 'Copy /start command'}</span>
              </button>
            </div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={14} strokeWidth={1.5} /> Waiting for Telegram confirmation...
            </span>
          </div>
        )}

        {(status === 'CONNECTED' || status === 'ALREADY_CONNECTED') && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center' }}>
            <CheckCircle2 size={28} strokeWidth={1.5} color="var(--success-color)" />
            <h2 style={{ fontSize: '20px', fontWeight: 500 }}>
              {status === 'ALREADY_CONNECTED' ? 'Already Connected' : 'Telegram Connected'}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
              Signal notifications and Daily Recaps are active on your Telegram account. You can also use{' '}
              <span className="mono">/status</span>, <span className="mono">/recap</span>, or{' '}
              <span className="mono">/disconnect</span> directly inside the bot.
            </p>
            <button
              type="button"
              className="button-secondary"
              disabled={disconnecting}
              onClick={handleDisconnect}
              style={{ marginTop: '4px' }}
            >
              <LogOut size={16} strokeWidth={1.5} />
              <span>{disconnecting ? 'Disconnecting...' : 'Disconnect Telegram'}</span>
            </button>
          </div>
        )}

        {status === 'DISCONNECTED' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center' }}>
            <AlertCircle size={26} strokeWidth={1.5} color="var(--text-muted)" />
            <h2 style={{ fontSize: '20px', fontWeight: 500 }}>Telegram Disconnected</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
              Signal alerts and Daily Recaps have been stopped for your account.
            </p>
            <button type="button" className="button-primary" onClick={createNewSession}>
              Connect Again
            </button>
          </div>
        )}

        {status === 'EXPIRED' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center' }}>
            <AlertCircle size={26} strokeWidth={1.5} color="var(--text-muted)" />
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Connection session expired. Generate a fresh link to continue.</p>
            <button type="button" className="button-secondary" onClick={createNewSession}>
              Try Again
            </button>
          </div>
        )}

        {status === 'RATE_LIMITED' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center' }}>
            <AlertCircle size={26} strokeWidth={1.5} color="var(--warn-color)" />
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Too many connection attempts. Please wait a bit before trying again.</p>
          </div>
        )}

        {status === 'ERROR' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center' }}>
            <AlertCircle size={26} strokeWidth={1.5} color="var(--error-color)" />
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Unable to update your Telegram connection. Please try again.</p>
            <button type="button" className="button-secondary" onClick={createNewSession}>
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
