import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F4F7FA] px-5 py-16">
          <div className="max-w-md rounded-sm border border-slate-200 bg-white p-8 text-center">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#0E6E78]">
              IWCMPQC 2027
            </p>
            <h1 className="mt-3 font-display text-2xl font-semibold text-[#081833]">
              Unable to load this view
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5B75]">
              Please refresh the page to try again. If the issue persists, contact icmpqc2027@gmail.com.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-sm bg-[#0F2B66] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#1B3B7B]"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
