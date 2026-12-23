import { Component, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("Portfolio render error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5EFE6] text-[#240A10] flex flex-col items-center justify-center px-6 text-center gap-5">
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#6B1829]">
              ALLANMAAZ // PORTFOLIO
            </p>
            <h1 className="font-display text-3xl font-bold uppercase tracking-tight">
              Mohammed Maaz
            </h1>
            <p className="font-serif italic text-lg text-[#6B1829]">
              Systems, AI &amp; Full-Stack Engineer
            </p>
          </div>
          <p className="text-sm text-[#240A10]/75 max-w-sm">
            Something interrupted loading on this browser. You can reload or reach me directly below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-[#6B1829] text-[#F5EFE6] font-display text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg cursor-pointer"
            >
              Reload Page
            </button>
            <a
              href="https://github.com/allanmaaz"
              className="border border-[#6B1829]/30 px-4 py-2.5 rounded-lg font-mono text-xs uppercase"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/allanmaaz/"
              className="border border-[#6B1829]/30 px-4 py-2.5 rounded-lg font-mono text-xs uppercase"
            >
              LinkedIn
            </a>
            <a
              href="mailto:allanmaazimdad@gmail.com"
              className="border border-[#6B1829]/30 px-4 py-2.5 rounded-lg font-mono text-xs uppercase"
            >
              Email
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
