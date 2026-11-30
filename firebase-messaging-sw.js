// firebase-messaging-sw.js  -> taruh di root hosting, sejajar dengan index.html & sw.js
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCz5VpicTxjLeUV-yyc_3QGnui3KrcN8sY",
  authDomain: "rhncapital-76302.firebaseapp.com",
  projectId: "rhncapital-76302",
  storageBucket: "rhncapital-76302.firebasestorage.app",
  messagingSenderId: "440018597348",
  appId: "1:440018597348:web:e94b5a4c7c3107831703f1"
});

const messaging = firebase.messaging();

// Pesan "data-only" ditampilkan manual; pesan "notification" otomatis ditampilkan FCM.
messaging.onBackgroundMessage(function (p) {
  if (p.notification) return;
  const d = p.data || {};
  self.registration.showNotification(d.title || 'RHN CAPITAL', { body: d.body || '', data: { url: d.url || '/' } });
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow(url);
  }));
});
