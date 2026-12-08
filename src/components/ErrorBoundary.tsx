import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // Error handled gracefully by rendering fallback UI
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          role="alert"
          className="bento-card flex flex-col items-center justify-center gap-3 rounded-2xl p-8 text-center"
        >
          <AlertTriangle className="h-6 w-6 text-[#22D3EE]" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-200">
            This interactive module could not be loaded.
          </p>
          <p className="text-xs text-slate-400">
            Core portfolio content remains fully accessible.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
