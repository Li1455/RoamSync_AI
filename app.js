/* ==========================================================================
   ROAMSYNC AI - Premium JavaScript Interaction & State Coordinator
   ========================================================================== */

// --- GLOBAL APPLICATION STATE ---
const state = {
  activeTab: 'chat',
  activeChatMode: 'ai', // 'ai' or 'group'
  trip: {
    destination: 'Tokyo, Japan',
    budgetLimit: 4500.00,
    days: [
      { id: 1, name: 'Day 1: Arrival & Shibuya Glow', date: 'Oct 12' },
      { id: 2, name: 'Day 2: Historic Asakusa', date: 'Oct 13' },
      { id: 3, name: 'Day 3: Shibuya & Harajuku', date: 'Oct 14' },
      { id: 4, name: 'Day 4: Departure', date: 'Oct 15' }
    ]
  },
  
  // Simulated Itinerary Items
  itinerary: [
    {
      id: 'init-1',
      dayId: 2,
      time: '10:00 AM',
      title: 'Senso-ji Temple Tour',
      desc: 'Historic Buddhist temple in Asakusa. Meeting local guide.',
      icon: 'activity',
      cost: 25.00,
      isBooked: false
    },
    {
      id: 'init-2',
      dayId: 3,
      time: '02:00 PM',
      title: 'Meiji Jingu Shrine Walk',
      desc: 'Serene forest shrine. Free entry.',
      icon: 'activity',
      cost: 0.00,
      isBooked: false
    }
  ],
  
  // Shared Expenses Split Ledger
  expenses: [
    { id: 'exp-1', title: 'Guide Booking Deposit', amount: 100.00, category: 'activities', payer: 'Dad', split: 'equal' }
  ],
  
  // Co-Travelers Information & Simulation States
  members: [
    { name: 'Liam (You)', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100', status: 'Active Now', badge: 'owner', color: '#8b5cf6' },
    { name: 'Emma', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', status: 'Reviewing Flights', badge: 'active', color: '#06b6d4' },
    { name: 'Sophia', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', status: 'Voted on Poll', badge: 'active', color: '#10b981' },
    { name: 'Dad', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100', status: 'Logged Guide Deposit', badge: 'idle', color: '#f59e0b' }
  ],
  
  // Activity Voting Polls
  polls: [
    {
      id: 'poll-1',
      question: 'Which Group Activity should we book for Day 3 Evening?',
      totalVotes: 3,
      options: [
        { id: 'opt-1', label: 'Shibuya Crossing Go-Karting Tour 🏎️', votes: 2, voters: ['Liam (You)', 'Sophia'] },
        { id: 'opt-2', label: 'Private Sushi Making Workshop 🍣', votes: 1, voters: ['Emma'] },
        { id: 'opt-3', label: 'Robot Restaurant Cabaret Show 🤖', votes: 0, voters: [] }
      ],
      userVotedOptionId: 'opt-1'
    }
  ],
  
  // Unified Interactive AI/Group Chat history
  chat: {
    ai: [
      {
        sender: 'assistant',
        time: '5 mins ago',
        text: 'Konnichiwa! I am your **RoamSync Travel Assistant**. I have set up our group trip template to **Tokyo, Japan**! 🗼✨<br><br>I can search for group flight rates, suggest high-rated hotels, or write a custom itinerary. What would you like to plan first?',
        type: 'text'
      }
    ],
    group: [
      {
        sender: 'Emma',
        time: '10 mins ago',
        text: "Hey everyone! Stoked for Japan! Let's lock in flights ASAP so they don't spike.",
        type: 'text'
      },
      {
        sender: 'Dad',
        time: '6 mins ago',
        text: "I just logged a deposit for our Day 2 tour ($100). Check out the Budget tab to see how the split looks.",
        type: 'text'
      }
    ]
  },
  
  // Available Quick Recommendation Templates to trigger inside Chat
  recommendations: {
    flights: {
      id: 'rec-flight-tokyo',
      type: 'flight',
      category: 'flights',
      title: 'Japan Airlines (JAL) - Group Rate Direct',
      subtitle: 'NYC (JFK) ⇄ Tokyo (HND)',
      price: 780.00,
      banner: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500',
      badge: 'Group Deal (-12%)',
      meta: [
        { icon: 'plane-takeoff', text: 'Direct (14h 20m)' },
        { icon: 'armchair', text: 'Economy (Incl. 2 Bags)' }
      ],
      isBooked: false
    },
    hotels: {
      id: 'rec-hotel-shibuya',
      type: 'hotel',
      category: 'hotels',
      title: 'Shibuya Stream Excel Hotel Tokyu',
      subtitle: 'Shibuya, Tokyo (Heart of the city)',
      price: 920.00, // Total for 4 nights split share
      banner: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500',
      badge: 'Highly Rated',
      meta: [
        { icon: 'star', text: '4.8 Rating (1.2k reviews)' },
        { icon: 'wifi', text: 'Free High-Speed Wi-Fi' }
      ],
      isBooked: false
    }
  }
};

// --- INITIALIZER ---
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();
  
  // Load State UI Components
  renderHeader();
  renderChat();
  renderItinerary();
  renderBudget();
  renderGroupSync();
  
  // Initialize Dynamic Island Hover Effect
  setupDynamicIslandInteraction();
  
  // Bind Setup Event Listeners
  document.getElementById('chatInputField').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleUserSendMessage();
  });
  document.getElementById('chatSendBtn').addEventListener('click', handleUserSendMessage);
  document.getElementById('voiceMockBtn').addEventListener('click', handleVoiceMock);
  document.getElementById('openAddEventBtn').addEventListener('click', () => {
    document.getElementById('eventAddModal').showModal();
  });
});

