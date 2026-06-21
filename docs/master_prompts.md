# StackPlus PeopleOS - Master UI & Builder Prompts

Use the prompts below in external AI UI Builders (such as **v0.dev**, **Lovable.dev**, **Bolt.new**, or **Figma AI**) to generate pixel-perfect, interactive frontend components matching the design system and screen maps.

---

## 1. THE FOUNDATION PROMPT (Inject this first in any builder session)

```text
Initialize a modern, premium SaaS frontend structure for "StackPlus PeopleOS" (an AI-Powered Workforce Operating System).
Follow these strict design guidelines:
- Theme: Default is Light Mode with a sleek Zinc/Slate background (#F8FAFC) and high-contrast elements. Dark mode uses deep colors (#09090B).
- Colors: Primary is Indigo (#6366F1), Secondary is Purple (#8B5CF6), Accent is Cyan (#06B6D4), borders are Slate (#E2E8F0).
- Typography: Use Outfit font for headings, Inter font for UI body text and metrics.
- Component Style: Border radius of 16px (1rem) for card containers, 12px (0.75rem) for form inputs and buttons. Soft drop shadows with a subtle indigo glow.
- Animations: Hover transitions should be smooth (200ms ease-in-out), active states scale down by 2% (transform: scale(0.98)). Use skeleton loaders for loading indicators.
- Icons: Use lucide-react exclusively.
- Layout: Top bar showing notifications, user profile, and active company tenant. Left-aligned collapsible sidebar featuring navigation items.
- Responsiveness: Designed mobile-friendly. Avoid horizontal scrollbars, wrap data grids into lists on small screens.
```

---

## 2. THE DASHBOARD PROMPT (For generating `DSH-01` & `DSH-03`)

```text
Create the HR Executive Dashboard page for "StackPlus PeopleOS" using React, Lucide Icons, and Tailwind CSS.
The layout must include:
1. Header: Page title "Workforce Overview", calendar selector, and "Ask AI" float button.
2. KPI Stats Row (4 Cards, 16px radius, soft drop shadows):
   - Active Headcount (Value: 342, Sparkline chart indicating +12% this month).
   - Daily Attendance Rate (Value: 96.4%, Trend indicator: "+1.2% vs yesterday" in green).
   - Pending Leave Requests (Value: 8 requests, Indigo alert indicator).
   - Scheduled Meetings Today (Value: 14 sessions, icon helper).
3. Main Grid (Two Column Layout):
   - Left Column: "Workforce Status Map" showing a live-updated table/list of employees who checked in, checked out, are late (showing red dot and time late), or WFH.
   - Right Column: "Leave Calendar Tracker" showing a timeline view of who is currently out and "Meetings Summary Panel" with action items.
4. Floating Action: A premium glassmorphic chat widget in the bottom-right corner representing the "PeopleOS AI Assistant" that expands when clicked.
Make the layout highly responsive, transitioning from 2 columns on desktop to a single-stack on mobile, and implement smooth hover transitions.
```

---

## 3. THE ATTENDANCE & BIOMETRIC CHECK-IN PROMPT (For generating `ATT-02` & `M-ATT-01`)

```text
Create an interactive "Attendance Check-In Portal" screen. It should simulate both Web geofencing and Mobile Face Recognition.
Implement the following UI areas:
1. Split-pane layout:
   - Left Side (Web Check-In / Map panel): Integrate a simulated interactive map (using SVG or clean UI design representing leaflet/mapbox) showing a dotted circular geofence boundary (radius 200m). Mark user's current location with a glowing pulsing blue pin inside the fence.
   - Right Side (Biometric Verification / Camera frame): Simulate a mobile-like camera view frame with rounded corners. Overlay a thin neon-green face scanning reticle. Add a toggle button "Liveness Check Test" that shows guide instructions (e.g. "Blink your eyes", "Smile").
2. Check-In Action: A large, pulsing indigo button labeled "Verify & Check In" that triggers an animation showing face match progress (0 to 100%) and a checkmark success state.
3. Summary Stats Card: Present check-in time, current geofence status ("Within Geofence: Sudirman HQ" with green dot), and device verification metrics.
Use clean layouts, nice CSS gradients for scanning indicators, and smooth animation transitions.
```

---

## 4. THE LEAVE HUB & WORKFLOW PROMPT (For generating `LEV-01` & `LEV-02`)

```text
Create the "Leave Management Hub" panel. It handles submitting requests and viewing leave schedules.
Components to build:
1. Top Section: Leave balance pills (e.g., Annual Leave: "12 / 14 Days Remaining", Sick Leave: "5 / 5 Days", Maternity: "90 Days").
2. "Request Leave" Floating Button: Clicking it opens a slide-over modal containing:
   - Leave Type selector (Dropdown).
   - Date range selector (Interactive start/end fields with calendar modal trigger).
   - Reason input field.
   - Document upload area (drag-and-drop file uploader styled nicely).
   - Cost/balance calculator (simulates subtracting requested dates from balance).
3. "Pending Approvals" Feed: List of pending request cards for managers with "Approve" (green button) and "Reject" (red outline button) triggers.
4. "Leave Calendar Grid": A monthly grid layout displaying color-coded lines indicating overlapping employee vacations (Linear timeline style).
Ensure all elements are styled matching the Inter font and Indigo accents.
```

---

## 5. THE AI ASSISTANT & POLICY CHAT PROMPT (For generating `AI-01` & `AI-02`)

```text
Create the "AI HR Assistant Workspace" for StackPlus PeopleOS.
Interface features to implement:
1. Split Pane Setup:
   - Left Pane (Knowledge Base RAG): A drag-and-drop upload zone for company PDF manuals, handbooks, and policies. Below it, show a listing of processed documents with status indicators ("Indexed", "Vectorized", "Parsing") and file size labels.
   - Right Pane (Conversational Chatbot): A scrollable messaging thread area.
2. Chat Bubble Styling:
   - User messages: Clean indigo bubbles right-aligned with avatar.
   - AI messages: Off-white/dark-zinc bubbles left-aligned with a customized purple gradient sparkles icon. Markdown support (bullet points, italicized text, bold text) and structured table cards.
3. Message Input bar: A bottom input field with a microphone icon for voice inputs and an attach file icon.
4. Query Suggestions: A horizontal row of clickable prompt pills above the input box (e.g., "Who is on leave today?", "Export march attendance", "What is the holiday policy?").
Simulate an AI typing stream indicator when a message is submitted.
```
