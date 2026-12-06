self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const LINK='https://hm-ggomang.github.io/doomsday-dashboard/';
self.addEventListener('push', e => {
 let d={}; try { d=e.data.json(); } catch {}
 e.waitUntil(self.registration.showNotification(d.title||'자원현황', {body:d.body||'',data:{url:LINK}}));
});
self.addEventListener('notificationclick', e => {
 e.notification.close();
 e.waitUntil(self.clients.openWindow(LINK));
});
