import React from "react";

interface State {
  error: Error | null;
}

/**
 * App-level error boundary — a branded fallback instead of a white
 * screen when something throws during render.
 */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Demo build: surface the failure for reviewers instead of swallowing it.
    console.error("[GRCHub] runtime error:", error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div className="min-h-screen grid place-items-center bg-canvas px-6">
        <div className="w-full max-w-[520px] card p-8 text-center">
          <div className="mx-auto grid place-items-center size-14 rounded-2xl bg-rose-100 text-rose-500 mb-4">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
              <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
            </svg>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-flame-600">
            Control room alert
          </p>
          <h1 className="text-[24px] font-bold mt-1.5">Something broke mid-mission</h1>
          <p className="text-[14.5px] text-ink-soft mt-2">
            An unexpected error interrupted this screen. Your progress is saved — reload to jump
            back in.
          </p>
          <pre className="mt-4 max-h-28 overflow-auto rounded-xl bg-navy-50 px-3.5 py-2.5 text-left text-[12px] font-mono text-ink-soft">
            {error.message}
          </pre>
          <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="rounded-full bg-flame-500 text-white font-bold text-[14.5px] px-6 py-3 shadow-glow transition hover:bg-flame-600"
            >
              Reload GRCHub
            </button>
            <a
              href="#/"
              className="rounded-full border border-line bg-white text-ink font-bold text-[14.5px] px-6 py-3 transition hover:border-navy-200"
            >
              Back to home
            </a>
          </div>
        </div>
      </div>
    );
  }
}
