# Agent CRM — Setup Guide

A mobile-first PWA for real estate agents. Built with React, backed by Google Sheets.

---

## Quick Start (5 steps)

### Step 1 — Copy this repo

Click **"Use this template"** on GitHub → name it `my-crm` → create repository.

### Step 2 — Set up your Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com) → create a new blank spreadsheet
2. Name it **"My CRM"** (or anything you like)
3. Open **Extensions → Apps Script**
4. Delete the default code, paste the contents of `backend/Code.gs`
5. Click **Deploy → New deployment**
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy** → copy the **Web App URL**

### Step 3 — Configure the app

Open `src/config.js` and fill in:

```js
APPS_SCRIPT_URL: 'https://script.google.com/macros/s/YOUR_ID/exec',
AGENT_NAME: 'Your Name',
AGENCY_NAME: 'Your Agency',
AGENT_PHONE: '6591234567',
```

### Step 4 — Deploy to Vercel (free)

1. Push your repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import repository
3. Framework: **Vite** (auto-detected)
4. Click Deploy — your app is live in ~60 seconds

### Step 5 — Install on your phone

- **iPhone:** Open the URL in Safari → Share → Add to Home Screen
- **Android:** Open in Chrome → Menu → Add to Home Screen

Done. You now have a native-feeling CRM app.

---

## Features

| Feature | How it works |
|---|---|
| Client database | Reads/writes directly to your Google Sheet |
| Push notifications | Fires when you open the app on a follow-up day |
| Grade system | A/B/C/D with definitions and colour coding |
| WhatsApp button | Opens WhatsApp with pre-filled template message |
| Message templates | 8 templates for every stage of the client journey |
| Notes | Per-client talking points, editable inline |
| Offline mode | Last synced data cached locally; works without internet |
| Add clients | Simple form → instantly added to your Sheet |

---

## Customising

**Templates** — edit `src/components/Templates.jsx` → `TEMPLATES` object  
**Grade definitions** — edit `src/config.js` → `GRADE_DEFINITIONS`  
**Colours** — edit `src/index.css` → `:root` CSS variables  
**Lead sources / property types** — edit `src/config.js` → `SOURCE_OPTIONS`, `PROPERTY_OPTIONS`

---

## Notifications — How They Work

This CRM uses **on-open notifications** (no server required):
- When you open the app, it checks your client list for follow-ups due today
- Any matches fire as browser notifications immediately
- For this to work: install the app to your home screen + grant notification permission in Settings

---

## Selling This as a Kit

Each new agent gets their own instance by:
1. Forking / duplicating this repo
2. Creating their own Google Sheet + Apps Script
3. Filling in `config.js` with their details
4. Deploying to Vercel (free)

Total setup time: ~15 minutes with this guide.

---

## Google Sheet Structure

The Apps Script auto-creates the sheet with these columns:

| Column | Field |
|---|---|
| A | ID |
| B | Name |
| C | Phone |
| D | Email |
| E | Source |
| F | Grade (A/B/C/D) |
| G | Status |
| H | Property Interest |
| I | Budget |
| J | Follow-Up Date |
| K | Notes |
| L | Created At |
| M | Updated At |

---

## Tech Stack

- **Frontend:** React 18 + Vite
- **Routing:** React Router v6 (hash mode)
- **Styling:** CSS custom properties (no UI library)
- **Database:** Google Sheets via Apps Script Web App
- **PWA:** Service Worker + Web App Manifest
- **Hosting:** Vercel (free tier)
- **Push notifications:** Web Notifications API
