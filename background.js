// Background script for tracking time on websites
let activeTabId = null;
let startTime = null;

// List of productive and unproductive sites (customize as needed)
const productiveSites = ['github.com', 'stackoverflow.com', 'wikipedia.org', 'google.com'];
const unproductiveSites = ['facebook.com', 'youtube.com', 'instagram.com', 'twitter.com'];

function getDomain(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

function classifySite(domain) {
  if (productiveSites.some(site => domain.includes(site))) return 'productive';
  if (unproductiveSites.some(site => domain.includes(site))) return 'unproductive';
  return 'neutral';
}

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  // Record time for previous tab
  if (activeTabId !== null && startTime !== null) {
    const tab = await chrome.tabs.get(activeTabId);
    const domain = getDomain(tab.url);
    const timeSpent = Date.now() - startTime;
    const type = classifySite(domain);
    updateStorage(domain, timeSpent, type);
    // Send to backend if running
    fetch('http://localhost:3003/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ domain, time: timeSpent, type })
    }).catch(err => console.log('Backend not available'));
  }
  // Start tracking new tab
  activeTabId = activeInfo.tabId;
  const tab = await chrome.tabs.get(activeTabId);
  startTime = Date.now();
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tabId === activeTabId && changeInfo.status === 'complete') {
    // Reset start time for updated tab
    startTime = Date.now();
  }
});

function updateStorage(domain, timeSpent, type) {
  chrome.storage.local.get([domain], (result) => {
    const data = result[domain] || { time: 0, type };
    data.time += timeSpent;
    chrome.storage.local.set({ [domain]: data });
  });
}