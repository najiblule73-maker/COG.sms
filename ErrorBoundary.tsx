import React from 'react';
import { AlertTriangle, PhoneCall, RefreshCw } from 'lucide-react';
import { Btn } from './UI';

export class ErrorBoundary extends (React.Component as any) {
  constructor(props: any) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  public static getDerivedStateFromError(error: Error) {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: any) {
    console.error('Uncaught application error:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  public componentDidMount() {
    window.addEventListener('error', (event: any) => {
      this.setState({
        hasError: true,
        error: event.error || new Error(event.message || 'Unknown runtime error'),
      });
    });

    window.addEventListener('unhandledrejection', (event: any) => {
      this.setState({
        hasError: true,
        error: new Error(event.reason?.message || String(event.reason) || 'Unhandled Promise Rejection'),
      });
    });
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 font-sans">
          <div className="w-full max-w-lg bg-slate-900 border border-rose-500/40 rounded-3xl p-8 shadow-2xl text-slate-100 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-amber-500 to-rose-500" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-rose-400 font-bold text-lg">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center border border-rose-500/30">
                  <AlertTriangle size={26} />
                </div>
                <div>
                  <h2>Application Crash / Error Detected</h2>
                  <p className="text-xs text-rose-300 font-normal">A critical runtime or rendering exception occurred</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono text-rose-300 max-h-36 overflow-y-auto">
              <p className="font-bold mb-1">Error Details:</p>
              <p>{this.state.error?.message || 'Unexpected application failure.'}</p>
              {this.state.errorInfo?.componentStack && (
                <pre className="mt-2 text-[10px] text-slate-400 whitespace-pre-wrap">
                  {this.state.errorInfo.componentStack}
                </pre>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
                <PhoneCall size={16} />
                <span>Contact System Administrator</span>
              </div>
              <p className="text-xs text-slate-300">
                If this crash persists, please contact technical support immediately at:
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href="tel:0742918241"
                  className="p-3 rounded-xl bg-slate-900 hover:bg-indigo-950/40 border border-slate-800 hover:border-indigo-500/40 text-center font-mono font-bold text-xs text-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <span>0742918241</span>
                </a>
                <a
                  href="tel:0781581249"
                  className="p-3 rounded-xl bg-slate-900 hover:bg-indigo-950/40 border border-slate-800 hover:border-indigo-500/40 text-center font-mono font-bold text-xs text-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <span>0781581249</span>
                </a>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Btn
                variant="primary"
                onClick={() => window.location.reload()}
                className="w-full !py-3 text-sm font-bold bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center gap-2"
              >
                <RefreshCw size={16} />
                <span>Reload Application</span>
              </Btn>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