// --- ROUTING / TAB SYSTEM ---
function switchTab(tabId) {
  state.activeTab = tabId;
  
  // Update nav item active states
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.remove('active');
  });
  document.getElementById(`nav-${tabId}`).classList.add('active');
  
  // Update panels visible states
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.remove('active');
  });
  document.getElementById(`panel-${tabId}`).classList.add('active');
  
  // Side effects
  if (tabId === 'chat') {
    scrollChatToBottom();
  }
}

// --- HEADER COMPONENT RENDER ---
function renderHeader() {
  const stackContainer = document.getElementById('headerAvatarStack');
  stackContainer.innerHTML = '';
  
  // Render stack backwards for visual overlap depth styling
  [...state.members].reverse().forEach(m => {
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'avatar-stack-item';
    avatarDiv.style.backgroundImage = `url(${m.avatar})`;
    avatarDiv.setAttribute('title', `${m.name}: ${m.status}`);
    stackContainer.appendChild(avatarDiv);
  });
  
  // Update Payer Dropdown inside Budget expense log form
  const payerDropdown = document.getElementById('exp-payer');
  payerDropdown.innerHTML = '';
  state.members.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m.name;
    opt.innerText = m.name;
    payerDropdown.appendChild(opt);
  });
}

// --- INTERACTIVE DYNAMIC ISLAND FEEDBACK ---
function setupDynamicIslandInteraction() {
  const island = document.getElementById('dynamicIsland');
  island.addEventListener('click', () => {
    // Quick pulse status animation
    island.style.width = '240px';
    island.innerHTML = `<span style="font-size:0.7rem; color:var(--accent-secondary); font-weight:600; animation:fade-slide-in 0.2s;">Group Synced 100% Live</span>`;
    
    setTimeout(() => {
      island.style.width = '110px';
      island.innerHTML = `
        <div class="dynamic-island-camera"></div>
        <div class="dynamic-island-sensor"></div>
      `;
    }, 2800);
  });
}

// --- TAB 1: AI & GROUP CHAT COMPONENT ENGINE ---
function switchChatMode(mode) {
  state.activeChatMode = mode;
  
  document.getElementById('chat-toggle-ai').classList.toggle('active', mode === 'ai');
  document.getElementById('chat-toggle-group').classList.toggle('active', mode === 'group');
  
  const inputField = document.getElementById('chatInputField');
  if (mode === 'group') {
    inputField.placeholder = "Message co-travelers (Sarah, Emma, Dad)...";
  } else {
    inputField.placeholder = "Ask AI to suggest flights, hotels...";
  }
  
  renderChat();
}

