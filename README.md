# Cookie Test App

A React frontend and Express backend application to test cookie setting through a reverse proxy (Caddy).

## Setup

### Backend (Port 3001)

```bash
cd backend
npm install
npm start
```

### Frontend (Port 3000)

```bash
cd frontend
npm install
npm run dev
```

## Features

- **Set Cookie**: Sends a POST request to `/api/set-cookie` which sets a cookie in the response
- **Get Cookies**: Retrieves cookies from the server to see what the server receives
- **Clear Cookie**: Clears a cookie
- **Browser Cookie Display**: Shows all cookies accessible via `document.cookie`

## Reverse Proxy Configuration

The Express server is configured to be reverse proxy friendly:
- `trust proxy` is enabled
- CORS is configured with `credentials: true`
- Cookies are set with appropriate options for reverse proxy compatibility

## Testing

1. Start both servers
2. Open http://localhost:3000 in your browser
3. Click "Set Cookie" button
4. Check browser DevTools → Network tab for Set-Cookie headers
5. Check browser DevTools → Application → Cookies to see stored cookies
6. Check the "Browser Cookies" section in the app to see cookies accessible via JavaScript

## Caddy Reverse Proxy Example

If you're using Caddy, here's a sample configuration:

```
localhost {
    reverse_proxy /api/* localhost:3001
    reverse_proxy / localhost:3000
}
```

Make sure to update the `API_BASE_URL` in `frontend/src/App.jsx` to match your reverse proxy URL.
