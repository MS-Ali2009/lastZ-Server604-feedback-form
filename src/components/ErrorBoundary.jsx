import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("[ErrorBoundary] Uncaught error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 p-6">
          <div className="max-w-md w-full text-center bg-gray-800/80 border border-red-500/30 rounded-2xl p-8 shadow-lg">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
              <span className="text-red-400 text-3xl">⚠</span>
            </div>
            <h2 className="text-xl font-bold text-white mb-2">
              System Error
            </h2>
            <p className="text-white/60 text-sm mb-4">
              Something went wrong while rendering the terminal interface.
            </p>
            {this.state.error && (
              <pre className="text-xs text-red-300/80 bg-black/40 rounded p-3 mb-4 overflow-auto max-h-32 text-left">
                {this.state.error.message}
              </pre>
            )}
            <button
              onClick={this.handleReset}
              className="px-6 py-2 bg-red-500/80 hover:bg-red-500 text-white rounded-lg text-sm font-semibold transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
