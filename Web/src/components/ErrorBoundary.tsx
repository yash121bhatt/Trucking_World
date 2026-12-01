import { Component, type ReactNode } from "react";

export default class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="container-page py-20 text-center">
          <h1 className="text-3xl font-bold mb-2">Something went wrong</h1>
          <p className="text-body mb-4">Please refresh the page.</p>
          <button onClick={() => location.reload()} className="bg-brand-500 text-white px-6 py-2 rounded-full">Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}
