document.addEventListener('DOMContentLoaded', () => {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotModal = new bootstrap.Modal(document.getElementById('chatbotModal'));
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const sendChatBtn = document.getElementById('sendChatBtn');

    chatbotToggle.addEventListener('click', () => {
        chatbotModal.show();
    });

    async function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        addMessage(message, 'user');
        chatInput.value = '';
        sendChatBtn.disabled = true;

        const loadingMsg = addMessage('Thinking...', 'bot');

        try {
            const response = await chatWithGemini(message);
            removeMessage(loadingMsg);
            addMessage(response.response || response.answer || 'I couldn\'t understand that. Please ask about mudras.', 'bot');
        } catch (error) {
            removeMessage(loadingMsg);
            addMessage('Sorry, I encountered an error. Please try again.', 'bot');
            console.error(error);
        } finally {
            sendChatBtn.disabled = false;
        }
    }

    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${type}-message`;
        messageDiv.innerHTML = `<p>${text}</p>`;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return messageDiv;
    }

    function removeMessage(messageElement) {
        if (messageElement && messageElement.parentNode) {
            messageElement.parentNode.removeChild(messageElement);
        }
    }

    sendChatBtn.addEventListener('click', sendMessage);

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});
