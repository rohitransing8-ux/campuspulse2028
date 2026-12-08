# CampusPulse

**CampusPulse** is a modern, responsive **Smart Campus Management System** built with React, TypeScript, Vite, and Tailwind CSS. It combines a campus-operations landing showcase with an interactive Student Portal, Admin Triage Console, and Campus Announcements board powered by browser `localStorage`.

---

## Problem Statement

College and university campuses often rely on fragmented communication channels—scattered spreadsheets, emails, and informal chat groups—to report maintenance issues, track facility repairs, and circulate campus updates. As a result:

- Students lack visibility into whether reported classroom, lab, hostel, or IT issues are being addressed.
- Administrators and facilities teams struggle to triage urgent safety or infrastructure disruptions ahead of routine requests.
- Important academic circulars and maintenance notices get buried across disconnected channels.

**CampusPulse** addresses this by providing a unified interface where students can submit and track complaints with transparent priority routing, administrators can triage and resolve issues from a central dashboard, and campus-wide announcements stay organized in one place.

---

## Features

### 1. CampusPulse Overview & Live Preview
- Responsive hero and interactive **CampusPulse Control Center** preview with **Admin**, **Faculty**, and **Student** views.
- Displays live pending/resolved complaint counts and recent announcements synced with the active workspace.
- Platform modules overview and **Department Pulse Monitor** section.

### 2. Student Dashboard (`Student Portal`)
- **Complaint Submission Form:** Submit issues with Title, Category (`Electricity`, `Water`, `Wi-Fi`, `Classroom`, `Laboratory`, `Washroom`, `Cleaning`, `Other`), Campus Location (with quick-fill presets), and Description.
- **Automatic Priority Assignment:** Evaluates both category and urgency/safety keywords in the description (such as `"spark"`, `"no power"`, `"leak"`, or `"down"`) to assign `Critical`, `High`, `Medium`, or `Low` priority with a live preview and explanation before submission.
- **Complaint Tracking:** Search submitted complaints by tracking ID (e.g., `CP-1041`), title, or location, filter by status, and inspect a 4-step progress tracker (`Submitted` → `Under Review` → `In Progress` → `Resolved`).

### 3. Admin Dashboard (`Admin Console`)
- **Operations KPIs:** Live counts for **Total**, **Pending** (`Submitted` / `Under Review`), **In-Progress**, and **Resolved** complaints.
- **Search & Multi-Filter Triage:** Search across all complaints and filter simultaneously by status, category, and priority.
- **Live Status Management:** Update any complaint status across `Submitted`, `Under Review`, `In Progress`, and `Resolved`, immediately reflecting in the Student tracker.
- **Announcement Publishing:** Publish new campus circulars directly from the Admin Console.

### 4. Campus Announcements
- Browse announcements with date, author, and category badges (`Academic`, `Events`, `Operations`, `Maintenance`, `Emergency`).
- Filter announcements by category or keyword search, and publish new notices in demo admin mode.

### 5. Local Persistence & UX States
- **Client-Side Persistence:** Complaints and announcements persist across browser refreshes via `localStorage` (`campuspulse_complaints_v1` and `campuspulse_announcements_v1`).
- **Pre-Seeded Sample Data & Reset:** Loads realistic initial complaints and notices on first visit, with a **Reset Demo Data** button in the top demo banner.
- **Responsive & Accessible States:** Includes form validation alerts, submission loading indicators, empty filter states, and status confirmation banners across desktop, tablet, and mobile screens.

---

## Technology Stack

- **Frontend Framework:** React `^19.3.1`
- **Language:** TypeScript `~7.0.2`
- **Build Tool & Dev Server:** Vite `^8.4.0` (`@vitejs/plugin-react` `^6.3.0`)
- **Styling:** Tailwind CSS `^4.3.5` (`@tailwindcss/vite` `^4.3.5`)
- **Icons:** Lucide React `^1.88.0`
- **Linting:** Oxlint `^1.94.0`

---

## Installation Instructions

### Prerequisites
- **Node.js** (v20+ recommended; tested on Node `v26.14.0`)
- **npm** (included with Node.js; tested on npm `11.21.3`)

### Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/rohitransing8-ux/CampusPulse.git
   cd CampusPulse
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
   *(On Windows PowerShell, if script execution policy blocks `npm.ps1`, run `npm.cmd install` instead.)*

---

## How to Run Locally

Start the Vite development server:
```bash
npm run dev
```
*(Or `npm.cmd run dev` on Windows PowerShell.)*

Open the local URL printed in the terminal (typically `http://localhost:5173/`) in your browser.

### Additional Scripts
- **Run linter:**
  ```bash
  npm run lint
  ```
- **Type-check and build for production:**
  ```bash
  npm run build
  ```
- **Preview the production build locally:**
  ```bash
  npm run preview
  ```

---

## Project Structure

```text
CampusPulse/
├── public/                 # Static public assets (favicon, icons)
├── src/
│   ├── assets/             # Template image and SVG assets
│   ├── components/
│   │   ├── AdminDashboard.tsx
│   │   ├── AnnouncementForm.tsx
│   │   ├── AnnouncementsBoard.tsx
│   │   ├── FooterCTA.tsx
│   │   ├── HeroDashboardPreview.tsx
│   │   ├── ModulesSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── OperationsOverview.tsx
│   │   ├── StatusBadges.tsx
│   │   └── StudentDashboard.tsx
│   ├── data/
│   │   └── campusData.ts   # Static showcase data for overview sections
│   ├── types/
│   │   └── campus.ts       # TypeScript domain interfaces and union types
│   ├── utils/
│   │   ├── priority.ts     # Automatic complaint priority evaluation rules
│   │   └── storage.ts      # localStorage read/write helpers & sample seed data
│   ├── App.tsx             # Root application state and view navigation
│   ├── index.css           # Tailwind CSS v4 entry and base styles
│   └── main.tsx            # React DOM entry point
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

---

## Demo Functionality & Limitations

- **Simulated Roles (No Real Authentication):** Switching between **Overview**, **Student Portal**, **Admin Console**, and **Announcements** simulates user workflows for demonstration purposes. There is no real login, user account database, or role-based access enforcement.
- **Browser-Only Storage (`localStorage`):** All complaints and announcements are stored locally in your current browser. Data will not sync across different browsers, devices, or incognito sessions, and clearing browser site data resets stored records.
- **No Backend API or Notifications:** Complaint submissions, status updates, and institutional email/demo requests run purely on the client side without server persistence, email delivery, or push notifications.
- **Quick Reset:** Use the **Reset Demo Data** button in the top Demo Mode banner at any time to restore the default sample dataset.
