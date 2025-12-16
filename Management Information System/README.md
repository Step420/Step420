# Referral Management System

## Project Structure

This project uses a decoupled architecture:

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: PHP (Vanilla/Native) REST API

### Directory Layout

```
/Management Information System
├── /backend                 # PHP Backend
│   ├── /config              # Database and App Configuration
│   ├── /public              # Public entry point (index.php)
│   ├── /src
│   │   ├── /Controllers     # Request Handlers
│   │   ├── /Models          # Database Models
│   │   ├── /Services        # Business Logic
│   │   └── /Middleware      # Auth & Validation
│   ├── /logs                # Application Logs
│   └── /uploads             # Attachments (PDF, Images)
├── /frontend                # React Frontend
│   ├── /src
│   │   ├── /components      # Reusable UI Components
│   │   │   ├── /ui          # Atoms (Buttons, Inputs, Cards)
│   │   ├── /features        # Domain-Specific Modules
│   │   │   ├── /referrals   # Referral Handling
│   │   │   ├── /admissions  # Bed Management
│   │   │   ├── /dashboard   # Analytics & Charts
│   │   │   ├── /transport   # Ambulance/Transport
│   │   │   └── /admin       # Admin Settings
│   │   ├── /hooks           # Custom React Hooks
│   │   ├── /services        # API Calls
│   │   ├── /utils           # Helpers
│   │   └── /context         # Global State (Auth, Theme)
│   └── index.html
└── README.md
```

## Setup

1. **Database**: Create a MySQL database named `referral_db`.
2. **Backend**: Configure `backend/config/database.php` with your credentials.
3. **Frontend**: Run `cd frontend && npm install && npm run dev` to start the UI.
