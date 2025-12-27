// Gmail Read Tracker - Content Script
// This script runs on Gmail pages and adds tracking functionality

console.log('Gmail Read Tracker loaded');

// Generate unique tracking ID
function generateTrackingId() {
  return 'track_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Add tracking button to Gmail compose window
function addTrackingButton() {
  // Wait for Gmail's compose window to be ready
  const checkInterval = setInterval(() => {
    const composeWindows = document.querySelectorAll('[role="dialog"]');
    
    composeWindows.forEach(compose => {
      // Check if button already exists
      if (compose.querySelector('.read-tracker-btn')) {
        return;
      }

      // Find the send button area
      const sendButton = compose.querySelector('[role="button"][data-tooltip*="Send"]') || 
                        compose.querySelector('div[data-tooltip*="Send"]');
      
      if (sendButton) {
        // Create tracking toggle button
        const trackBtn = document.createElement('div');
        trackBtn.className = 'read-tracker-btn';
        trackBtn.style.cssText = `
          display: inline-flex;
          align-items: center;
          padding: 8px 12px;
          margin-right: 8px;
          cursor: pointer;
          border-radius: 4px;
          background: #f1f3f4;
          font-size: 13px;
          user-select: none;
        `;
        trackBtn.innerHTML = `
          <input type="checkbox" id="enable-tracking" style="margin-right: 6px;">
          <label for="enable-tracking" style="cursor: pointer; margin: 0;">Track Read Status</label>
        `;
        
        const checkbox = trackBtn.querySelector('#enable-tracking');
        const label = trackBtn.querySelector('label');
        
        // Load saved preference
        chrome.storage.local.get(['trackingEnabled'], (result) => {
          checkbox.checked = result.trackingEnabled !== false; // Default to true
        });
        
        // Save preference when changed
        checkbox.addEventListener('change', (e) => {
          chrome.storage.local.set({ trackingEnabled: e.target.checked });
          trackBtn.style.background = e.target.checked ? '#e8f0fe' : '#f1f3f4';
        });
        
        label.addEventListener('click', (e) => {
          e.preventDefault();
          checkbox.checked = !checkbox.checked;
          checkbox.dispatchEvent(new Event('change'));
        });
        
        // Insert button near send button
        const sendButtonParent = sendButton.parentElement;
        if (sendButtonParent) {
          sendButtonParent.style.display = 'flex';
          sendButtonParent.style.alignItems = 'center';
          sendButtonParent.insertBefore(trackBtn, sendButton);
        }
      }
    });
  }, 1000);

  // Clear interval after 30 seconds to avoid memory leaks
  setTimeout(() => clearInterval(checkInterval), 30000);
}

// Intercept email sending to add tracking pixel
function injectTrackingPixel() {
  // Listen for Gmail's send events
  document.addEventListener('click', async (e) => {
    const target = e.target.closest('[role="button"]');
    if (!target) return;
    
    // Check if this is a send button
    const tooltip = target.getAttribute('data-tooltip') || target.getAttribute('aria-label') || '';
    if (!tooltip.toLowerCase().includes('send')) return;
    
    // Check if tracking is enabled
    const checkbox = document.querySelector('#enable-tracking');
    if (!checkbox || !checkbox.checked) return;
    
    // Find the compose window
    const composeDialog = target.closest('[role="dialog"]');
    if (!composeDialog) return;
    
    // Get email content area
    const contentEditables = composeDialog.querySelectorAll('[contenteditable="true"]');
    let bodyElement = null;
    
    for (let elem of contentEditables) {
      if (elem.getAttribute('aria-label')?.includes('Message Body') || 
          elem.classList.contains('Am') || 
          elem.getAttribute('g_editable') === 'true') {
        bodyElement = elem;
        break;
      }
    }
    
    if (!bodyElement) return;
    
    // Generate tracking ID
    const trackingId = generateTrackingId();
    
    // Get recipient email
    const toField = composeDialog.querySelector('[name="to"]') || 
                    composeDialog.querySelector('[aria-label*="To"]');
    let recipientEmail = 'unknown';
    
    if (toField) {
      const emailMatch = toField.textContent.match(/[\w.-]+@[\w.-]+\.\w+/);
      if (emailMatch) {
        recipientEmail = emailMatch[0];
      }
    }
    
    // Create tracking pixel
    const trackingPixel = document.createElement('img');
    trackingPixel.src = `https://your-tracking-server.com/track/${trackingId}.png`;
    trackingPixel.alt = '';
    trackingPixel.width = 1;
    trackingPixel.height = 1;
    trackingPixel.style.cssText = 'display:block;width:1px;height:1px;border:0;';
    
    // Insert tracking pixel at the end of email body
    bodyElement.appendChild(trackingPixel);
    
    // Store tracking info
    const emailData = {
      id: trackingId,
      recipient: recipientEmail,
      subject: composeDialog.querySelector('[name="subjectbox"]')?.value || 'No subject',
      sentAt: new Date().toISOString(),
      read: false,
      readAt: null
    };
    
    chrome.storage.local.get(['trackedEmails'], (result) => {
      const tracked = result.trackedEmails || [];
      tracked.push(emailData);
      chrome.storage.local.set({ trackedEmails: tracked });
    });
    
    console.log('Tracking pixel added:', trackingId);
  });
}

// Initialize
function init() {
  addTrackingButton();
  injectTrackingPixel();
  
  // Re-run when navigating within Gmail (SPA)
  const observer = new MutationObserver(() => {
    addTrackingButton();
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// Wait for Gmail to load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
