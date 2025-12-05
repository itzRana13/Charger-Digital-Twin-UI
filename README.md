# Zynetic Charger Digital Twin — Frontend Assignment

A modern, responsive React application for monitoring and managing EV charger status with real-time data visualization, diagnostics, and live notifications.

## 🌐 Live Demo

**Live Application**: [https://zynetic-7rwrqfmwx-itzrana13s-projects.vercel.app](https://zynetic-7rwrqfmwx-itzrana13s-projects.vercel.app)

The application is deployed on Vercel and accessible via the link above.

## 🚀 How to Run the Project

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager

### Installation & Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Open in browser**
   - The app will be available at `http://localhost:5173` (or the port shown in terminal)
   - The Vite dev server supports hot module replacement for instant updates

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🏗️ Design & Architecture Approach

### Architecture Overview

The application follows a **component-based architecture** with clear separation of concerns:

```
src/
├── components/          # UI components (presentation layer)
│   ├── LeftPanel.tsx   # Digital twin visualization
│   ├── MiddlePanel.tsx # Real-time metrics & diagnostics
│   ├── RightPanel.tsx  # Live notifications feed
│   └── InfoPanel.tsx   # Charger information & details
├── hooks/              # Custom React hooks (business logic)
│   ├── useChargerStatus.ts
│   ├── useNotifications.ts
│   └── useDiagnostics.ts
├── mocks/              # Mock API layer (data layer)
│   └── api.ts
└── assets/             # Static assets (SVG icons, images)
```

### Key Design Decisions

#### 1. **Component Structure**

- **Panel-based Layout**: Three main panels (Left, Middle, Right) for clear information hierarchy
- **Reusable Sub-components**: Internal components like `Door`, `MeterBar`, `TempColumn`, `GunStatus` for maintainability
- **Single Responsibility**: Each component handles one specific UI concern

#### 2. **State Management Pattern**

- **Custom Hooks**: Business logic encapsulated in reusable hooks (`useChargerStatus`, `useNotifications`, `useDiagnostics`)
- **Local State**: Component-level state for UI interactions (tabs, mobile menu)
- **Polling Strategy**: Automatic data refresh every 5-7 seconds for real-time updates
- **Cleanup**: Proper interval cleanup to prevent memory leaks

#### 3. **Responsive Design Strategy**

- **Mobile-First Approach**: Base styles target mobile, enhanced for larger screens
- **Breakpoint System**:
  - `xs`: 375px+ (extra small phones)
  - `sm`: 640px+ (large phones)
  - `md`: 768px+ (tablets)
  - `lg`: 1024px+ (desktops)
  - `xl`: 1280px+ (large desktops)
- **Progressive Enhancement**: Features gracefully enhance as screen size increases
- **Touch-Friendly**: Minimum 44px touch targets for mobile interactions

#### 4. **Styling Approach**

- **TailwindCSS**: Utility-first CSS for rapid development and consistency
- **Design Tokens**: Custom color palette matching dark theme requirements
- **Responsive Utilities**: Consistent spacing, typography, and layout scaling
- **Custom Scrollbars**: Hidden scrollbars with maintained functionality

#### 5. **Data Flow**

```
API Layer (mocks/api.ts)
    ↓
Custom Hooks (hooks/*.ts)
    ↓
Components (components/*.tsx)
    ↓
UI Rendering
```

### Component Responsibilities

- **App.tsx**: Main layout, navigation, routing between Info and Digital Twin views
- **LeftPanel**: Digital twin visualization with navigation controls
- **MiddlePanel**: Real-time metrics (MCB, temperature, doors, gun status, diagnostics)
- **RightPanel**: Live notifications feed with scrollable list
- **InfoPanel**: Comprehensive charger information, connectivity, and alerts

### Performance Considerations

- **Polling Intervals**: Optimized refresh rates (5s for status, 7s for notifications)
- **Component Memoization**: Potential for React.memo on static sub-components
- **Lazy Loading**: Assets loaded on-demand
- **Efficient Re-renders**: State updates scoped to necessary components

## ⏱️ Time Spent

**Total Development Time**: ~8-10 hours

Breakdown:

- **Initial Setup & Structure**: 1 hour
- **Component Development**: 3-4 hours
  - LeftPanel: 30 minutes
  - MiddlePanel: 2 hours (complex metrics layout)
  - RightPanel: 45 minutes
  - InfoPanel: 1 hour
- **API Integration & Hooks**: 1.5 hours
- **Responsive Design Implementation**: 2-3 hours
  - Mobile breakpoints
  - Tablet optimization
  - Touch-friendly interactions
  - Mobile menu implementation
- **Styling & Polish**: 1 hour
- **Testing & Refinement**: 1 hour

## 📋 Assumptions

### Technical Assumptions

1. **API Structure**: Mock API functions match the expected backend schema

   - Status endpoint returns power data as `{ l1, l2, l3 }` in kW
   - Notifications include `type`, `message`, and `time` fields
   - Diagnostics endpoint is a simple POST that returns success status

2. **Data Refresh**:

   - Real-time updates via polling (5-7 second intervals)
   - No WebSocket implementation assumed
   - Status data updates automatically without user interaction

3. **Charger ID**:

   - Hardcoded charger ID `'zx200'` for demonstration
   - In production, this would come from routing or context

4. **Error Handling**:

   - Basic error handling in hooks (mounted checks)
   - No explicit error UI states implemented (would show loading/empty states)
   - API failures would need additional error boundaries

5. **Loading States**:
   - Initial load shows empty/null states
   - No explicit loading spinners (data loads quickly from mocks)
   - In production, would add skeleton loaders or spinners

### Design Assumptions

1. **Color Scheme**:

   - Dark theme with specific color palette from requirements
   - Status indicators: Green (#7CFC6B) for OK, Red for errors, Yellow (#F6B000) for warnings

2. **Icon Assets**:

   - SVG icons provided in assets folder
   - Icons are imported as static assets (not icon libraries)
   - All icons are present and properly sized

3. **Responsive Behavior**:

   - Mobile menu required for sidebar navigation
   - Three-column layout collapses to single column on mobile
   - Tablet view uses two-column layout where appropriate

4. **User Interactions**:

   - Tab navigation for switching between Info and Digital Twin views
   - Diagnostic scan button triggers async operation
   - Notifications are read-only (no actions implemented)

5. **Data Display**:
   - Temperature in Celsius
   - Power in kW
   - Time format: `DD/MM/YYYY | HH:MM:SS`
   - Status values: "online"/"offline", "Good"/"Poor" health

### Feature Assumptions

1. **Empty States**:

   - Empty notifications list shows "No notifications" message
   - Missing data shows "N/A" or "Unknown" fallbacks

2. **Real-time Updates**:

   - Data refreshes automatically without page reload
   - No manual refresh button needed

3. **Diagnostics**:

   - Single scan operation (no cancel/resume)
   - Button disabled during scan operation
   - 2-second cooldown after completion

4. **Navigation**:
   - Breadcrumb navigation for context
   - Back button functionality (UI only, no routing)
   - Tab persistence during session

## 🛠️ Tech Stack

- **React 18.2** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS 3.4** - Utility-first CSS framework
- **PostCSS** - CSS processing

## 📁 Project Structure

```
zynetic/
├── src/
│   ├── components/      # React components
│   ├── hooks/          # Custom React hooks
│   ├── mocks/          # Mock API functions
│   ├── assets/         # SVG icons and images
│   ├── App.tsx         # Main application component
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── index.html         # HTML template
├── package.json       # Dependencies and scripts
├── tailwind.config.cjs # Tailwind configuration
├── tsconfig.json      # TypeScript configuration
└── vite.config.ts     # Vite configuration
```

## ✨ Features

- ✅ Real-time charger status monitoring
- ✅ Digital twin visualization
- ✅ Live notifications feed
- ✅ Diagnostics scan functionality
- ✅ Comprehensive charger information panel
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Dark theme UI
- ✅ Touch-friendly mobile interface
- ✅ Automatic data polling
- ✅ Tab-based navigation

## 🎨 UI/UX Highlights

- **Responsive Grid Layout**: Adapts from 1 column (mobile) to 3 columns (desktop)
- **Mobile Menu**: Hamburger menu with overlay for sidebar access
- **Smooth Transitions**: Hover effects and state transitions
- **Accessible**: Proper ARIA labels and semantic HTML
- **Scrollable Content**: Custom scrollbars for notifications and panels
- **Status Indicators**: Color-coded status dots and badges
- **Typography Scale**: Responsive text sizing across breakpoints

## 🔄 Next Steps / Future Enhancements

- [x] Deploy to Vercel (✅ [Live Demo](https://zynetic-7rwrqfmwx-itzrana13s-projects.vercel.app))
- [ ] Add explicit loading states with skeleton loaders
- [ ] Implement error boundaries and error UI states
- [ ] Add WebSocket support for real-time updates
- [ ] Implement routing (React Router) for multiple chargers
- [ ] Add unit tests for hooks and components
- [ ] Add E2E tests for critical user flows
- [ ] Implement authentication and authorization
- [ ] Add data export functionality
- [ ] Implement notification filtering and search
- [ ] Add historical data visualization (charts/graphs)

## 📝 Notes

- Mock API functions simulate network delays (200-500ms)
- All icons are SVG assets imported as static files
- The application is optimized for modern browsers
- Production build is optimized and minified via Vite

---

**Built with ❤️ for Zynetic**
