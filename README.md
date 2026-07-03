# 📋 Acompaña - Sistema de Asistencia y Monitoreo Familiar

**Acompaña** es una aplicación web progresiva (PWA) diseñada para acortar la distancia entre los adultos mayores y sus familias. El sistema permite realizar un seguimiento preventivo del estado de ánimo, registrar de forma interactiva la toma de medicamentos y emitir alertas críticas de emergencia (SOS) en tiempo real con notificaciones nativas en el dispositivo móvil del cuidador.

---

## 🚀 Características Principales

*   **Interfaz Adaptada para el Adulto Mayor:** Botones grandes, alto contraste y navegación sumamente simplificada para evitar la fricción tecnológica.
*   **Monitoreo en Tiempo Real:** El panel del familiar recibe actualizaciones instantáneas sobre el estado del paciente sin necesidad de recargar la página.
*   **Historial Clínico Acumulativo:** Registro cronológico de todas las actividades del día, con un sistema de exportación rápida en formato legible (Markdown) ideal para compartir reportes médicos vía WhatsApp.
*   **Alertas Críticas (SOS):** Sistema de emergencia prioritario que interrumpe cualquier flujo visual para alertar al cuidador de forma inmediata.
*   **Tecnología PWA (Progressive Web App):** Instalable en dispositivos Android e iOS con ícono propio en la pantalla de inicio, funcionamiento en pantalla completa y soporte para la barra de notificaciones del sistema mediante *Service Workers*.

---

## 🛠️ Tecnologías Utilizadas

*   **Frontend:** HTML5, CSS3 (diseño adaptativo y transiciones fluidas).
*   **Framework de Estilos:** Tailwind CSS (configurado con soporte para modo oscuro nativo del sistema).
*   **Iconografía:** Font Awesome v6.4.
*   **Lógica de Negocio:** JavaScript moderno (ES6+), manipulación del DOM en tiempo real y persistencia local mediante la API de `localStorage`.
*   **Arquitectura Mobile:** Service Workers (`sw.js`) para la gestión de notificaciones nativas en segundo plano y archivo de configuración de identidad de sistema (`manifest.json`).

---

## 📦 Estructura del Proyecto

```text
├── index.html          # Vista de interfaz simplificada para el adulto mayor
├── familiar.html       # Panel de control, configuración de alarmas e historial del tutor
├── manifest.json       # Configuración de identidad, íconos y colores nativos para PWA
└── sw.js               # Service Worker a cargo del motor de alertas de fondo