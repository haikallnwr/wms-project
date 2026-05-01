import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Gunjaya — Warehouse Management System",
  description: "Portal akses sistem manajemen gudang Gunjaya",
};

export default function LoginLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>
        <style>{`
          :root {
            --bg-dominant: #F4F7FC;
            --secondary: #2C3E50;
            --accent: #3498DB;
            --accent-light: #5DADE2;
            --accent-dark: #2471A3;
            --text-dark: #1A2A3A;
            --text-light: #6B7B8D;
            --border-light: #E1E8F0;
          }

          *, *::before, *::after {
            box-sizing: border-box;
          }

          html, body {
            height: 100%;
            background: var(--bg-dominant);
          }

          body {
            font-family: var(--font-geist-sans), system-ui, -apple-system, sans-serif;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            color: var(--text-dark);
          }

          /* ── Layout shell ── */
          .layout-shell {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            background: var(--bg-dominant);
          }

          /* ── Top bar ── */
          .layout-topbar {
            width: 100%;
            padding: 0 40px;
            height: 64px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: var(--secondary);
            position: sticky;
            top: 0;
            z-index: 10;
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          }

          /* ── Wordmark ── */
          .wordmark {
            display: flex;
            align-items: baseline;
            gap: 0;
            user-select: none;
            text-decoration: none;
          }

          .wordmark-primary {
            font-family: var(--font-geist-sans), system-ui, sans-serif;
            font-size: 22px;
            font-weight: 600;
            letter-spacing: -0.01em;
            color: white;
            line-height: 1;
          }

          .wordmark-primary span {
            color: var(--accent);
          }

          .wordmark-dot {
            width: 4px;
            height: 4px;
            background: var(--accent);
            border-radius: 50%;
            margin: 0 10px 2px;
            flex-shrink: 0;
          }

          .wordmark-sub {
            font-family: var(--font-geist-mono), monospace;
            font-size: 10px;
            font-weight: 400;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: rgba(255,255,255,0.6);
          }

          .topbar-right {
            display: flex;
            align-items: center;
            gap: 12px;
          }

          .topbar-badge {
            font-family: var(--font-geist-mono), monospace;
            font-size: 9px;
            font-weight: 500;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--accent);
            border: 1px solid rgba(52,152,219,0.3);
            padding: 4px 10px;
            border-radius: 4px;
          }

          /* ── Accent bar ── */
          .layout-accent-bar {
            height: 3px;
            background: var(--accent);
            width: 100%;
          }

          /* ── Main ── */
          .layout-main {
            flex: 1;
            display: flex;
            flex-direction: column;
          }

          /* ── Footer ── */
          .layout-footer {
            padding: 20px 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border-top: 1px solid var(--border-light);
            background: white;
          }

          .footer-text {
            font-family: var(--font-geist-sans), system-ui, sans-serif;
            font-size: 12px;
            color: var(--text-light);
          }

          .footer-diamond {
            width: 4px;
            height: 4px;
            background: var(--text-light);
            transform: rotate(45deg);
            opacity: 0.5;
          }

          .footer-link {
            font-family: var(--font-geist-sans), system-ui, sans-serif;
            font-size: 12px;
            font-weight: 500;
            letter-spacing: 0.02em;
            color: var(--secondary);
            text-decoration: none;
            transition: color 0.2s;
          }

          .footer-link:hover { 
            color: var(--accent); 
          }

          @media (max-width: 480px) {
            .layout-topbar { padding: 0 20px; }
            .topbar-badge { display: none; }
            .wordmark-sub { display: none; }
            .wordmark-dot { display: none; }
            .layout-footer { padding: 16px 20px; }
          }
        `}</style>

        <div className="layout-shell">
          {/* Accent bar */}
          <div className="layout-accent-bar" />

          {/* Top bar */}
          <header className="layout-topbar">
            <a href="/" className="wordmark" aria-label="Gunjaya Home">
              <span className="wordmark-primary">
                <span>G</span>unjaya
              </span>
              <span className="wordmark-dot" />
              <span className="wordmark-sub">Warehouse System</span>
            </a>

            <div className="topbar-right">
              <span className="topbar-badge">Est. 2026</span>
            </div>
          </header>

          {/* Page content */}
          <main className="layout-main">
            {children}
          </main>

          {/* Footer */}
          <footer className="layout-footer">
            <span className="footer-text">© 2026</span>
            <span className="footer-diamond" />
            <a href="/" className="footer-link">Gunjaya</a>
            <span className="footer-diamond" />
            <span className="footer-text">All rights reserved</span>
          </footer>
        </div>
      </body>
    </html>
  );
}