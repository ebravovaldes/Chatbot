document.addEventListener('DOMContentLoaded', function() {
    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-button');
    const chatMessages = document.getElementById('chat-messages');

    // Respuestas predefinidas de la IA
    const botResponses = [
        "Entiendo tu pregunta. ¿Puedes darme más detalles?",
        "Eso es interesante. ¿Qué más quieres saber?",
        "Gracias por tu mensaje. Estoy aquí para ayudar.",
        "No estoy seguro, pero puedo buscar más información.",
        "¡Genial! ¿Hay algo más en lo que pueda asistirte?"
    ];

    function addMessage(content, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        if (isUser) {
            messageDiv.classList.add('user-message');
        } else {
            messageDiv.classList.add('bot-message');
        }
        const p = document.createElement('p');
        p.textContent = content;
        messageDiv.appendChild(p);
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function sendMessage() {
        const message = messageInput.value.trim();
        if (message === '') return;

        addMessage(message, true);
        messageInput.value = '';

        // Simular respuesta de la IA después de un pequeño delay
        setTimeout(() => {
            const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
            addMessage(randomResponse);
        }, 1000);
    }

    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});