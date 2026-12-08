/* Offline mode (Service Worker), PWA install prompt, network badge, and local data backup */
CL.offline = (() => {
  const $ = CL.$;
  let deferredPrompt = null;
  let swReady = false;
  const isStandaloneFile = !!window.__CL_STANDALONE__ || location.protocol === 'file:';
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isInstalled = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const canUseSW = !isStandaloneFile && 'serviceWorker' in navigator &&
    (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1');

  function updateStatus() {
    const badge = $('#netBadge');
    if (!badge) return;
    const online = navigator.onLine !== false;
    badge.classList.remove('is-off', 'is-ready');
    if (!online) {
      badge.hidden = false;
      badge.classList.add('is-off');
      badge.textContent = 'OFFLINE';
      badge.title = 'Offline mode active — all typing modes and progress work locally';
    } else if (swReady || isStandaloneFile) {
      badge.hidden = false;
      badge.classList.add('is-ready');
      badge.textContent = 'OFFLINE READY';
      badge.title = isStandaloneFile
        ? 'Standalone offline build — no internet required'
        : 'Cached on this device — works without internet';
    } else {
      badge.hidden = true;
    }
  }

  function updateInstallBtn() {
    const btn = $('#btnInstall');
    if (!btn) return;
    const installed = isInstalled();
    btn.hidden = installed || (!deferredPrompt && !(isIOS && !isStandaloneFile));
  }

  async function promptInstall() {
    if (!deferredPrompt) {
      if (isIOS && !isInstalled()) {
        CL.toast && CL.toast('iOS: tap Share → Add to Home Screen to install offline');
      }
      return;
    }
    deferredPrompt.prompt();
    try {
      const choice = await deferredPrompt.userChoice;
      if (choice && choice.outcome === 'accepted') {
        CL.toast && CL.toast('App installed for offline use');
      }
    } catch (e) { /* dismissed */ }
    deferredPrompt = null;
    updateInstallBtn();
  }

  function registerSW() {
    if (!canUseSW) {
      updateStatus();
      return;
    }
    const hadController = !!navigator.serviceWorker.controller;
    if (hadController) {
      swReady = true;
      updateStatus();
    }
    navigator.serviceWorker.register('./sw.js', { scope: './' }).then(reg => {
      if (reg.active) {
        swReady = true;
        updateStatus();
      }
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', () => {
          if (w.state === 'installed') {
            swReady = true;
            updateStatus();
            if (hadController) {
              CL.toast && CL.toast('Updated offline cache — reload for latest version');
            } else {
              CL.toast && CL.toast('Offline mode ready — works without internet');
            }
          }
        });
      });
    }).catch(() => { /* ignore registration errors in restricted frames */ });

    navigator.serviceWorker.ready.then(() => {
      swReady = true;
      updateStatus();
    }).catch(() => {});
  }

  function requestPersistence() {
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }
  }

  /* Export / import all caretline.* localStorage entries for offline backup & PC/mobile transfer */
  function exportData() {
    const data = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('caretline.')) data[k] = localStorage.getItem(k);
      }
    } catch (e) {
      CL.toast && CL.toast('Storage unavailable');
      return;
    }
    const blob = new Blob([JSON.stringify({ app: 'caretline', version: 1, exportedAt: new Date().toISOString(), data }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `caretline-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    CL.toast && CL.toast('Backup exported');
  }

  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const bag = parsed && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        let count = 0;
        Object.keys(bag).forEach(k => {
          if (k.startsWith('caretline.') && typeof bag[k] === 'string') {
            localStorage.setItem(k, bag[k]);
            count++;
          }
        });
        if (!count) throw new Error('empty');
        CL.toast && CL.toast(`Restored ${count} saved sets — reloading`);
        setTimeout(() => location.reload(), 650);
      } catch (e) {
        CL.toast && CL.toast('Invalid Caretline backup file');
      }
    };
    reader.readAsText(file);
  }

  function init() {
    updateStatus();
    updateInstallBtn();

    window.addEventListener('online', () => {
      updateStatus();
      CL.toast && CL.toast('Back online');
    });
    window.addEventListener('offline', () => {
      updateStatus();
      CL.toast && CL.toast('Offline mode active — progress saves locally');
    });
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredPrompt = e;
      updateInstallBtn();
    });
    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      updateInstallBtn();
    });

    const installBtn = $('#btnInstall');
    if (installBtn) installBtn.onclick = promptInstall;

    registerSW();
    requestPersistence();
  }

  return { init, updateStatus, exportData, importData, promptInstall };
})();
