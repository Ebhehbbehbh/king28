const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/kill', (req, res) => {
    res.send(`
        <html>
            <body style="background: #000; color: #0f0; text-align: center; padding: 50px; font-family: monospace;">
                <h1>🛑 MASTER KILL SWITCH ACTIVATED</h1>
                <p>All trap functions disabled</p>
                <a href="/" style="color: #0f0;">Return to Simulation</a>
            </body>
        </html>
    `);
});

io.on('connection', (socket) => {
    console.log('💀 New victim connected:', socket.id);
    
    socket.on('unlock_request', (data) => {
        if (data.code === '123') {
            socket.emit('unlock_success');
        }
    });

    socket.on('emergency_unlock', (data) => {
        if (data.code === '20082008') {
            socket.emit('master_unlock');
        }
    });
});

server.listen(PORT, () => {
    console.log(`💀 ULTIMATE TRAP SERVER RUNNING ON PORT ${PORT}`);
    console.log(`🔗 Access: http://localhost:${PORT}`);
});
