# StackPlus PeopleOS - Design System Specification v1.0

This design system defines the visual guidelines, typography, colors, layout rules, and component specifications to ensure a premium, modern, and cohesive user experience across the **StackPlus PeopleOS** responsive Web App and Mobile App.

---

## 1. DESIGN PRINCIPLES

1. **Aesthetics & Premium feel**: Avoid basic styles. Use subtle gradients, high-contrast borders, custom shadows, and glassmorphism.
2. **Readability & Information Density**: Information should be clean, readable, and structured. Important actions should be reachable within 3 clicks.
3. **Responsive & Fluidity**: Layouts adapt dynamically from widescreen desktops down to mobile devices.
4. **Motion & Feedback**: Micro-interactions, smooth hover transitions (200ms ease-in-out), and skeleton loaders are mandatory for a premium user experience.

---

## 2. COLOR PALETTE

StackPlus PeopleOS uses a cohesive dark-and-light-mode palette built around deep indigos, glowing purples, and high-tech cyan accents.

### Light Theme (Core Colors)
- **Primary (Indigo)**: `#6366F1` (Indigo-500)
- **Secondary (Purple)**: `#8B5CF6` (Violet-500)
- **Accent (Cyan)**: `#06B6D4` (Cyan-500)
- **Success (Emerald)**: `#10B981` (Emerald-500)
- **Warning (Amber)**: `#F59E0B` (Amber-500)
- **Danger (Rose)**: `#F43F5E` (Rose-500)
- **Background (Main)**: `#F8FAFC` (Slate-50)
- **Background (Surface)**: `#FFFFFF` (White)
- **Text (Primary)**: `#0F172A` (Slate-900)
- **Text (Secondary)**: `#475569` (Slate-600)
- **Text (Muted)**: `#94A3B8` (Slate-400)
- **Border**: `#E2E8F0` (Slate-200)

### Dark Theme (Core Colors)
- **Primary (Indigo)**: `#818CF8` (Indigo-400)
- **Secondary (Purple)**: `#A78BFA` (Violet-400)
- **Accent (Cyan)**: `#22D3EE` (Cyan-400)
- **Success (Emerald)**: `#34D399` (Emerald-400)
- **Warning (Amber)**: `#FBBF24` (Amber-400)
- **Danger (Rose)**: `#FB7185` (Rose-400)
- **Background (Main)**: `#09090B` (Zinc-950)
- **Background (Surface)**: `#18181B` (Zinc-900)
- **Text (Primary)**: `#FAFAFA` (Zinc-50)
- **Text (Secondary)**: `#A1A1AA` (Zinc-400)
- **Text (Muted)**: `#52525B` (Zinc-600)
- **Border**: `#27272A` (Zinc-800)

---

## 3. TYPOGRAPHY

We use **Inter** (for UI components, metrics, and labels) and **Outfit** (for headings, marketing elements, and dashboard KPIs).

| Element | Font Family | Size | Weight | Line Height | Case/Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **H1 (Page Title)** | Outfit | 30px (`1.875rem`) | Bold (700) | `2.25rem` | Standard |
| **H2 (Section Header)** | Outfit | 24px (`1.5rem`) | SemiBold (600) | `2rem` | Standard |
| **H3 (Widget Title)** | Outfit | 20px (`1.25rem`) | SemiBold (600) | `1.75rem` | Standard |
| **Subheading** | Inter | 16px (`1rem`) | Medium (500) | `1.5rem` | Standard |
| **Body (Main)** | Inter | 14px (`0.875rem`) | Regular (400) | `1.25rem` | Standard |
| **Body (Small)** | Inter | 12px (`0.75rem`) | Regular (400) | `1rem` | Standard |
| **Label / Button** | Inter | 14px (`0.875rem`) | SemiBold (600) | `1.25rem` | Tracking +0.02em |
| **Badge / Caption** | Inter | 11px (`0.6875rem`)| Bold (700) | `0.875rem` | Uppercase, Tracking +0.05em |

---