function renderChat() {
  const chatMessages = document.getElementById('chatMessages');
  chatMessages.innerHTML = '';
  
  const history = state.chat[state.activeChatMode];
  
  history.forEach(msg => {
    const msgContainer = document.createElement('div');
    const isUser = msg.sender === 'user';
    const isAssistant = msg.sender === 'assistant';
    
    msgContainer.className = `message ${isUser ? 'user' : (isAssistant ? 'ai' : 'group')}`;
    
    // Sender Label
    const senderSpan = document.createElement('span');
    senderSpan.className = 'msg-sender';
    senderSpan.innerText = isUser ? 'You' : msg.sender;
    msgContainer.appendChild(senderSpan);
    
    // Message bubble text content
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.innerHTML = msg.text;
    msgContainer.appendChild(bubble);
    
    // If the message has custom booking attachment recommendations
    if (msg.recommendationId) {
      const rec = state.recommendations[msg.recommendationId];
      if (rec) {
        const card = renderBookingCard(rec);
        msgContainer.appendChild(card);
      }
    }
    
    chatMessages.appendChild(msgContainer);
  });
  
  renderSuggestionPills();
  scrollChatToBottom();
  lucide.createIcons();
}

// Render dynamic interactive search recommendation cards
function renderBookingCard(rec) {
  const card = document.createElement('div');
  card.className = 'booking-card';
  
  card.innerHTML = `
    <div class="card-img-banner" style="background-image: url('${rec.banner}');">
      <div class="card-img-overlay"></div>
      <span class="card-badge">${rec.badge}</span>
    </div>
    <div class="card-info">
      <div class="card-title-row">
        <h4 class="card-title">${rec.title}</h4>
      </div>
      <div class="card-subtitle">${rec.subtitle}</div>
      <div class="card-meta-grid">
        ${rec.meta.map(m => `
          <div class="meta-item">
            <i data-lucide="${m.icon}" style="width:12px; height:12px;"></i>
            <span>${m.text}</span>
          </div>
        `).join('')}
      </div>
      <div class="card-footer-row">
        <div class="card-price-block">
          <span class="price-label">EST. SPLIT COST</span>
          <span class="price-value">$${rec.price.toFixed(2)}</span>
        </div>
        <button class="card-btn ${rec.isBooked ? 'booked' : ''}" 
                id="btn-${rec.id}" 
                onclick="handleBookRecommendation('${rec.id}')"
                ${rec.isBooked ? 'disabled' : ''}>
          ${rec.isBooked ? '<i data-lucide="check" style="width:14px; height:14px;"></i>Booked' : '<i data-lucide="bookmark" style="width:14px; height:14px;"></i>Book & Add'}
        </button>
      </div>
    </div>
  `;
  
  return card;
}

// Render context-aware suggested reply pills
function renderSuggestionPills() {
  const area = document.getElementById('suggestionArea');
  area.innerHTML = '';
  
  let pills = [];
  if (state.activeChatMode === 'ai') {
    pills = [
      '✈️ Find group flights to Tokyo',
      '🏨 Recommend highly rated hotel',
      '🗺️ Create 4-day itinerary',
      '💰 Check trip budget limit'
    ];
  } else {
    pills = [
      '👍 Sounds awesome!',
      '💳 Who paid for the tour deposit?',
      '🏎️ Shibuya Karting looks sick!',
      '🏨 Has everyone approved the hotel?'
    ];
  }
  
  pills.forEach(text => {
    const pill = document.createElement('button');
    pill.className = 'suggestion-pill';
    pill.innerText = text;
    pill.onclick = () => handleSuggestionClick(text);
    area.appendChild(pill);
  });
}

function scrollChatToBottom() {
  const container = document.getElementById('chatMessages');
  container.scrollTop = container.scrollHeight;
}

// --- USER INPUT & AI PLANNER SIMULATION ENGINE ---
function handleSuggestionClick(text) {
  // Clean emoji tags out of search fields
  const cleanText = text.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, "").trim();
  document.getElementById('chatInputField').value = cleanText;
  handleUserSendMessage();
}

function handleVoiceMock() {
  const input = document.getElementById('chatInputField');
  input.placeholder = "Listening family requests...";
  input.classList.add('glow');
  
  setTimeout(() => {
    input.value = "Show best hotel options under $1000";
    input.placeholder = "Ask AI to suggest flights, hotels...";
    input.classList.remove('glow');
  }, 1800);
}

function handleUserSendMessage() {
  const input = document.getElementById('chatInputField');
  const query = input.value.trim();
  if (!query) return;
  
  // Add User message
  state.chat[state.activeChatMode].push({
    sender: 'user',
    time: 'Just now',
    text: query,
    type: 'text'
  });
  
  input.value = '';
  renderChat();
  
  // Trigger responsive simulated responses
  if (state.activeChatMode === 'ai') {
    simulateAIResponse(query);
  } else {
    simulateGroupChatResponse(query);
  }
}

