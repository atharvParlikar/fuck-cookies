import { useState, useEffect } from 'react';
import './App.css';

const API_BASE_URL = 'http://localhost:3001';

function App() {
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [cookies, setCookies] = useState('');
  const [loading, setLoading] = useState(false);

  // Function to get all cookies
  const getAllCookies = () => {
    const allCookies = document.cookie;
    setCookies(allCookies || 'No cookies found');
    return allCookies;
  };

  // Check cookies on mount
  useEffect(() => {
    getAllCookies();
  }, []);

  // Function to set cookie via API
  const handleSetCookie = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const result = await fetch(`${API_BASE_URL}/api/set-cookie`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Important: include credentials for cookies
        body: JSON.stringify({
          cookieName: 'test-cookie',
          cookieValue: `test-value-${Date.now()}`
        })
      });

      const data = await result.json();
      setResponse(data);
      
      // Refresh cookies after setting
      setTimeout(() => {
        getAllCookies();
      }, 100);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Function to get cookies from server
  const handleGetCookies = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const result = await fetch(`${API_BASE_URL}/api/get-cookies`, {
        method: 'GET',
        credentials: 'include', // Important: include credentials for cookies
      });

      const data = await result.json();
      setResponse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Function to clear cookie
  const handleClearCookie = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const result = await fetch(`${API_BASE_URL}/api/clear-cookie`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          cookieName: 'test-cookie'
        })
      });

      const data = await result.json();
      setResponse(data);
      
      // Refresh cookies after clearing
      setTimeout(() => {
        getAllCookies();
      }, 100);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>🍪 Cookie Test App</h1>
        <p className="subtitle">Test cookie setting through reverse proxy</p>

        <div className="button-group">
          <button 
            onClick={handleSetCookie} 
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Loading...' : 'Set Cookie'}
          </button>
          
          <button 
            onClick={handleGetCookies} 
            disabled={loading}
            className="btn btn-secondary"
          >
            {loading ? 'Loading...' : 'Get Cookies from Server'}
          </button>
          
          <button 
            onClick={handleClearCookie} 
            disabled={loading}
            className="btn btn-danger"
          >
            {loading ? 'Loading...' : 'Clear Cookie'}
          </button>
        </div>

        <div className="info-section">
          <h2>Browser Cookies (document.cookie)</h2>
          <div className="cookie-display">
            {cookies || 'No cookies found'}
          </div>
          <button 
            onClick={getAllCookies}
            className="btn btn-small"
          >
            Refresh Cookies
          </button>
        </div>

        {response && (
          <div className="response-section">
            <h2>Server Response</h2>
            <pre className="response-box">
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        )}

        {error && (
          <div className="error-section">
            <h2>Error</h2>
            <div className="error-box">{error}</div>
          </div>
        )}

        <div className="info-box">
          <h3>📋 Testing Instructions</h3>
          <ol>
            <li>Click "Set Cookie" to send a request to the backend</li>
            <li>Check the "Browser Cookies" section to see if the cookie appears</li>
            <li>Check the "Server Response" to see the Set-Cookie header</li>
            <li>Click "Get Cookies from Server" to see what cookies the server receives</li>
            <li>Open browser DevTools → Network tab to inspect Set-Cookie headers</li>
            <li>Open browser DevTools → Application → Cookies to view stored cookies</li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default App;
