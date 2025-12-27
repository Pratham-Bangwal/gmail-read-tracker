# Gmail Read Tracker Extension

A Chrome extension that tracks when your Gmail emails are opened and read by recipients.

## 🌟 Features

- ✅ Add tracking to any Gmail email with one click
- 📊 See real-time read status in a beautiful popup interface
- 🔔 Get notifications when emails are opened
- 📈 Track read statistics and timestamps
- 🎨 Clean, modern UI integrated seamlessly with Gmail

## 📋 Prerequisites

- Google Chrome browser
- Node.js (for running the tracking server)
- A server or hosting platform (for production deployment)

## 🚀 Installation

### Part 1: Install the Chrome Extension

1. **Download/Clone this project** to your computer

2. **Create extension icons** (or use placeholder images):
   - Create a folder named `icons` in the extension directory
   - Add three PNG icons:
     - `icon16.png` (16x16 pixels)
     - `icon48.png` (48x48 pixels)
     - `icon128.png` (128x128 pixels)
   
   You can use any email/tracking icon or create simple colored squares for testing.

3. **Load the extension in Chrome**:
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right corner)
   - Click "Load unpacked"
   - Select the `gmail-read-tracker` folder
   - The extension should now appear in your extensions list

### Part 2: Set Up the Tracking Server

The extension needs a backend server to receive tracking pixel requests.

#### Option A: Run Locally (for testing)

1. Navigate to the server directory:
   ```bash
   cd gmail-read-tracker/server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. The server will run on `http://localhost:3000`

5. **For local testing**: You'll need to expose your local server to the internet using a service like:
   - [ngrok](https://ngrok.com/): `ngrok http 3000`
   - [localhost.run](https://localhost.run/): `ssh -R 80:localhost:3000 localhost.run`
   
   This gives you a public URL like `https://abc123.ngrok.io`

#### Option B: Deploy to Production

Deploy the server to a hosting platform:

**Heroku:**
```bash
cd server
heroku create your-app-name
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

**Vercel/Railway/Render:**
- Follow their deployment guides for Node.js apps
- Point to the `server` folder

**VPS (DigitalOcean, AWS, etc.):**
- Copy server files to your VPS
- Install Node.js and run with PM2 or similar process manager

6. **Update the tracking URL** in `content.js`:
   - Open `content.js`
   - Find line with: `trackingPixel.src = 'https://your-tracking-server.com/track/${trackingId}.png'`
   - Replace `https://your-tracking-server.com` with your actual server URL

7. **Update the sync URL** in `background.js`:
   - Open `background.js`
   - Find: `https://your-tracking-server.com/api/check-status`
   - Replace with your actual server URL

8. **Reload the extension** in Chrome after making changes

## 📖 How to Use

1. **Open Gmail** in Chrome

2. **Compose a new email** by clicking the "Compose" button

3. **Enable tracking**: You'll see a checkbox labeled "Track Read Status" near the Send button
   - Check the box to enable tracking for this email
   - The checkbox remembers your preference for future emails

4. **Write and send your email** as normal

5. **View tracking status**:
   - Click the extension icon in Chrome toolbar
   - See all tracked emails with their read status
   - Get notifications when emails are opened

## 🔧 How It Works

1. **Tracking Pixel**: When you send an email with tracking enabled, a tiny 1x1 pixel image is inserted at the end of your email

2. **Server Request**: When the recipient opens the email, their email client loads the tracking pixel from your server

3. **Status Update**: The server logs the read event and can notify the extension

4. **Real-time Updates**: The extension periodically checks for updates and shows you which emails have been read

## ⚠️ Important Notes

### Privacy & Ethics
- **Use responsibly**: Only track emails where appropriate and ethical
- **Respect privacy**: Some people may consider email tracking invasive
- **Be transparent**: Consider informing recipients that you use read tracking
- **Legal compliance**: Ensure you comply with GDPR, CAN-SPAM, and other regulations in your jurisdiction

### Limitations
- **Plain text emails**: Tracking only works with HTML emails (most modern email clients)
- **Image blocking**: Some email clients block images by default, which prevents tracking
- **Privacy tools**: Some users have email clients or plugins that block tracking pixels
- **Not 100% accurate**: Tracking shows when images are loaded, not necessarily when the email is read

### Gmail's Limitations
- Gmail may cache or proxy images, which can affect tracking accuracy
- Some corporate email systems strip tracking pixels

## 🛠️ Troubleshooting

**Extension not appearing in Gmail:**
- Refresh the Gmail page
- Check that the extension is enabled in `chrome://extensions/`
- Check browser console for errors (F12)

**Tracking not working:**
- Verify your server is running and accessible
- Check that URLs in `content.js` and `background.js` point to your server
- Ensure the server URL uses HTTPS (required for production)
- Check server logs for incoming requests

**"Track Read Status" checkbox not visible:**
- The checkbox appears after clicking "Compose"
- Try closing and reopening the compose window
- Check if Gmail updated its interface (may need extension updates)

## 📁 Project Structure

```
gmail-read-tracker/
├── manifest.json          # Extension configuration
├── content.js            # Gmail integration script
├── background.js         # Background service worker
├── popup.html           # Extension popup UI
├── popup.js             # Popup functionality
├── styles.css           # Gmail integration styles
├── icons/               # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── server/              # Backend tracking server
    ├── server.js        # Express server
    ├── package.json     # Node.js dependencies
    └── tracking-data.json  # Tracking database (auto-created)
```

## 🔐 Security Considerations

- The server stores minimal data (tracking IDs and timestamps)
- No email content is stored on the server
- Use HTTPS in production to encrypt data in transit
- Consider adding authentication if deploying publicly
- Regularly clean up old tracking data

## 🚀 Future Enhancements

Possible improvements:
- Add email content preview in popup
- Export tracking data to CSV
- Advanced analytics and charts
- Multiple read detection
- Location tracking (via IP geolocation)
- Click tracking for links in emails
- Integration with CRM systems

## 📄 License

This project is provided as-is for educational purposes. Use responsibly and in compliance with all applicable laws.

## 🤝 Contributing

Feel free to fork and improve! Suggestions:
- Better error handling
- Database integration (PostgreSQL, MongoDB)
- User authentication
- Improved UI/UX
- Mobile companion app

## ⚖️ Disclaimer

This tool is for legitimate business and personal use. The creator is not responsible for any misuse. Always respect recipients' privacy and comply with email tracking regulations in your jurisdiction.
