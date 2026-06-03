# Notification System Design

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    React Frontend                        │
│  (notification_app_fe)                                   │
│                                                         │
│   ┌─────────────────┐    ┌──────────────────────┐      │
│   │ AllNotifications│    │   PriorityInbox       │      │
│   │   (Page 1)      │    │   (Page 2)            │      │
│   └────────┬────────┘    └──────────┬────────────┘      │
│            │                        │                    │
│   ┌────────▼────────────────────────▼────────────┐      │
│   │         Logging Middleware (logger.js)        │      │
│   │   Logs: API_FETCH, FILTER, PAGE, OPEN         │      │
│   └────────────────────┬─────────────────────────┘      │
│                        │                                 │
│   ┌────────────────────▼─────────────────────────┐      │
│   │         notificationService.js               │      │
│   │   register() | authenticate() | getNotifications() │ │
│   └────────────────────┬─────────────────────────┘      │
└───────────────────────┬──────────────────────────────────┘
                        │ HTTP (Bearer Token)
┌───────────────────────▼──────────────────────────────────┐
│           External Evaluation API                         │
│   http://4.224.186.213/evaluation-service                 │
│                                                           │
│   POST /register   → { clientID, clientSecret }          │
│   POST /auth       → { access_token }                     │
│   GET  /notifications?page&limit&notification_type        │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│         notification_app_be (Express Backend)             │
│   POST /api/register  → proxies to external /register    │
│   POST /api/auth      → proxies to external /auth        │
└──────────────────────────────────────────────────────────┘
```

---

## Components

### Pages

| Page | Path | Description |
|------|------|-------------|
| AllNotifications | `/` | Shows all notifications with filter and pagination |
| PriorityInbox | `/priority` | Shows top 10 unread sorted by priority |

### Components

| Component | Description |
|-----------|-------------|
| `NotificationCard` | Single notification — shows Type chip, message, timestamp, New/Viewed icon |
| `NotificationList` | Renders list with loading/error/empty states |
| `Filter` | Dropdown to filter by Event / Result / Placement |

### Services

| File | Description |
|------|-------------|
| `notificationService.js` | Handles register, auth, and notifications API calls |
| `middleware/logger.js` | Logging middleware — logs all actions to console + localStorage |
| `utils/priority.js` | Priority weight map for sorting |

---

## Features

### Pagination
- Page and limit params sent to API
- Previous / Next buttons
- Page change logged via middleware

### Filtering
- Filter by notification_type: Event, Result, Placement
- Filter change resets to page 1
- Filter action logged via middleware

### Viewed Tracking
- No database used — localStorage only
- Key: `viewed_<ID>` → value: `"viewed"`
- Unviewed → shows blue border + FiberNew icon
- Viewed → shows grey border + DoneAll icon
- Click on card marks it as viewed

---

## Priority Logic

```
Priority Order: Placement (3) > Result (2) > Event (1)
```

**Algorithm (PriorityInbox):**
1. Fetch up to 50 notifications
2. Filter to unread only (`viewed_<ID>` not in localStorage)
3. Sort descending by `priorityMap[Type]`
4. Slice top 10

**Example:**

Input: `[Event, Placement, Result, Placement]`

After sort: `[Placement, Placement, Result, Event]`

---

## Logging Middleware

All important actions are logged with a timestamp:

| Action | Triggered when |
|--------|---------------|
| `API_FETCH` | getNotifications() is called |
| `FILTER_APPLY` | User changes the type filter |
| `PAGE_CHANGE` | User clicks Previous / Next |
| `NOTIFICATION_OPEN` | User clicks a notification card |
| `AUTH` | access_token is obtained |
| `REGISTER` | Candidate registers |
| `ERROR` | Any API call fails |

Logs are stored in `localStorage["notification_logs"]` (max 200 entries) and printed to the browser console.

---

## Assumptions

1. Bearer token must be obtained via `/register` → `/auth` flow before using notifications API
2. Viewed state is per-browser (localStorage) — not synced across devices
3. Priority inbox fetches up to 50 notifications to ensure good coverage for sorting
4. Notification types from API are: `Event`, `Result`, `Placement`
5. API field names are `ID`, `Type`, `Message`, `CreatedAt`
6. `notification_app_be` acts as a thin proxy for register/auth — notifications are fetched directly from frontend to avoid CORS issues

---

## Storage

| Key | Value | Purpose |
|-----|-------|---------|
| `viewed_<ID>` | `"viewed"` | Track which notifications have been opened |
| `access_token` | JWT string | Persist auth token across sessions |
| `notification_logs` | JSON array | Store action logs (max 200) |

---

## Flow Diagram

```
User opens app
      │
      ▼
AllNotifications loads
      │
      ├─► logger.apiFetch()
      │
      ▼
getNotifications(page=1, limit=10) called
      │
      ▼
API returns notifications[]
      │
      ▼
Render NotificationCard list
      │
      ├─► Each card checks localStorage for viewed_<ID>
      │       NEW   → blue border + FiberNew icon
      │       VIEWED → grey border + DoneAll icon
      │
      ├─► User clicks card
      │       └─► localStorage.setItem(viewed_<ID>)
      │       └─► logger.notificationOpen(ID, Type)
      │
      ├─► User changes filter
      │       └─► logger.filterApply(type)
      │       └─► re-fetch with new type
      │
      └─► User changes page
              └─► logger.pageChange(page)
              └─► re-fetch with new page

User opens /priority
      │
      ▼
PriorityInbox loads
      │
      ▼
Fetch 50 notifications
      │
      ▼
Filter unread (no localStorage entry)
      │
      ▼
Sort by priorityMap[Type] descending
      │
      ▼
Show top 10
```
