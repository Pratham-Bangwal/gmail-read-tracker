# Deployment Guide

## Deploy Your Tracking Server

Choose one of these hosting options:

---

## 🟢 Option 1: Railway (Recommended - Free & Easy)

1. **Sign up**: Go to https://railway.app/
2. **New Project**: Click "New Project" → "Deploy from GitHub repo"
3. **Connect**: Link your GitHub account (or create a repo with the server folder)
4. **Deploy**: Select the repository
5. **Configure**:
   - Set root directory to `server`
   - Railway auto-detects Node.js
6. **Get URL**: Railway provides a public URL like `https://your-app.railway.app`
7. **Update Extension**: Use this URL in `content.js` and `background.js`

**Cost**: Free tier available (500 hours/month)

---

## 🔵 Option 2: Render

1. **Sign up**: Go to https://render.com/
2. **New Web Service**: Click "New +" → "Web Service"
3. **Connect Repository**: Link GitHub/GitLab
4. **Configure**:
   - Name: gmail-tracker-server
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Root Directory: `server`
5. **Deploy**: Click "Create Web Service"
6. **Get URL**: Render provides URL like `https://gmail-tracker-server.onrender.com`

**Cost**: Free tier available (spins down after inactivity)

---

## 🟣 Option 3: Heroku

1. **Install Heroku CLI**: https://devcenter.heroku.com/articles/heroku-cli

2. **Login**:
```bash
heroku login
```

3. **Deploy**:
```bash
cd gmail-read-tracker/server
heroku create gmail-tracker-server
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

4. **Get URL**: `https://gmail-tracker-server.herokuapp.com`

**Cost**: No longer has free tier ($5-7/month)

---

## 🟡 Option 4: Vercel (Serverless)

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Deploy**:
```bash
cd gmail-read-tracker/server
vercel
```

3. Follow prompts, get URL like `https://gmail-tracker-server.vercel.app`

**Note**: Requires slight code modifications for serverless functions

**Cost**: Free tier available

---

## 🔴 Option 5: Your Own VPS

### Using DigitalOcean, AWS, Linode, etc.

1. **Create a server** (Ubuntu 22.04 recommended)

2. **SSH into server**:
```bash
ssh root@your-server-ip
```

3. **Install Node.js**:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. **Upload files**:
```bash
# On your local machine
scp -r server root@your-server-ip:/root/gmail-tracker
```

5. **Install PM2** (process manager):
```bash
npm install -g pm2
```

6. **Start server**:
```bash
cd /root/gmail-tracker
npm install
pm2 start server.js --name gmail-tracker
pm2 startup
pm2 save
```

7. **Setup Nginx** (for HTTPS):
```bash
sudo apt install nginx certbot python3-certbot-nginx
sudo nano /etc/nginx/sites-available/gmail-tracker
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable:
```bash
sudo ln -s /etc/nginx/sites-available/gmail-tracker /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
sudo certbot --nginx -d your-domain.com
```

**Cost**: $5-10/month for basic VPS

---

## 📝 After Deployment

### Update Extension Files

1. **Open `content.js`**, find line ~105:
```javascript
trackingPixel.src = `https://YOUR-PRODUCTION-URL/track/${trackingId}.png`;
```

2. **Open `background.js`**, find line ~34:
```javascript
const response = await fetch('https://YOUR-PRODUCTION-URL/api/check-status', {
```

3. **Reload extension** in Chrome:
   - Go to `chrome://extensions/`
   - Click reload icon

### Test Your Deployment

1. Visit `https://your-url.com/health` - should return `{"status":"ok"}`
2. Send a test email with tracking enabled
3. Check server logs for tracking pixel requests

---

## 🔒 Security Tips

- Always use HTTPS in production
- Add rate limiting to prevent abuse
- Consider adding API authentication
- Set up CORS properly for your domain
- Monitor server logs regularly
- Set up automated backups for tracking data

---

## 📊 Monitoring

Add logging service:
- **Logtail**: https://logtail.com/
- **Papertrail**: https://www.papertrail.com/
- **LogRocket**: https://logrocket.com/

Add uptime monitoring:
- **UptimeRobot**: https://uptimerobot.com/
- **Pingdom**: https://www.pingdom.com/

---

## Need Help?

- Check server logs for errors
- Ensure firewall allows port 3000 (or your chosen port)
- Verify DNS is pointing to your server
- Test with `curl https://your-url.com/health`