// Smart keyword AI response builder
function simulateAIResponse(query) {
  const chatMessages = document.getElementById('chatMessages');
  const q = query.toLowerCase();
  
  // Append temporary typing indicator
  const indicator = document.createElement('div');
  indicator.className = 'message ai';
  indicator.id = 'temp-indicator';
  indicator.innerHTML = `
    <span class="msg-sender">AI Agent</span>
    <div class="msg-bubble typing-indicator">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;
  chatMessages.appendChild(indicator);
  scrollChatToBottom();
  
  setTimeout(() => {
    // Remove indicator
    const temp = document.getElementById('temp-indicator');
    if (temp) temp.remove();
    
    let reply = {
      sender: 'assistant',
      time: 'Just now',
      text: '',
      type: 'text'
    };
    
    if (q.includes('flight') || q.includes('fly') || q.includes('plane') || q.includes('airline')) {
      reply.text = "I found a high-value group rate with **Japan Airlines**! Direct flights, excellent departure times, and checked baggage are included. You can book for the whole family right here:";
      reply.recommendationId = 'flights';
    } 
    else if (q.includes('hotel') || q.includes('stay') || q.includes('resort') || q.includes('lodging')) {
      reply.text = "Here is an amazing, family-friendly hotel perfectly situated in Shibuya! The Shibuya Stream Excel Hotel offers spectacular views and is located steps from key dining spots. Check details:";
      reply.recommendationId = 'hotels';
    } 
    else if (q.includes('itinerary') || q.includes('plan') || q.includes('schedule') || q.includes('day')) {
      reply.text = "Here is a proposed 4-Day group itinerary overview. I have structured it to balance historical touring with fun group actions:<br><br>🗓️ **Day 1: Arrival & Shibuya Crossing** (Free exploration)<br>🏯 **Day 2: Asakusa Historic Temple Guide** (Bookable in Itinerary Tab)<br>🛍️ **Day 3: Harajuku & Meiji Shrine**<br>🛫 **Day 4: Morning Souvenirs & Flight Home**<br><br>To customize or add events directly, navigate to the **Itinerary tab**!";
    } 
    else if (q.includes('budget') || q.includes('cost') || q.includes('money') || q.includes('price')) {
      const spent = calculateTotalSpent();
      const remaining = state.trip.budgetLimit - spent;
      reply.text = `Right now, the total group expenditures stand at **$${spent.toFixed(2)}** out of our **$${state.trip.budgetLimit.toFixed(2)}** collective limit.<br><br>We have **$${remaining.toFixed(2)}** remaining for discretionary activity booking!`;
    } 
    else if (q.includes('group') || q.includes('family') || q.includes('share') || q.includes('split')) {
      reply.text = "Every expense logged inside the **Budget Tracker** splits evenly among your 4 co-travelers automatically. You can toggle strategies if you are paying entirely yourself! I will also track settled items under *Group Split Settlement*.";
    } 
    else {
      reply.text = "I can definitely help with that! Tell me more about what you want to plan for our **Tokyo** trip—such as searching group flight rates, hotel options, or scheduling museum tickets.";
    }
    
    state.chat.ai.push(reply);
    renderChat();
    
  }, 1200);
}

// Simulated replies from group members
function simulateGroupChatResponse(query) {
  const chatMessages = document.getElementById('chatMessages');
  
  // Append temporary typing indicator
  const indicator = document.createElement('div');
  indicator.className = 'message group';
  indicator.id = 'temp-indicator';
  indicator.innerHTML = `
    <span class="msg-sender">Emma is typing...</span>
    <div class="msg-bubble typing-indicator">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;
  chatMessages.appendChild(indicator);
  scrollChatToBottom();
  
  setTimeout(() => {
    const temp = document.getElementById('temp-indicator');
    if (temp) temp.remove();
    
    const randomMember = state.members[Math.floor(Math.random() * (state.members.length - 1)) + 1]; // Avoid user
    const responses = [
      "Oooo that sounds perfect! Let's cast a vote on it.",
      "Just checked the timeline, looking good!",
      "I'm fine with whatever the group decides on the price.",
      "Awesome, I'll log my split share later tonight!",
      "Should we consult the AI agent to see if there are better group activities?"
    ];
    
    state.chat.group.push({
      sender: randomMember.name,
      time: 'Just now',
      text: responses[Math.floor(Math.random() * responses.length)],
      type: 'text'
    });
    
    renderChat();
  }, 1500);
}

