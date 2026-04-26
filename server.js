const express = require('express');
const path    = require('path');

const app = express();

// La URL del backend se inyecta como variable de entorno desde OpenShift
// En local usa localhost:8080
const BACKEND_WS_URL = process.env.BACKEND_WS_URL || 'ws://localhost:8080';

// Sirve archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint que el HTML consulta para saber a qué backend conectarse
app.get('/config', (req, res) => {
  res.json({ backendUrl: BACKEND_WS_URL });
});

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`[FRONTEND] Sirviendo en puerto ${PORT} — Backend: ${BACKEND_WS_URL}`));
