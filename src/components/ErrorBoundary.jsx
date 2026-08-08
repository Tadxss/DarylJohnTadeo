import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Uncaught error in app tree:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-ink text-bone px-6">
          <div className="text-center">
            <p className="text-lg font-semibold mb-2">Something went wrong.</p>
            <p className="text-muted text-sm">
              Please refresh the page, or reach out at{' '}
              <a href="mailto:daryltadss.workemail@gmail.com" className="text-signal underline">
                daryltadss.workemail@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
