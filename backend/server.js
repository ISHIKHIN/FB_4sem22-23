const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;
const SERVER_ID = process.env.SERVER_ID || 'unknown';

// Middleware для логирования
app.use((req, res, next) => {
    console.log(`[${SERVER_ID}] ${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
});

// Основной эндпоинт - возвращает информацию о сервере
app.get('/', (req, res) => {
    res.json({
        server: SERVER_ID,
        port: PORT,
        hostname: os.hostname(),
        timestamp: new Date().toISOString(),
        message: `Response from ${SERVER_ID}`
    });
});

// Эндпоинт для health check (проверка доступности)
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        server: SERVER_ID,
        timestamp: new Date().toISOString()
    });
});

// Эндпоинт для получения информации о сервере
app.get('/info', (req, res) => {
    res.json({
        serverId: SERVER_ID,
        port: PORT,
        nodeVersion: process.version,
        platform: os.platform(),
        uptime: process.uptime()
    });
});

// Запуск сервера - обязательно слушаем на 0.0.0.0 для работы в контейнере
app.listen(PORT, '0.0.0.0', () => {
    console.log(`[${SERVER_ID}] Server started on port ${PORT}`);
    console.log(`[${SERVER_ID}] Listening on 0.0.0.0:${PORT}`);
});