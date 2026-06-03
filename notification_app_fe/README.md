# Notification App

A React app to view and manage notifications with priority inbox.

## How to Run

**Step 1 — Backend (Terminal 1)**
```
cd notification_app_be
npm install
npm start
```
Backend runs on http://localhost:4000

**Step 2 — Frontend (Terminal 2)**
```
cd notification_app_fe
npm install
npm start
```
Frontend runs on http://localhost:3000

## Pages

- `/` — All Notifications (with filter and pagination)
- `/priority` — Priority Inbox (top 10 unread, sorted by priority)

## Features

- Filter notifications by type: Event, Result, Placement
- Pagination (10 per page)
- Click a notification to mark it as viewed
- Priority order: Placement > Result > Event
- Viewed status tracked via localStorage
