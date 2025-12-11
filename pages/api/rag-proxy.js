// pages/api/rag-proxy.js
// API route to proxy requests to the FastAPI RAG backend
import http from 'http';
import https from 'https';
import { parse } from 'url';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Get the backend URL from environment variables or default to local
  const backendUrl = process.env.RAG_BACKEND_URL || 'http://localhost:8000';
  
  try {
    // Forward the request to the FastAPI backend
    const backendReq = (backendUrl.startsWith('https') ? https : http).request(
      `${backendUrl}${req.url}`,
      {
        method: req.method,
        headers: {
          'Content-Type': 'application/json',
          ...req.headers,
          // Remove headers that might cause issues
          connection: 'close',
          host: new URL(backendUrl).host,
        },
      },
      (backendRes) => {
        // Set response headers
        Object.keys(backendRes.headers).forEach((key) => {
          if (key !== 'transfer-encoding' && key !== 'content-encoding') {
            res.setHeader(key, backendRes.headers[key]);
          }
        });

        res.status(backendRes.statusCode);

        backendRes.on('error', (err) => {
          console.error('Backend response error:', err);
          res.status(500).json({ error: 'Backend service error' });
        });

        backendRes.pipe(res);
      }
    );

    backendReq.on('error', (err) => {
      console.error('Backend request error:', err);
      res.status(500).json({ error: 'Unable to reach backend service' });
    });

    if (req.body) {
      backendReq.write(JSON.stringify(req.body));
    }

    backendReq.end();
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: 'Proxy error' });
  }
}

export const config = {
  api: {
    bodyParser: false, // Disallow body parsing, since we're proxying
  },
};