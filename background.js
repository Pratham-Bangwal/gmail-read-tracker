// Background Service Worker
// Handles tracking updates and notifications

console.log('Gmail Read Tracker background service started');

// Listen for tracking pixel loads (from your server)
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'EMAIL_READ') {
    handleEmailRead(message.trackingId);
    sendResponse({ success: true });
  }
  return true;
});

// Mark email as read in storage
async function handleEmailRead(trackingId) {
  chrome.storage.local.get(['trackedEmails'], (result) => {
    const tracked = result.trackedEmails || [];
    const email = tracked.find(e => e.id === trackingId);
    
    if (email && !email.read) {
      email.read = true;
      email.readAt = new Date().toISOString();
      
      chrome.storage.local.set({ trackedEmails: tracked });
      
      // Show notification
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon48.png',
        title: 'Email Read!',
        message: `${email.recipient} just opened your email: "${email.subject}"`,
        priority: 2
      });
      
      console.log('Email marked as read:', trackingId);
    }
  });
}

// Periodic sync with tracking server (optional)
chrome.alarms.create('syncTracking', { periodInMinutes: 5 });

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'syncTracking') {
    syncWithServer();
  }
});

async function syncWithServer() {
  // Get all unread tracked emails
  chrome.storage.local.get(['trackedEmails'], async (result) => {
    const tracked = result.trackedEmails || [];
    const unread = tracked.filter(e => !e.read);
    
    if (unread.length === 0) return;
    
    // Check with your server for read status
    try {
      const response = await fetch('https://your-tracking-server.com/api/check-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trackingIds: unread.map(e => e.id)
        })
      });
      
      const data = await response.json();
      
      // Update local storage with read status
      data.readEmails?.forEach(trackingId => {
        handleEmailRead(trackingId);
      });
    } catch (error) {
      console.error('Failed to sync with server:', error);
    }
  });
}

// Clean up old tracking data (older than 30 days)
chrome.alarms.create('cleanup', { periodInMinutes: 1440 }); // Daily

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'cleanup') {
    cleanupOldData();
  }
});

function cleanupOldData() {
  chrome.storage.local.get(['trackedEmails'], (result) => {
    const tracked = result.trackedEmails || [];
    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
    
    const filtered = tracked.filter(email => {
      const sentDate = new Date(email.sentAt).getTime();
      return sentDate > thirtyDaysAgo;
    });
    
    if (filtered.length !== tracked.length) {
      chrome.storage.local.set({ trackedEmails: filtered });
      console.log(`Cleaned up ${tracked.length - filtered.length} old emails`);
    }
  });
}
