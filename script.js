const socket = io();

const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value) {
        const msg = input.value;
        const li = document.createElement('li');
        li.textContent = 'You: ' + msg;
        messages.appendChild(li);
        socket.emit('chat message', msg);
        input.value = '';
    }
});

socket.on('chat message', (msg) => {
    const li = document.createElement('li');
    li.textContent = 'Stranger: ' + msg;
    messages.appendChild(li);
});

