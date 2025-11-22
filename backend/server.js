import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Trust proxy - important for reverse proxy setups (Caddy, nginx, etc.)
app.set('trust proxy', true);

// CORS configuration - allow credentials for cookies
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse cookies
app.use(cookieParser());

// Parse JSON bodies
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Backend is running',
    ip: req.ip,
    protocol: req.protocol,
    hostname: req.hostname
  });
});

// Endpoint to set a cookie
app.post('/api/set-cookie', (req, res) => {
  const cookieName = req.body.cookieName || 'test-cookie';
  const cookieValue = req.body.cookieValue || `test-value-${Date.now()}`;
  
  // Set cookie with various options for reverse proxy compatibility
  res.cookie(cookieName, cookieValue, {
    httpOnly: false, // Set to false so JavaScript can read it
    secure: false, // Set to false for localhost, set to true in production with HTTPS
    sameSite: 'lax', // Helps with CSRF protection
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    path: '/'
  });

  res.json({
    success: true,
    message: 'Cookie set successfully',
    cookieName,
    cookieValue,
    headers: {
      'Set-Cookie': res.getHeader('Set-Cookie')
    }
  });
});

// Endpoint to get cookies
app.get('/api/get-cookies', (req, res) => {
  res.json({
    success: true,
    cookies: req.cookies,
    signedCookies: req.signedCookies,
    headers: {
      cookie: req.headers.cookie
    }
  });
});

// Endpoint to clear cookies
app.post('/api/clear-cookie', (req, res) => {
  const cookieName = req.body.cookieName || 'test-cookie';
  
  res.clearCookie(cookieName, {
    path: '/'
  });

  res.json({
    success: true,
    message: `Cookie ${cookieName} cleared`
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Express server running on http://localhost:${PORT}`);
  console.log(`📝 Health check: http://localhost:${PORT}/health`);
  console.log(`🍪 Cookie test endpoint: POST http://localhost:${PORT}/api/set-cookie`);
});
