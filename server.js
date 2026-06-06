const http = require('http');
const fs = require('fs');
const path = require('path');

// Переменная для хранения отправленных сообщений прямо в памяти сервера
let messages = [];

const server = http.createServer((req, res) => {
    // 1. Отдаем саму страницу чата
    if (req.url === '/' || req.url === '/index.html') {
        fs.readFile(path.join(__dirname, 'messenger.html'), (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end('Файл messenger.html не найден!');
            }
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(data);
        });
    } 
    // 2. Запрос на получение новых сообщений (Длинный опрос / Получение данных)
    else if (req.url === '/get-messages') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(messages));
    } 
    // 3. Запрос на отправку нового сообщения от пользователя
    else if (req.url === '/send-message' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            if (body) {
                const msgData = JSON.parse(body);
                messages.push(msgData); // Сохраняем сообщение на сервере
            }
            res.writeHead(200);
            res.end('OK');
        });
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

server.listen(9000, '0.0.0.0', () => {
    console.log('==========================================');
    console.log('🚀 ЛОКАЛЬНЫЙ МЕССЕНДЖЕР ЗАПУЩЕН!');
    console.log('📍 Открой в браузере: http://localhost:9000');
    console.log('==========================================');
});
