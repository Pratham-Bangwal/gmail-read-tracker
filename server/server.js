// Simple Node.js tracking server
// This server receives tracking pixel requests and records email opens

const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const TRACKING_DB = path.join(__dirname, 'tracking-data.json');

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database file
async function initDB() {
  try {
    await fs.access(TRACKING_DB);
  } catch {
    await fs.writeFile(TRACKING_DB, JSON.stringify({ tracked: {} }));
  }
}

// Read tracking data
async function readData() {
  const data = await fs.readFile(TRACKING_DB, 'utf-8');
  return JSON.parse(data);
}

// Write tracking data
async function writeData(data) {
  await fs.writeFile(TRACKING_DB, JSON.stringify(data, null, 2));
}

// Serve 1x1 transparent tracking pixel
app.get('/track/:trackingId.png', async (req, res) => {
  const { trackingId } = req.params;
  
  // Log the read event
  try {
    const data = await readData();
    
    if (!data.tracked[trackingId]) {
      data.tracked[trackingId] = {
        firstRead: new Date().toISOString(),
        readCount: 1,
        reads: [{
          timestamp: new Date().toISOString(),
          ip: req.ip,
          userAgent: req.get('user-agent')
        }]
      };
    } else {
      data.tracked[trackingId].readCount++;
      data.tracked[trackingId].reads.push({
        timestamp: new Date().toISOString(),
        ip: req.ip,
        userAgent: req.get('user-agent')
      });
    }
    
    await writeData(data);
    console.log(`Email tracked: ${trackingId}`);
  } catch (error) {
    console.error('Error tracking email:', error);
  }
  
  // Send 1x1 transparent PNG
  const pixel = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    'base64'
  );
  
  res.set({
    'Content-Type': 'image/png',
    'Content-Length': pixel.length,
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    'Pragma': 'no-cache',
    'Expires': '0'
  });
  
  res.send(pixel);
});

// API endpoint to check tracking status
app.post('/api/check-status', async (req, res) => {
  try {
    const { trackingIds } = req.body;
    const data = await readData();
    
    const readEmails = trackingIds.filter(id => data.tracked[id]);
    
    res.json({ readEmails });
  } catch (error) {
    console.error('Error checking status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// API endpoint to get tracking details
app.get('/api/tracking/:trackingId', async (req, res) => {
  try {
    const { trackingId } = req.params;
    const data = await readData();
    
    const trackingInfo = data.tracked[trackingId];
    
    if (!trackingInfo) {
      return res.status(404).json({ error: 'Tracking ID not found' });
    }
    
    res.json(trackingInfo);
  } catch (error) {
    console.error('Error fetching tracking info:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Tracking server running on port ${PORT}`);
    console.log(`Tracking endpoint: http://localhost:${PORT}/track/{trackingId}.png`);
  });
});
