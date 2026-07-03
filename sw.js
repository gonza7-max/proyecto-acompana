// Motor de fondo para la gestión de notificaciones de Acompaña
self.addEventListener('push', function(event) {
    let data = { title: 'Acompaña', body: 'Nueva actualización de tu familiar.' };
    if (event.data) {
        try {
            data = event.data.json();
        } catch (e) {
            data.body = event.data.text();
        }
    }

    const options = {
        body: data.body,
        icon: 'https://cdn-icons-png.flaticon.com/512/2966/2966486.png',
        badge: 'https://cdn-icons-png.flaticon.com/512/2966/2966486.png',
        vibrate: [200, 100, 200, 100, 400],
        data: { url: 'familiar.html' },
        actions: [
            { action: 'open', title: 'Ver Panel' }
        ]
    };

    event.waitUntil(
        self.registration.showNotification(data.title, options)
    );
});

// Al tocar la notificación lleva al usuario al panel de control
self.addEventListener('notificationclick', function(event) {
    event.notification.close();
    event.waitUntil(
        clients.openWindow(event.notification.data.url)
    );
});