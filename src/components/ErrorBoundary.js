import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by Error Boundary:', error, errorInfo);
    // In production, you would send this to error tracking service
    if (process.env.REACT_APP_ENABLE_ERROR_TRACKING === 'true') {
      console.log('Would send error to tracking service:', error);
    }
  }

  resetError = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
          color: 'white',
          flexDirection: 'column',
          gap: '2rem'
        }}>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              Oops! Something went wrong
            </h1>
            <p style={{ fontSize: '1rem', color: '#94a3b8', marginBottom: '2rem' }}>
              We encountered an unexpected error. Please try again.
            </p>
            {process.env.REACT_APP_DEBUG_MODE === 'true' && (
              <div style={{
                background: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '0.5rem',
                padding: '1rem',
                marginBottom: '2rem',
                maxWidth: '600px',
                textAlign: 'left',
                fontSize: '0.875rem',
                fontFamily: 'monospace',
                color: '#ef4444'
              }}>
                <p style={{ margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>Error Details:</p>
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {this.state.error?.toString()}
                </pre>
              </div>
            )}
            <button
              onClick={this.resetError}
              style={{
                padding: '0.75rem 2rem',
                background: 'linear-gradient(to right, #3b82f6, #2563eb)',
                border: 'none',
                borderRadius: '0.5rem',
                color: 'white',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.boxShadow = '0 10px 15px -3px rgba(37, 99, 235, 0.3)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