// --- DYNAMIC SIMULATED BOOKING MECHANISM ---
function handleBookRecommendation(recId) {
  const rec = state.recommendations[recId];
  if (!rec || rec.isBooked) return;
  
  // Update State Booking
  rec.isBooked = true;
  
  // Add item to budget ledger
  state.expenses.push({
    id: `exp-${recId}`,
    title: rec.title,
    amount: rec.price,
    category: rec.category,
    payer: 'Liam (You)',
    split: 'equal'
  });
  
  // Add item to chronological itinerary
  if (rec.type === 'flight') {
    state.itinerary.push({
      id: `it-${recId}`,
      dayId: 1,
      time: '08:30 AM',
      title: rec.title,
      desc: 'NYC Depart ⇄ Tokyo Haneda Arrival. Locked group price.',
      icon: 'flight',
      cost: rec.price,
      isBooked: true
    });
  } else if (rec.type === 'hotel') {
    state.itinerary.push({
      id: `it-${recId}`,
      dayId: 1,
      time: '04:00 PM',
      title: `${rec.title} Check-in`,
      desc: 'Premium suite booking. Shared family card.',
      icon: 'hotel',
      cost: rec.price,
      isBooked: true
    });
  }
  
  // Trigger UI Re-renders
  renderChat();
  renderItinerary();
  renderBudget();
  
  // Flash synchronization feedback in the simulated header and live feed
  const syncWidget = document.getElementById('streamAlertText');
  syncWidget.innerText = `Liam booked ${rec.type} & auto-synced with group!`;
  
  const island = document.getElementById('dynamicIsland');
  island.style.width = '300px';
  island.innerHTML = `<span style="font-size:0.7rem; color:var(--accent-success); font-weight:700; animation:fade-slide-in 0.2s;">Syncing Booked ${rec.type.toUpperCase()}...</span>`;
  
  setTimeout(() => {
    island.style.width = '110px';
    island.innerHTML = `
      <div class="dynamic-island-camera"></div>
      <div class="dynamic-island-sensor"></div>
    `;
  }, 3500);
  
  // Simulate supportive comments inside Group Chat tab
  setTimeout(() => {
    state.chat.group.push({
      sender: 'Emma',
      time: 'Just now',
      text: `Woohoo! Flights are booked! Thanks for handling the deposit, Liam. Just checked the budget splitter—I owe you! 🙌`,
      type: 'text'
    });
    if (state.activeTab === 'chat' && state.activeChatMode === 'group') {
      renderChat();
    }
  }, 2500);
}

// --- TAB 2: VISUAL ITINERARY COMPONENT ---
function renderItinerary() {
  const container = document.getElementById('itineraryTimeline');
  container.innerHTML = '';
  
  if (state.itinerary.length === 0) {
    container.innerHTML = `
      <div class="empty-itinerary-state">
        <i data-lucide="compass" class="empty-state-icon"></i>
        <div class="empty-state-text">No activities scheduled yet. Ask AI Chat to plan something!</div>
        <button class="empty-state-btn" onclick="switchTab('chat')">Talk to AI Agent</button>
      </div>
    `;
    lucide.createIcons();
    return;
  }
  
  // Render Day-by-Day Outer containers
  state.trip.days.forEach(day => {
    const dayDiv = document.createElement('div');
    dayDiv.className = 'timeline-day';
    
    // Filter events for this day
    const dayEvents = state.itinerary.filter(e => e.dayId === day.id);
    
    dayDiv.innerHTML = `
      <div class="day-header">
        <div class="day-bullet"></div>
        <div>
          <h3 class="day-title">${day.name}</h3>
          <span class="day-subtitle">${day.date}</span>
        </div>
      </div>
      <div class="day-events" id="day-events-${day.id}">
        <!-- Event items will append -->
      </div>
    `;
    
    container.appendChild(dayDiv);
    
    const eventsContainer = document.getElementById(`day-events-${day.id}`);
    
    if (dayEvents.length === 0) {
      eventsContainer.innerHTML = `<span style="font-size:0.7rem; color:var(--text-muted); margin-left:12px; font-style:italic;">No events scheduled.</span>`;
    } else {
      // Sort events by time mock logic (flights first, then chronological)
      dayEvents.forEach(evt => {
        const item = document.createElement('div');
        item.className = 'timeline-event';
        
        let iconName = 'compass';
        if (evt.icon === 'flight') iconName = 'plane';
        if (evt.icon === 'hotel') iconName = 'hotel';
        if (evt.icon === 'activity') iconName = 'ticket';
        
        item.innerHTML = `
          <div class="event-icon-box ${evt.icon}">
            <i data-lucide="${iconName}"></i>
          </div>
          <div class="event-info">
            <span class="event-time">${evt.time}</span>
            <h4 class="event-name">${evt.title}</h4>
            <p class="event-desc">${evt.desc}</p>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
            ${evt.cost > 0 ? `<span class="event-meta">$${evt.cost.toFixed(2)}</span>` : '<span class="event-meta" style="color:var(--text-muted);">Free</span>'}
            <button class="delete-event-btn" onclick="handleDeleteItineraryEvent('${evt.id}')" title="Delete event">
              <i data-lucide="trash-2" style="width:12px; height:12px;"></i>
            </button>
          </div>
        `;
        
        eventsContainer.appendChild(item);
      });
    }
  });
  
  lucide.createIcons();
}

