import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="glass mx-auto my-16 max-w-md rounded-2xl border p-8 text-center">
        <h1 className="text-xl">This page did not load</h1>
        <button type="button" onClick={() => window.location.reload()} className="mt-4 rounded-xl bg-[#12658F] px-5 py-2.5 text-white">
          Reload page
        </button>
      </div>
    );
  }
}
