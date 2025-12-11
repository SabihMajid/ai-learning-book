// pages/api/rag-chat.js
// API route to handle RAG chat requests by proxying to the FastAPI backend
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

  // Ensure we're handling POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Get the backend URL from environment variables or default to local
  const backendHost = process.env.RAG_BACKEND_HOST || 'localhost';
  const backendPort = process.env.RAG_BACKEND_PORT || '8000';
  const backendProtocol = process.env.RAG_BACKEND_SSL ? 'https' : 'http';
  const backendUrl = `${backendProtocol}://${backendHost}:${backendPort}`;
  
  try {
    // Forward the request to the FastAPI backend
    const backendReq = (backendProtocol === 'https' ? https : http).request(
      `${backendUrl}/chat`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...req.headers,
          // Remove headers that might cause issues
          connection: 'close',
          host: `${backendHost}:${backendPort}`,
          'content-length': JSON.stringify(req.body).length,
        },
      },
      (backendRes) => {
        // Set response headers
        res.status(backendRes.statusCode);

        backendRes.on('error', (err) => {
          console.error('Backend response error:', err);
          res.status(500).json({ error: 'Backend service error' });
        });

        let data = '';
        backendRes.on('data', (chunk) => {
          data += chunk;
        });
        
        backendRes.on('end', () => {
          try {
            const jsonData = JSON.parse(data);
            res.json(jsonData);
          } catch (e) {
            console.error('Error parsing backend response:', e);
            res.status(500).json({ error: 'Invalid response from backend' });
          }
        });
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
    bodyParser: true, // Enable body parsing for this route
  },
};