function handleDeleteItineraryEvent(evtId) {
  // Check if it's connected to booking recommendation cards
  if (evtId.includes('rec-flight-tokyo')) {
    state.recommendations.flights.isBooked = false;
  }
  if (evtId.includes('rec-hotel-shibuya')) {
    state.recommendations.hotels.isBooked = false;
  }
  
  // Filter out
  state.itinerary = state.itinerary.filter(e => e.id !== evtId);
  // Filter corresponding budget item
  state.expenses = state.expenses.filter(e => e.id !== `exp-${evtId.replace('it-', '')}`);
  
  renderItinerary();
  renderBudget();
  renderChat();
}

function handleManualItinerary(e) {
  e.preventDefault();
  
  const dayId = parseInt(document.getElementById('it-day').value);
  const time = document.getElementById('it-time').value.trim();
  const title = document.getElementById('it-title').value.trim();
  const cost = parseFloat(document.getElementById('it-cost').value) || 0.00;
  
  const newEvt = {
    id: `man-it-${Date.now()}`,
    dayId: dayId,
    time: time,
    title: title,
    desc: 'Manually logged custom activity.',
    icon: 'activity',
    cost: cost,
    isBooked: false
  };
  
  state.itinerary.push(newEvt);
  
  // If there's a cost, also log under budget splitter automatically
  if (cost > 0) {
    state.expenses.push({
      id: `exp-${newEvt.id}`,
      title: title,
      amount: cost,
      category: 'activities',
      payer: 'Liam (You)',
      split: 'equal'
    });
  }
  
  document.getElementById('manualItineraryForm').reset();
  document.getElementById('eventAddModal').close();
  
  renderItinerary();
  renderBudget();
}

// --- TAB 3: DYNAMIC BUDGET & EXPENSE SPLITTING ENGINE ---
function calculateTotalSpent() {
  return state.expenses.reduce((sum, exp) => sum + exp.amount, 0);
}

