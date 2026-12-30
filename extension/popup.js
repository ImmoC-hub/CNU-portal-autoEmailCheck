const box = document.querySelector('#autoSubmit');
chrome.storage.local.get('autoSubmit').then(({ autoSubmit = true }) => { box.checked = autoSubmit; });
box.addEventListener('change', () => chrome.storage.local.set({ autoSubmit: box.checked }));
