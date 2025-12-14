let allConversations = [];

// Format date nicely
function formatDate(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Get date range for a conversation
function getConversationDateRange(conversation) {
    const timestamps = conversation.data.map(msg => new Date(msg.timestamp));
    const start = new Date(Math.min(...timestamps));
    const end = new Date(Math.max(...timestamps));
    return { start, end };
}

// Render markdown-like formatting (basic)
function renderContent(content) {
    // Convert markdown headers
    content = content.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    content = content.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    content = content.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    
    // Convert bold
    content = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Convert links
    content = content.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    
    // Convert line breaks
    content = content.replace(/\n/g, '<br>');
    
    return content;
}

// Render a single conversation
function renderConversation(conversation, index) {
    const { start, end } = getConversationDateRange(conversation);
    const messageCount = conversation.data.length;
    const firstUserMessage = conversation.data.find(msg => msg.role === 'user');

    const card = document.createElement('div');
    card.className = 'conversation-card';
    card.dataset.index = index;
    card.dataset.startDate = start.toISOString();
    card.dataset.endDate = end.toISOString();

    const messagesHtml = conversation.data.map(message => `
        <div class="message ${message.role}">
            <div class="message-header">
                <span class="role-badge ${message.role}">${message.role}</span>
                <span class="timestamp">${formatDate(message.timestamp)}</span>
            </div>
            <div class="message-content">${renderContent(message.content)}</div>
        </div>
    `).join('');

    card.innerHTML = `
        <div class="conversation-header">
            <div class="conversation-meta">
                <span class="meta-badge">Conversation #${index + 1}</span>
                <span class="meta-info">💬 ${messageCount} messages</span>
                <span class="meta-info">📅 ${formatDate(start)}</span>
            </div>
            <button class="toggle-btn" onclick="toggleMessages(${index})">
                Show/Hide
            </button>
        </div>
        <div class="messages" id="messages-${index}">
            ${messagesHtml}
        </div>
    `;

    return card;
}

// Toggle message visibility
function toggleMessages(index) {
    const messagesDiv = document.getElementById(`messages-${index}`);
    messagesDiv.classList.toggle('collapsed');
}

// Filter conversations
function filterConversations() {
    const searchText = document.getElementById('searchText').value.toLowerCase();
    const dateFrom = document.getElementById('dateFrom').value;
    const dateTo = document.getElementById('dateTo').value;

    const cards = document.querySelectorAll('.conversation-card');
    let visibleCount = 0;

    cards.forEach(card => {
        const index = parseInt(card.dataset.index);
        const conversation = allConversations[index];
        const startDate = new Date(card.dataset.startDate);
        const endDate = new Date(card.dataset.endDate);

        let visible = true;

        // Text search
        if (searchText) {
            const conversationText = conversation.data
                .map(msg => msg.content.toLowerCase())
                .join(' ');
            visible = visible && conversationText.includes(searchText);
        }

        // Date filtering
        if (dateFrom) {
            const fromDate = new Date(dateFrom);
            visible = visible && endDate >= fromDate;
        }

        if (dateTo) {
            const toDate = new Date(dateTo);
            toDate.setHours(23, 59, 59, 999);
            visible = visible && startDate <= toDate;
        }

        card.style.display = visible ? 'block' : 'none';
        if (visible) visibleCount++;
    });

    document.getElementById('visibleConversations').textContent = visibleCount;
}

// Clear all filters
function clearAllFilters() {
    document.getElementById('searchText').value = '';
    document.getElementById('dateFrom').value = '';
    document.getElementById('dateTo').value = '';
    filterConversations();
}

// Toggle all conversations
let allHidden = false;
function toggleAllConversations() {
    const allMessages = document.querySelectorAll('.messages');
    const toggleBtn = document.getElementById('toggleAll');
    
    allHidden = !allHidden;
    
    allMessages.forEach(messages => {
        if (allHidden) {
            messages.classList.add('collapsed');
        } else {
            messages.classList.remove('collapsed');
        }
    });
    
    toggleBtn.textContent = allHidden ? 'Show All' : 'Hide All';
}

// Load conversations from API
async function loadConversations() {
    const loadingDiv = document.getElementById('loading');
    const errorDiv = document.getElementById('error');
    const conversationsDiv = document.getElementById('conversations');

    try {
        // Call PHP proxy endpoint instead of direct API call
        // The API key is now handled server-side
        const response = await fetch('api.php', {
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        allConversations = await response.json();

        loadingDiv.style.display = 'none';

        if (allConversations.length === 0) {
            conversationsDiv.innerHTML = `
                <div class="no-results">
                    <h3>No conversations found</h3>
                    <p>Check back later for recorded chats.</p>
                </div>
            `;
            return;
        }

        // Calculate total messages
        const totalMessages = allConversations.reduce((sum, conv) => sum + conv.data.length, 0);

        // Sort conversations by most recent message (newest first)
        allConversations.sort((a, b) => {
            const aLatest = Math.max(...a.data.map(msg => new Date(msg.timestamp).getTime()));
            const bLatest = Math.max(...b.data.map(msg => new Date(msg.timestamp).getTime()));
            return bLatest - aLatest;
        });

        // Update stats
        document.getElementById('totalConversations').textContent = allConversations.length;
        document.getElementById('totalMessages').textContent = totalMessages;
        document.getElementById('visibleConversations').textContent = allConversations.length;

        // Render conversations (most recent first)
        allConversations.forEach((conversation, index) => {
            const card = renderConversation(conversation, index);
            conversationsDiv.appendChild(card);
        });

    } catch (error) {
        loadingDiv.style.display = 'none';
        errorDiv.style.display = 'block';
        errorDiv.className = 'error';
        errorDiv.innerHTML = `
            <strong>Error loading conversations:</strong><br>
            ${error.message}
        `;
    }
}

// Set up event listeners
document.getElementById('searchText').addEventListener('input', filterConversations);
document.getElementById('dateFrom').addEventListener('change', filterConversations);
document.getElementById('dateTo').addEventListener('change', filterConversations);
document.getElementById('clearFilters').addEventListener('click', clearAllFilters);
document.getElementById('toggleAll').addEventListener('click', toggleAllConversations);

// Load conversations on page load
loadConversations();
