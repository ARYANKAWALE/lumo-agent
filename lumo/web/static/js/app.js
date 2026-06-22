/** Application bootstrap */
import { $, icons, showToast } from './utils.js';
import { initComposer, fillPrompt } from './composer.js';
import { initChatScroll, bindQuickCommands } from './chat.js';
import { openPickerByKind } from './pickers.js';
import { bindQueueBanner, setConnected, applySessionData } from './stream.js';
import { bindOverlayDismiss } from './modals.js';
import { initDrawer } from './drawer.js';
import { initCommandHub } from './commands.js';
import { initPickers } from './pickers.js';
import { initToolbar, loadUiPrefs } from './toolbar.js';
import { handleEvent } from './events.js';
import { fetchState, hasToken, startPolling } from './api.js';
import { loadSnapshot } from './store.js';

async function loadInitialState() {
  if (!hasToken()) return;
  try {
    const data = await fetchState();
    loadSnapshot(data);
    applySessionData(data);
    // Unregister any stale service worker
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then(function(r) { if (r) r.unregister(); }).catch(function(){});
    }
    // Start periodic polling for real-time updates (more reliable than SSE through port forwarding)
    // Register service worker for PWA
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/static/sw.js").catch(function(){});
    }
    startPolling(handleEvent);
  } catch {
    showToast('Could not load session', true);
  }
}

function boot() {
  if (!hasToken()) {
    $('reconnect-banner')?.classList.add('show');
    const banner = $('reconnect-banner');
    if (banner) {
      banner.querySelector('.banner-inner').textContent =
        'Missing token — open the full URL from your terminal (includes ?token=...)';
    }
    icons();
    return;
  }

  loadUiPrefs();
  icons();

  initChatScroll();
  initComposer();
  initDrawer();
  initCommandHub();
  initPickers();
  initToolbar();
  bindQueueBanner();
  bindOverlayDismiss();
  bindQuickCommands((cmd) => {
    const pickers = { '/session': 'session', '/model': 'model', '/agent': 'agent' };
    if (pickers[cmd]) openPickerByKind(pickers[cmd]);
    else fillPrompt(cmd);
  });

  loadInitialState();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