## 4. LAYOUT & SPACING GRID

Based on an **8px base grid** system. Margins and padding should strictly follow standard increments:

- **$spacing-1**: `4px`
- **$spacing-2**: `8px` (XS)
- **$spacing-3**: `12px` (SM)
- **$spacing-4**: `16px` (MD) - standard padding for cards & lists
- **$spacing-6**: `24px` (LG) - padding for page containers
- **$spacing-8**: `32px` (XL)
- **$spacing-12**: `48px` (XXL)
- **$spacing-16**: `64px` (XXXL)

---

## 5. SHADOWS, BORDERS & CORNER RADII

We avoid harsh borders and simple shadows to achieve a highly polished "glassmorphism" SaaS aesthetic.

- **Corner Radii**:
  - `16px` (`1rem`) - Dashboard Cards, Modals, Popovers.
  - `12px` (`0.75rem`) - Navigation items, Input boxes, Buttons.
  - `8px` (`0.5rem`) - Badges, Tooltips, Avatars, Checkboxes.
- **Shadows (Light Mode)**:
  - **Soft Elevation**: `0px 4px 20px -2px rgba(99, 102, 241, 0.05)` (Subtle Indigo glow)
  - **Medium Elevation (Modals/Dropdowns)**: `0px 10px 30px -4px rgba(0, 0, 0, 0.08)`
- **Shadows (Dark Mode)**:
  - **Soft Elevation**: `0px 4px 20px -2px rgba(0, 0, 0, 0.4)`
  - **Medium Elevation**: `0px 10px 30px -4px rgba(0, 0, 0, 0.6)`
- **Borders**:
  - Standard light border: `1px solid var(--border)`
  - Dark mode glass accent: `1px solid rgba(255, 255, 255, 0.05)`
  - Glow border (active): `1px solid var(--primary)` with `box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15)`

---

## 6. CORE COMPONENT SPECIFICATIONS

### 6.1 Buttons
- **Primary**: Full background (`#6366F1`), white text. Transition state: darkens slightly on hover, active state shrinks by 2% (`transform: scale(0.98)`).
- **Secondary**: Transparent background, outline border, slate text. Background shifts to light slate on hover.
- **Glass/AI Button**: Blur backdrop, gradient border (`indigo` to `purple`), glowing hover effect.

### 6.2 Forms & Input Fields
- Floating labels or clean, persistent top labels.
- Padding: `12px` top/bottom, `16px` left/right.
- Focus state: Border transitions to `#6366F1` with an outer ring glow (`0px 0px 0px 4px rgba(99, 102, 241, 0.15)`).

### 6.3 KPI Cards
- White/dark-zinc background.
- Border radius `16px`.
- Left-aligned metrics in `Outfit` (bold, large font).
- Sparkline charts or percentage-badge trend indicator (green for positive growth, red for negative).

### 6.4 Navbars & Sidebars
- **Web Sidebar**: Collapsible, left-aligned, semi-transparent background with `backdrop-filter: blur(12px)`. Active state uses a gradient pill backplate with white icon and bold text.
- **Mobile Navbar**: Bottom tab bar with safe areas. Floating center check-in button (colored primary indigo) with animated glow ring.

### 6.5 AI Assistant Dialog Components
- Message bubbles:
  - User: Indigo background, white text, right-aligned.
  - Assistant: White/Slate background, left-aligned, custom sparkle icon prefix, code snippet renderer.
- Quick prompts: Pill-shaped buttons at the bottom of the chat interface for standard queries (e.g. *"Who is on leave today?"*).

---

## 7. MOBILE APP SPECIFICS

1. **Touch Targets**: Minimum interactive size is `44px x 44px`.
2. **Gesture Actions**: Swipe right to approve requests, swipe left to reject in the HR dashboard lists.
3. **Bottom Sheets**: Used instead of full-screen modals for detail views, action sheets, and configurations to feel native.
4. **Offline Indicators**: A floating banner appears when network connectivity is lost, indicating that face attendance attempts will queue offline.
