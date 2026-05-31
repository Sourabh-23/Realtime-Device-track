const express = require('express');
const app = express();
const http = require('http');
const socketio = require('socket.io');

const server = http.createServer(app);
const io = socketio(server);

app.set('view engine', 'ejs');
app.use(express.static(__dirname + '/public'));

io.on('connection', function(socket) {
    console.log('a user connected');

    socket.on('send-location', function(data) {
        io.emit('receive-location', { id: socket.id, ...data });
    });

    socket.on('disconnect', function() {
        io.emit('user-disconnected', socket.id);
    });
});

app.get('/', function (req, res) {
    res.render('index');
});

server.listen(3000, function () {
    console.log('Example app listening on port 3000!');
});