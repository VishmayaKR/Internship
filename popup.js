document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.local.get(null, (items) => {
    const statsDiv = document.getElementById('stats');
    statsDiv.innerHTML = '';
    if (Object.keys(items).length === 0) {
      statsDiv.innerHTML = 'No data yet. Browse some sites!';
      return;
    }
    for (const [domain, data] of Object.entries(items)) {
      const div = document.createElement('div');
      div.className = `site ${data.type}`;
      const minutes = Math.floor(data.time / 60000);
      const seconds = Math.floor((data.time % 60000) / 1000);
      div.innerHTML = `${domain}: ${minutes}m ${seconds}s`;
      statsDiv.appendChild(div);
    }
  });
});