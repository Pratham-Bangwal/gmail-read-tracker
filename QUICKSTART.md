# Quick Start Guide

## TL;DR - Get Started in 5 Minutes

### 1. Create Icons (Simple Method)
You can use any image tool or even create solid color squares:

**Using PowerShell (Windows):**
```powershell
# This creates simple placeholder icons
mkdir icons
# Download or create your own 16x16, 48x48, and 128x128 PNG images
# Name them icon16.png, icon48.png, icon128.png and place in the icons folder
```

Or use an online icon generator like:
- https://favicon.io/
- https://www.favicon-generator.org/

### 2. Load Extension
1. Open Chrome: `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the `gmail-read-tracker` folder
5. Done! ✅

### 3. Test Locally (Quick Test)

**Terminal 1 - Start Server:**
```bash
cd gmail-read-tracker/server
npm install
npm start
```

**Terminal 2 - Expose with ngrok:**
```bash
ngrok http 3000
```

Copy the ngrok URL (e.g., `https://abc123.ngrok-free.app`)

### 4. Update URLs

**In content.js** (line ~105):
```javascript
trackingPixel.src = `https://YOUR-NGROK-URL/track/${trackingId}.png`;
```

**In background.js** (line ~34):
```javascript
const response = await fetch('https://YOUR-NGROK-URL/api/check-status', {
```

### 5. Reload Extension
- Go to `chrome://extensions/`
- Click the reload icon on your extension

### 6. Test It!
1. Go to Gmail
2. Click "Compose"
3. Check "Track Read Status"
4. Send email to yourself
5. Open the email in another tab/account
6. Click extension icon to see tracking status! 🎉

---

## Production Deployment (Optional)

For permanent hosting, deploy the server to:
- **Heroku**: Free tier available
- **Railway**: Free tier available  
- **Vercel**: Serverless functions
- **Your own VPS**: DigitalOcean, AWS, etc.

Then update the URLs in the extension to use your production domain.

---

## Troubleshooting

**Can't see the checkbox?**
- Refresh Gmail
- Close and reopen compose window

**Tracking not working?**
- Check server is running: visit `http://localhost:3000/health`
- Verify ngrok URL is correct
- Check browser console (F12) for errors

**Need help?**
- Check the main README.md for detailed documentation
- Ensure server URL uses `https://` (not `http://`) in production
