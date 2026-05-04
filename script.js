const chatMessages = document.getElementById('chat-messages');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');

// Cờ kiểm soát spam: Khóa không cho gửi khi bot đang gõ
let isBotTyping = false;

const randomResponses = [
    "Dạ, em nghe nè ❤️",
    "Thế á? Kể thêm đi anh.",
    "Hôm nay anh làm việc có mệt không?",
    "Nhớ anh quá à 🥺",
    "Thật á? Hihi.",
    "Em đang xem phim, còn anh làm gì đó?",
    "Anh ăn gì chưa?",
    "Ngốc ạ! 💖",
    "Chuyện đó để sau đi, nay anh sao rồi?",
    "Em hiểu mà."
];

const keywordResponses = {
    "chào": "Chào anh yêu! 😘",
    "hello": "Hello anh! ❤️",
    "yêu": "Em cũng yêu anh nhiều lắm! 💕",
    "nhớ": "Em cũng nhớ anh kinh khủng! 🥺",
    "mệt": "Thương anh thế. Nghỉ ngơi xíu đi anh.",
    "ngủ": "Chúc anh ngủ ngon, mơ thấy em nha! 💤",
    "ăn": "Em ăn rồi, anh nhớ ăn uống đầy đủ nha."
};

/**
 * Hàm bảo vệ XSS (Cross-Site Scripting)
 * Chuyển đổi các ký tự đặc biệt thành HTML entities để tránh thực thi code độc hại.
 */
function escapeHTML(str) {
    const p = document.createElement('p');
    p.appendChild(document.createTextNode(str));
    return p.innerHTML;
}

function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    
    // Sử dụng innerHTML nhưng đã bọc chuỗi trong hàm escapeHTML để an toàn tuyệt đối
    messageDiv.innerHTML = escapeHTML(text);
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('message', 'received', 'typing-indicator');
    typingDiv.innerHTML = `
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
    `;
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
    return typingDiv;
}

function getBotResponse(userMessage) {
    const msgLower = userMessage.toLowerCase();
    
    for (const [keyword, response] of Object.entries(keywordResponses)) {
        if (msgLower.includes(keyword)) {
            return response;
        }
    }
    
    const randomIndex = Math.floor(Math.random() * randomResponses.length);
    return randomResponses[randomIndex];
}

function handleSendMessage() {
    // 1. Kiểm tra chống Spam (nếu bot đang gõ thì không cho gửi tiếp)
    if (isBotTyping) return;

    // 2. Validation: Lấy text và loại bỏ khoảng trắng ở đầu/cuối
    const text = messageInput.value.trim();
    
    // Nếu text rỗng (chỉ chứa space) thì không xử lý
    if (text === '') return; 

    // Bắt đầu luồng gửi tin
    appendMessage(text, 'sent');
    messageInput.value = '';
    
    // Bật cờ khóa UI
    isBotTyping = true;
    messageInput.disabled = true;
    sendButton.disabled = true;

    const typingIndicator = showTypingIndicator();

    const delay = Math.floor(Math.random() * 2000) + 1000;
    
    setTimeout(() => {
        typingIndicator.remove();
        
        const botText = getBotResponse(text);
        appendMessage(botText, 'received');

        // Nhả cờ khóa UI sau khi bot trả lời xong
        isBotTyping = false;
        messageInput.disabled = false;
        sendButton.disabled = false;
        
        // Tự động focus lại vào input để người dùng dễ gõ tiếp
        messageInput.focus();
    }, delay);
}

sendButton.addEventListener('click', handleSendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSendMessage();
    }
});
