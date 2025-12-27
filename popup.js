// Popup JavaScript
document.addEventListener('DOMContentLoaded', loadTrackedEmails);

function loadTrackedEmails() {
  chrome.storage.local.get(['trackedEmails'], (result) => {
    const tracked = result.trackedEmails || [];
    
    // Update stats
    const totalRead = tracked.filter(e => e.read).length;
    const totalUnread = tracked.filter(e => !e.read).length;
    
    document.getElementById('total-tracked').textContent = tracked.length;
    document.getElementById('total-read').textContent = totalRead;
    document.getElementById('total-unread').textContent = totalUnread;
    
    // Display emails
    const listContainer = document.getElementById('emails-list');
    
    if (tracked.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <p>No tracked emails yet</p>
          <p style="margin-top: 8px; font-size: 10px;">Send an email with tracking enabled to see it here</p>
        </div>
      `;
      return;
    }
    
    // Sort by sent date (newest first)
    tracked.sort((a, b) => new Date(b.sentAt) - new Date(a.sentAt));
    
    listContainer.innerHTML = tracked.map(email => {
      const sentDate = new Date(email.sentAt);
      const readDate = email.readAt ? new Date(email.readAt) : null;
      
      return `
        <div class="email-item">
          <div class="email-header">
            <div class="recipient">${email.recipient}</div>
            <div class="status ${email.read ? 'read' : 'unread'}">
              ${email.read ? '✓ Read' : '⏳ Unread'}
            </div>
          </div>
          <div class="subject">${email.subject}</div>
          <div class="timestamp">
            Sent: ${formatDate(sentDate)}
            ${email.read ? `<br>Read: ${formatDate(readDate)}` : ''}
          </div>
        </div>
      `;
    }).join('');
  });
}

function formatDate(date) {
  const now = new Date();
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Clear all data button
document.getElementById('clear-all').addEventListener('click', () => {
  if (confirm('Are you sure you want to clear all tracking data? This cannot be undone.')) {
    chrome.storage.local.set({ trackedEmails: [] }, () => {
      loadTrackedEmails();
    });
  }
});

// Auto-refresh every 10 seconds
setInterval(loadTrackedEmails, 10000);
