class SamsonAIChatbot {
    constructor() {
        this.API_URL = '/chatbot/api/chat/';
        this.HISTORY_URL = '/chatbot/api/chat/history/';
        this.isOpen = false;
        this.messageHistory = [];
        this.isTyping = false;
        this.typingSpeed = 30;
        this.init();
    }
    
    init() {
        // Get DOM elements
        this.chatbotButton = document.getElementById('chatbotButton');
        this.chatbotWindow = document.getElementById('chatbotWindow');
        this.chatInput = document.getElementById('chatInput');
        this.sendButton = document.getElementById('sendMessage');
        this.chatMessages = document.getElementById('chatMessages');
        this.minimizeBtn = document.getElementById('minimizeChat');
        this.closeBtn = document.getElementById('closeChat');
        this.typingIndicator = document.getElementById('typingIndicator');
        
        // Initialize event listeners
        this.initEventListeners();
        this.loadChatHistory();
    }
    
    initEventListeners() {
        // Toggle chat window
        this.chatbotButton?.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleChat();
        });
        
        this.minimizeBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            this.minimizeChat();
        });
        
        this.closeBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            this.closeChat();
        });
        
        // Send message
        this.sendButton?.addEventListener('click', (e) => {
            e.stopPropagation();
            this.sendMessage();
        });
        
        this.chatInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // ============ CLICK OUTSIDE TO CLOSE ============
        document.addEventListener('click', (e) => {
            // If chat is open and click is outside chatbot window and button
            if (this.isOpen && 
                this.chatbotWindow && 
                !this.chatbotWindow.contains(e.target) && 
                this.chatbotButton && 
                !this.chatbotButton.contains(e.target)) {
                this.closeChat(); 
            }
        });
        
        // Stop propagation from chat window
        this.chatbotWindow?.addEventListener('click', (e) => {
            e.stopPropagation();
        });
        
        // Suggested questions (if enabled)
        document.querySelectorAll('.suggested-q').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.chatInput.value = btn.textContent;
                this.sendMessage();
            });
        });
    }
    
    toggleChat() {
        if (this.isOpen) {
            this.minimizeChat();
        } else {
            this.openChat();
        }
    }
    
    openChat() {
        this.chatbotWindow.classList.add('active');
        this.chatbotButton.style.display = 'none';
        this.isOpen = true;
        setTimeout(() => this.chatInput?.focus(), 300);
    }
    
    minimizeChat() {
        this.chatbotWindow.classList.remove('active');
        this.chatbotButton.style.display = 'flex';
        this.isOpen = false;
    }
    
    // ============ CLOSE AND REFRESH CHAT ============
    closeChat() {
        this.minimizeChat();
        this.refreshChat(); 
    }
    
    // ============ REFRESH CHAT - CLEAR ALL MESSAGES ============
    refreshChat() {
        // Clear all messages except welcome message
        if (this.chatMessages) {
            // Keep only the first welcome message
            const messages = this.chatMessages.children;
            for (let i = messages.length - 1; i > 0; i--) {
                messages[i].remove();
            }
            
            // Reset welcome message to original state
            const welcomeMessage = this.chatMessages.querySelector('.bot-message');
            if (welcomeMessage) {
                welcomeMessage.innerHTML = `
                    <div class="message-avatar">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div class="message-content">
                        <p>👋 Hello! I'm SamsonAI, Samson's virtual assistant. I can help you learn about:</p>
                        <ul>
                            <li>Samson's skills & experience</li>
                            <li>Web development services</li>
                            <li>Project inquiries</li>
                            <li>Contact information</li>
                        </ul>
                        <p>What would you like to know?</p>
                        <small class="message-time">Just now</small>
                    </div>
                `;
            }
        }
        
        // Clear input field
        if (this.chatInput) {
            this.chatInput.value = '';
        }
        
        // Clear message history
        this.messageHistory = [];
        
        // Hide typing indicator
        this.hideTypingIndicator();
        
        // Reset typing state
        this.isTyping = false;
        
        // Clear session history
        this.clearChatHistory();
    }
    
    // ============ CLEAR HISTORY FROM SERVER ============
    async clearChatHistory() {
        try {
            await fetch(this.HISTORY_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    history: [] // Send empty history
                })
            });
        } catch (error) {
            console.log('Could not clear history');
        }
    }
    
    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message || this.isTyping) return;
        
        // Add user message immediately
        this.addMessage(message, 'user');
        this.chatInput.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        this.isTyping = true;
        
        try {
            // Simulate typing delay
            await this.simulateTypingDelay();
            
            // Send to API
            const response = await fetch(this.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: message })
            });
            
            const data = await response.json();
            
            // Hide typing indicator
            this.hideTypingIndicator();
            
            if (data.response) {
                // Type out the response character by character
                await this.typeMessage(data.response, 'bot');
                
                // Save to history
                this.messageHistory.push({
                    user: message,
                    bot: data.response,
                    time: new Date().toISOString()
                });
                
                // Try to save history
                this.saveChatHistory();
            }
            
            this.isTyping = false;
            
        } catch (error) {
            console.error('Chat error:', error);
            this.hideTypingIndicator();
            this.isTyping = false;
            
            // Show error message with typing effect
            await this.typeMessage(
                '⚠️ Connection issue. Please email me at info@samsonportifolio.me.tz',
                'bot'
            );
        }
    }
    
    /**
     * Simulates typing delay to make the bot feel more natural
     */
    async simulateTypingDelay() {
        // Random delay between 800ms and 2000ms
        const delay = Math.floor(Math.random() * 1200) + 800;
        await new Promise(resolve => setTimeout(resolve, delay));
    }
    
    /**
     * Types out a message character by character for realistic effect
     */
    async typeMessage(text, sender) {
        return new Promise((resolve) => {
            // Create message container first
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${sender}-message typing-message`;
            
            const time = new Date().toLocaleTimeString('en-US', {
                hour: 'numeric', minute: '2-digit', hour12: true
            });
            
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-${sender === 'bot' ? 'robot' : 'user'}"></i>
                </div>
                <div class="message-content">
                    <div class="message-text typing-content"></div>
                    <small class="message-time">${time}</small>
                </div>
            `;
            
            this.chatMessages.appendChild(messageDiv);
            const contentDiv = messageDiv.querySelector('.typing-content');
            
            // Animate the text
            let i = 0;
            
            // Strip HTML tags for typing animation
            const plainText = text
                .replace(/\*\*(.*?)\*\*/g, '$1')
                .replace(/\*(.*?)\*/g, '$1')
                .replace(/<[^>]*>/g, '')
                .replace(/•/g, '•');
            
            const typeInterval = setInterval(() => {
                if (i < plainText.length) {
                    // Add character by character
                    const currentText = plainText.substring(0, i + 1);
                    // Apply formatting to the current text
                    contentDiv.innerHTML = this.formatMessage(currentText);
                    this.scrollToBottom();
                    i++;
                } else {
                    clearInterval(typeInterval);
                    // Replace with fully formatted message
                    contentDiv.innerHTML = this.formatMessage(text);
                    messageDiv.classList.remove('typing-message');
                    resolve();
                }
            }, this.typingSpeed);
        });
    }
    
    /**
     * Legacy method - adds message immediately (kept for compatibility)
     */
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const time = new Date().toLocaleTimeString('en-US', {
            hour: 'numeric', minute: '2-digit', hour12: true
        });
        
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-${sender === 'bot' ? 'robot' : 'user'}"></i>
            </div>
            <div class="message-content">
                <div class="message-text">${this.formatMessage(text)}</div>
                <small class="message-time">${time}</small>
            </div>
        `;
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    /**
     * Format message with markdown-like syntax
     */
    formatMessage(text) {
        if (!text) return '';
        
        return text
            // Bold
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            // Italic
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            // Bullet points
            .replace(/^•/gm, '•')
            .replace(/\n•/g, '<br>•')
            // Line breaks
            .replace(/\n/g, '<br>')
            // Emails
            .replace(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z]+)/g, 
                '<a href="mailto:$1" style="color: #3498db;">$1</a>')
            // Phone numbers
            .replace(/(\+?\d{1,3}[ -]?\d{3}[ -]?\d{3}[ -]?\d{3,4})/g,
                '<a href="tel:$1" style="color: #3498db;">$1</a>');
    }
    
    showTypingIndicator() {
        if (this.typingIndicator) {
            this.typingIndicator.classList.add('active');
            this.scrollToBottom();
        }
    }
    
    hideTypingIndicator() {
        if (this.typingIndicator) {
            this.typingIndicator.classList.remove('active');
        }
    }
    
    scrollToBottom() {
        if (this.chatMessages) {
            this.chatMessages.scrollTo({
                top: this.chatMessages.scrollHeight,
                behavior: 'smooth'
            });
        }
    }
    
    async saveChatHistory() {
        try {
            await fetch(this.HISTORY_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    history: this.messageHistory.slice(-20)
                })
            });
        } catch (error) {
            console.log('History not saved');
        }
    }
    
    async loadChatHistory() {
        try {
            const response = await fetch(this.HISTORY_URL);
            const data = await response.json();
            if (data.history && data.history.length > 0) {
                this.messageHistory = data.history;
                // Optionally restore last conversation
                // this.restoreLastConversation();
            }
        } catch (error) {
            console.log('Could not load history');
        }
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.chatbot = new SamsonAIChatbot();
});