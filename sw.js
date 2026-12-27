/* sw.js — receives Rivalry's phone notifications while the app is closed. It stores nothing. */
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('push', e => e.waitUntil((async () => {
  let n = {}; try { n = e.data.json(); } catch (x) {}
  const inside = (await clients.matchAll({ type: 'window' })).filter(c => c.visibilityState === 'visible' && /\/rivalry\//.test(c.url));
  inside.forEach(c => c.postMessage('notice'));   // the open page shows its own pop-up
  // Safari switches notifications off for apps that receive one without showing it
  if (inside.length && /Chrome|Firefox|Edg/.test(navigator.userAgent)) return;
  await registration.showNotification(n.title || 'Rivalry', { body: n.body || '', icon: 'rivalry/logo.svg', tag: 'n' + (n.id || '') });
})()));
addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.matchAll({ type: 'window' }).then(l => { const c = l.find(x => !/\/rivalry\//.test(x.url)); return c ? c.focus() : clients.openWindow('./'); })); });
