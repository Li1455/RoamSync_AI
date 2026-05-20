# RoamSync AI

**RoamSync AI**, a mobile-first single-page web application. It features a fully interactive AI travel assistant, a day-by-day collaborative timeline planner, a shared budget splitter, and cooperative voting polls.

---

## 🌟 Visual Showcase & Key Features

### 1. Simulated Mobile Viewport
- **Aesthetic Device Frame**: When viewed on desktop displays, a dark glassmorphic phone frame mockup with an interactive *Dynamic Island* houses the application, giving a premium native feeling.
- **Fluid Desktop-to-Mobile Responsive Scaling**: On smaller screens, the frame seamlessly collapses to a full-viewport mobile layout, ready for simulated on-the-go family travel.
- **Vibrant Ambient Glows**: Custom keyframed radial backgrounds float and adjust to emphasize depth.

### 2. Conversational Hub (AI Agent & Group Chat)
- **AI Travel Assistant Mode**: Users can type queries or select context suggestion pills. The smart parser automatically processes requests regarding:
  - *Flights*: Recommends a group travel package card with live Ana Airlines details.
  - *Hotels*: Renders an Excel Hotel suite recommendation card with ratings and pricing.
  - *Itinerary*: Auto-summarizes a suggested 4-day plan.
  - *Budget*: Prints accurate, dynamic balance calculations.
- **Interactive Booking Integration**: Clicking "Book & Add" inside recommendation cards updates the state globally—instantly adding it to both the shared budget ledger and chronological timeline.
- **Live Group Chat Simulation**: Switch tabs to chat with simulated family members (Emma, Dad, Sophia). Logging manual expenses or bookings triggers live chat reactions and feedback.

### 3. Chronological Family Itinerary
- **Day-by-Day Timeline**: Organize flights, hotels, and custom sightseeing events on a clear chronological timeline.
- **Custom Event Modal**: A modal form lets co-travelers add custom tours or ticket bookings directly to specific travel days, with manual cost parameters.
- **Dynamic Deletion**: Remove planned events instantly, restoring flight and hotel booking recommendations in the chat.

### 4. Live Budget Tracker & Split Bill Engine
- **Vibrant Status Indicator**: Displays expenditure vs. a $4,500 limit. The progress bar transitions dynamically:
  - **Emerald Green**: `< 70%` spent.
  - **Amber Orange**: `70% - 90%` spent.
  - **Coral Red**: `> 90%` spent.
- **Split Bill Repayments Ledger**: Employs a simulated ledger to calculate debts in real-time. Highlights exactly who is settled, who is owed, and who owes money.
- **Settle Up Action**: Clicking "Settle Up" simulates transferring a balancing payment, updating splits immediately.
- **Log Shared Expense Form**: Add dining bills, cab fares, or tickets. Select who paid and define split strategies.

### 5. Group Sync & Voting Polls
- **Collaborative Polls**: Vote on family activities (e.g. Go-Karting vs. Sushi Class). Voting updates live percentages and prompts simulated family members to cast or adjust their votes dynamically.
- **Co-Traveler Roster**: Review member statuses ("Reviewing Flights", "Active Now") and assigned permission roles.

---

## 📂 Project Architecture

We created the following folder structure inside your scratch project:
- [index.html] - Structured, SEO-friendly HTML5 viewport layout.
- [styles.css] - Global premium design system (colors, glassmorphism filters, scrollbars, dynamic layouts, and animations).
- [app.js] - Interactive coordinator, client state database, and AI parsing engine.

---

## 🚀 How to View & Interact

Since this app is built with **zero compilation requirements and zero external server dependencies**, you can run it immediately without installing node or running terminal servers.

1. Open your File Explorer and navigate to:
2. Double-click [index.html] (or right-click and choose **Open with...** -> **Google Chrome** / **Microsoft Edge** / **Firefox**).
3. **Experience it Live!**
   - Type *“flights”* or *“hotels”* in the AI Agent chat, then click **Book & Add** on the cards.
   - Switch to the **Budget** and **Itinerary** tabs to see the expenses and event cards auto-synchronize in real-time.
   - Switch to the **Group Sync** tab, cast a vote in the activity poll, and watch other family members interact.