function renderBudget() {
  const spent = calculateTotalSpent();
  const limit = state.trip.budgetLimit;
  
  // Text views
  document.getElementById('budgetSpentText').innerText = `$${spent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  document.getElementById('budgetRemainingText').innerText = `Remaining: $${(limit - spent).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  
  const pct = Math.min((spent / limit) * 100, 100);
  document.getElementById('budgetPercentText').innerText = `${pct.toFixed(0)}% spent`;
  
  // Progress Bar Width & Dynamic Color Shift Feedback
  const bar = document.getElementById('budgetProgressBar');
  bar.style.width = `${pct}%`;
  
  bar.className = 'budget-progress-bar'; // reset class
  if (pct >= 90) {
    bar.classList.add('danger');
  } else if (pct >= 70) {
    bar.classList.add('warning');
  }
  
  // Render Category Specific totals
  const cats = { flights: 0, hotels: 0, dining: 0, activities: 0 };
  state.expenses.forEach(exp => {
    if (cats[exp.category] !== undefined) {
      cats[exp.category] += exp.amount;
    }
  });
  
  document.getElementById('cat-flights-spent').innerText = `$${cats.flights.toFixed(0)}`;
  document.getElementById('cat-hotels-spent').innerText = `$${cats.hotels.toFixed(0)}`;
  document.getElementById('cat-dining-spent').innerText = `$${cats.dining.toFixed(0)}`;
  document.getElementById('cat-activities-spent').innerText = `$${cats.activities.toFixed(0)}`;
  
  renderSplitLedger();
}

// Advanced split engine (calculates who paid what and outputs settlement debts)
function renderSplitLedger() {
  const ledger = document.getElementById('splitLedgerBox');
  ledger.innerHTML = '';
  
  const totalSpent = calculateTotalSpent();
  const numTravelers = state.members.length; // 4
  const equalShare = totalSpent / numTravelers;
  
  // 1. Calculate how much each member actually paid
  const paidMap = {};
  state.members.forEach(m => { paidMap[m.name] = 0; });
  
  state.expenses.forEach(exp => {
    if (exp.split === 'equal') {
      paidMap[exp.payer] += exp.amount;
    } else {
      // Split Strategy 'self' means paid entirely by self and not shared
      paidMap[exp.payer] += exp.amount; // keeps it in total expenditures, but no one owes
    }
  });
  
  // 2. Build details list
  state.members.forEach(member => {
    const totalPaid = paidMap[member.name] || 0;
    
    // Difference between what they paid vs what they should pay
    // positive: owed money, negative: owes money
    const balance = totalPaid - equalShare;
    
    const row = document.createElement('div');
    row.className = 'ledger-item';
    
    let statusClass = 'settled';
    let statusText = 'Settled up';
    let balanceText = '$0.00';
    
    if (balance > 0.01) {
      statusClass = 'owed';
      statusText = 'Owed';
      balanceText = `+$${balance.toFixed(2)}`;
    } else if (balance < -0.01) {
      statusClass = 'owes';
      statusText = 'Owes';
      balanceText = `-$${Math.abs(balance).toFixed(2)}`;
    }
    
    row.innerHTML = `
      <div class="ledger-user-info">
        <div class="ledger-avatar" style="background-image: url('${member.avatar}');"></div>
        <div>
          <div class="ledger-username">${member.name}</div>
          <div class="ledger-status-text">Paid total: $${totalPaid.toFixed(2)}</div>
        </div>
      </div>
      <div class="ledger-debt-details">
        <span class="debt-amount ${statusClass}">${balanceText}</span>
        <div style="font-size: 0.6rem; color:var(--text-muted);">${statusText}</div>
        ${balance < -0.01 && member.name === 'Liam (You)' ? `
          <button class="settle-btn" onclick="handleSettleUp()">Settle Up</button>
        ` : ''}
      </div>
    `;
    
    ledger.appendChild(row);
  });
}

function handleManualExpense(e) {
  e.preventDefault();
  
  const title = document.getElementById('exp-title').value.trim();
  const amount = parseFloat(document.getElementById('exp-amount').value) || 0;
  const category = document.getElementById('exp-category').value;
  const payer = document.getElementById('exp-payer').value;
  const split = document.getElementById('exp-split').value;
  
  state.expenses.push({
    id: `man-exp-${Date.now()}`,
    title: title,
    amount: amount,
    category: category,
    payer: payer,
    split: split
  });
  
  document.getElementById('expenseAddForm').reset();
  
  // Re-render
  renderBudget();
  
  // Update live stream widget
  const syncWidget = document.getElementById('streamAlertText');
  syncWidget.innerText = `${payer} logged expense: "${title}" ($${amount})`;
  
  // Trigger island pop
  const island = document.getElementById('dynamicIsland');
  island.style.width = '240px';
  island.innerHTML = `<span style="font-size:0.7rem; color:var(--accent-secondary); font-weight:600; animation:fade-slide-in 0.2s;">Expense Synced Successfully</span>`;
  
  setTimeout(() => {
    island.style.width = '110px';
    island.innerHTML = `
      <div class="dynamic-island-camera"></div>
      <div class="dynamic-island-sensor"></div>
    `;
  }, 2500);
}

function handleSettleUp() {
  // Clear the split debts by mocking a settle up payment
  const totalSpent = calculateTotalSpent();
  const equalShare = totalSpent / state.members.length;
  
  // Calculate how much Liam has paid
  const liamPaid = state.expenses.filter(e => e.payer === 'Liam (You)').reduce((sum, e) => sum + e.amount, 0);
  const oweAmount = equalShare - liamPaid;
  
  if (oweAmount <= 0) return;
  
  // Mock adding Liam payment to balance debts
  state.expenses.push({
    id: `settle-${Date.now()}`,
    title: 'Liam Settle Up Contribution',
    amount: oweAmount,
    category: 'activities', // generic
    payer: 'Liam (You)',
    split: 'self' // Paid fully by self to balance his ledger share
  });
  
  renderBudget();
  
  // Feedback
  const syncWidget = document.getElementById('streamAlertText');
  syncWidget.innerText = `Liam settled all splits outstanding debts!`;
  
  // Visual glow
  const bar = document.getElementById('budgetProgressBar');
  bar.style.boxShadow = '0 0 20px #10b981';
  setTimeout(() => {
    bar.style.boxShadow = '0 0 10px rgba(6, 182, 212, 0.3)';
  }, 2000);
}

// --- TAB 4: GROUP SYNC & COLLABORATIVE VOTING ---
function renderGroupSync() {
  // 1. Render Group co-traveler cards
  const grid = document.getElementById('memberStatusGrid');
  grid.innerHTML = '';
  
  state.members.forEach(member => {
    const card = document.createElement('div');
    card.className = 'member-status-card';
    
    card.innerHTML = `
      <div class="member-profile-block">
        <div class="member-avatar" style="background-image: url('${member.avatar}');">
          ${member.status.includes('Active') || member.status.includes('Reviewing') ? '<span class="member-active-badge"></span>' : ''}
        </div>
        <div>
          <div class="member-name">${member.name}</div>
          <div class="member-status-desc">${member.status}</div>
        </div>
      </div>
      <span class="member-badge ${member.badge}">${member.badge}</span>
    `;
    
    grid.appendChild(card);
  });
  
  // 2. Render Collaborative voting polls
  renderActivityPolls();
}

function renderActivityPolls() {
  const container = document.getElementById('activityPollBox');
  container.innerHTML = '';
  
  state.polls.forEach(poll => {
    const box = document.createElement('div');
    box.className = 'poll-card';
    
    box.innerHTML = `
      <div class="poll-question" style="margin-bottom:8px;">${poll.question}</div>
      <div class="poll-meta-row" style="margin-bottom:12px;">
        <span>Total Votes Cast: ${poll.totalVotes}</span>
        <span style="color:var(--accent-primary);">Live Sync Active</span>
      </div>
      <div class="poll-option-list">
        ${poll.options.map(opt => {
          const isUserVoted = opt.voters.includes('Liam (You)');
          const pct = poll.totalVotes > 0 ? (opt.votes / poll.totalVotes) * 100 : 0;
          
          return `
            <button class="poll-option-button ${isUserVoted ? 'voted' : ''}" onclick="handleCastVote('${poll.id}', '${opt.id}')">
              <div class="poll-option-bg" style="width: ${pct}%;"></div>
              <div class="poll-option-content">
                <span class="poll-option-label">
                  ${isUserVoted ? '<i data-lucide="check" style="width:14px; height:14px; color:var(--accent-primary);"></i>' : ''}
                  ${opt.label}
                </span>
                <span class="poll-option-votes">${pct.toFixed(0)}% (${opt.votes})</span>
              </div>
              ${opt.voters.length > 0 ? `
                <div class="poll-option-voters">
                  Voted: ${opt.voters.join(', ')}
                </div>
              ` : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;
    
    container.appendChild(box);
  });
  
  lucide.createIcons();
}

function handleCastVote(pollId, optionId) {
  const poll = state.polls.find(p => p.id === pollId);
  if (!poll) return;
  
  // Check if user has already voted for this option to toggle it, or change vote
  poll.options.forEach(opt => {
    const idx = opt.voters.indexOf('Liam (You)');
    if (idx !== -1) {
      opt.voters.splice(idx, 1);
      opt.votes = Math.max(0, opt.votes - 1);
      poll.totalVotes = Math.max(0, poll.totalVotes - 1);
    }
  });
  
  const opt = poll.options.find(o => o.id === optionId);
  if (opt) {
    opt.voters.push('Liam (You)');
    opt.votes += 1;
    poll.totalVotes += 1;
  }
  
  renderActivityPolls();
  
  // Simulated real-time interaction feedback
  const syncWidget = document.getElementById('streamAlertText');
  syncWidget.innerText = `You voted on: ${opt.label}`;
  
  // Simulate Sophia or Emma changing their vote in response to Liam in 1.8 seconds!
  setTimeout(() => {
    const emmaOpt = poll.options.find(o => o.id === 'opt-2'); // privately sushi
    if (emmaOpt && !emmaOpt.voters.includes('Emma')) {
      emmaOpt.voters.push('Emma');
      emmaOpt.votes += 1;
      poll.totalVotes += 1;
      renderActivityPolls();
      syncWidget.innerText = `Emma voted on: Private Sushi Making Workshop 🍣`;
    }
  }, 1800);
}
