# FINSA Cloud

The members-only website of the Finance Students' Association (FINSA), University of Ilorin. Students sign up to read announcements, find study materials, meet the executives, calculate their CGPA and send feedback. Executives manage announcements and read feedback from an admin area.

Built with Next.js, Firebase and Tailwind CSS. It runs entirely on free plans.

## Contents

1. [Features](#features)
2. [Tech stack](#tech-stack)
3. [How it works](#how-it-works)
4. [Project structure](#project-structure)
5. [Data model](#data-model)
6. [Routes](#routes)
7. [Getting started](#getting-started)
8. [Environment variables](#environment-variables)
9. [Deployment](#deployment)
10. [Editing content and styling](#editing-content-and-styling)
11. [Free-plan limits](#free-plan-limits)
12. [Security notes](#security-notes)
13. [Troubleshooting](#troubleshooting)
14. [Known gaps and ideas](#known-gaps-and-ideas)

## Features

**For students (after logging in)**
- Dashboard that greets the student by name, with the latest announcements and quick links.
- Announcements, with an optional picture and a "pinned" option. The newest one also shows as a banner on every page.
- Study materials by level (100 to 400), linking to Google Drive folders.
- The Administration page: executives, SRC, tutors, editorial board and lecturers, with round profile photos (initials when there is no photo).
- Department handbook in collapsible sections, with a link to the full PDF.
- CGPA calculator. Entries are saved to the student's account, so they follow them from phone to laptop.
- Student Voice: send feedback, a complaint or a suggestion, optionally anonymously.

**For admins**
- Post and delete announcements, with an optional image, from `/admin`.
- Student Voice inbox at `/admin/voice`: read, mark as read and delete messages. A copy of each message can also be emailed to the executives.

**For visitors who are not logged in**
- Only a welcome page, the login page and the signup page. Everything else redirects to login, and the private content is never sent to the browser.

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 (theme defined in `app/globals.css`) |
| Accounts | Firebase Authentication (email and password) |
| Database | Cloud Firestore, accessed only from the server with the Firebase Admin SDK |
| Images | Cloudinary (free plan), uploaded straight from the browser |
| Email (optional) | Gmail SMTP through `nodemailer` |
| Icons | `react-icons` |
| Hosting | Vercel (Hobby plan) |

Why these services: the project has to stay free. Firebase Storage needs a paid plan, so images go to Cloudinary. Resend's free plan only delivers to the account owner's own address, so email goes through a Gmail account instead.

## How it works

### Login and sessions
1. The login or signup form signs in with the Firebase client SDK and gets a short-lived ID token.
2. The browser sends that token to `POST /api/session`. The server checks it with the Admin SDK (the login must be less than 5 minutes old), creates the person's profile document the first time, and sets a Firebase session cookie.
3. The browser immediately signs out of the client SDK. From then on **the cookie is the only proof of login**.
4. The cookie is called `finsa_session`. It is `httpOnly`, `secure` in production and lasts 5 days (`SESSION_DAYS` in `lib/session.ts`, 14 days is Firebase's maximum).
5. `getSessionUser()` in `lib/session.ts` verifies the cookie and reads the person's role from Firestore. `requireUser(returnTo)` calls it and redirects to `/login?next=...` when nobody is logged in.

Admin status is the `role` field of the person's `users` document. There is no admin signup: change `role` to `admin` by hand in the Firebase console.

### Protected pages
- Every private page is a server component that calls `requireUser()` before it renders anything.
- The private content (people, Drive links, handbook text) lives in `lib/content.ts`, which starts with `import "server-only"`. It is only passed to client components as props after the login check, so a logged-out visitor never receives it.
- `app/layout.tsx` sets `dynamic = "force-dynamic"`, because the login is checked on every request.
- `/admin` and `/admin/voice` show a normal "not found" page to logged-in non-admins, so their existence is not advertised. Server actions and API routes check the role again.

### Database access
The browser never talks to Firestore. All reads and writes happen on the server with the Admin SDK, so the Firestore rules deny everything (see `firestore.rules`). Validation therefore lives in the route handlers and server actions, for example `cleanCgpa()` in `lib/cgpa.ts`.

### Announcements
- Admins post from `/admin` using the server actions in `app/actions.ts`.
- An image is uploaded directly from the browser to Cloudinary (unsigned preset, JPG, PNG or WebP, up to 4 MB). The server only accepts image links that start with `https://res.cloudinary.com/`.
- Reads are cached. `getAnnouncements()` in `lib/announcements.ts` keeps the list for 10 minutes with `unstable_cache`, under the tag `announcements`. The server actions call `revalidateTag("announcements")`, so new and deleted announcements appear straight away. Editing a document directly in the Firebase console can take up to 10 minutes to show.

### Student Voice
`POST /api/voice` requires a login. It saves the message to the `voice` collection first, then tries to email a copy (`lib/mail.ts`). A failed email never loses a message. Anonymous messages store no name, email or user id. The admin menu replaces the "Student Voice" tab with "Student Voice Inbox".

### CGPA calculator
The page loads the saved entries on the server (`lib/cgpa.ts`). The client saves 0.8 seconds after typing stops with `PUT /api/cgpa`, and "Reset all" calls `DELETE /api/cgpa`.

### Styling
`app/globals.css` defines the whole theme: colours, fonts (Inter and Poppins) and animations (`fade-up`, `float`, `pop`). Only these colour shades exist: `brand-50`, `100`, `400`, `500`, `600`, `900` and `accent-500`. Using any other shade of `brand` has no effect. Small reusable pieces are in `components/ui/`.

## Project structure

```
app/
  layout.tsx            Root layout: fonts, header, announcement banner, footer, SEO metadata
  page.tsx              "/" shows the welcome page or the dashboard, depending on login
  globals.css           Tailwind v4 theme
  icon.png, opengraph-image.png, robots.ts, sitemap.ts   Tab icon, share image, SEO files
  login/  signup/       Pages plus their client-side forms
  materials/  people/  handbook/  cgpa/  voice/  announcements/
  admin/                Announcement manager
  admin/voice/          Student Voice inbox
  api/session/          Start and end a login
  api/voice/            Receive Student Voice messages
  api/cgpa/             Save and clear CGPA entries
  actions.ts            Admin server actions: create and delete announcements
  voice-actions.ts      Admin server actions: mark read and delete messages
components/
  Header.tsx, NavBar.tsx, Footer.tsx, AnnouncementBanner.tsx, AnnouncementCard.tsx,
  Welcome.tsx, Dashboard.tsx
  ui/                   Button, Card, Field, Alert, Avatar, ImageSlot, Tabs, PageHeader, PasswordInput, Container
lib/
  site.ts               Public settings: name, menu, contact, social links, site URL
  content.ts            PRIVATE content: people, Drive links, handbook (server only)
  images.ts             Logo, hero and footer image paths
  session.ts            Session cookie, getSessionUser(), requireUser()
  session-client.ts     Browser helpers that call /api/session
  firebase-client.ts    Browser Firebase (login form only)
  firebase-admin.ts     Server Firebase (secret keys, never imported by the browser)
  announcements.ts, cgpa.ts, voice.ts   Database access for each feature
  mail.ts               Gmail sending
  cloudinary.ts         Browser image upload
  authErrors.ts, utils.ts, types.ts
public/people/          Executive photos
firestore.rules         Rules that deny all direct access
.env.example            Every setting the project needs
```

## Data model

All data is in Firestore. Documents are created on first use, so there is nothing to set up by hand.

| Collection | Document id | Fields |
|---|---|---|
| `users` | Firebase user id | `name`, `email`, `role` (`student` or `admin`), `createdAt`, and `firstName` and `surname` when collected at signup |
| `announcements` | auto | `title`, `body`, `imageUrl`, `pinned`, `createdBy`, `createdAt` |
| `voice` | auto | `category`, `message`, `anonymous`, `name`, `email`, `read`, `createdAt` (`name` and `email` are empty for anonymous messages) |
| `cgpa` | Firebase user id | `rows`, `prevCgpa`, `prevUnits`, `updatedAt` |

## Routes

| Route | Who can open it |
|---|---|
| `/` | Everyone. Welcome page when logged out, dashboard when logged in |
| `/login`, `/signup` | Logged-out visitors (logged-in users are redirected) |
| `/materials`, `/people`, `/handbook`, `/cgpa`, `/voice`, `/announcements` | Logged-in users |
| `/admin`, `/admin/voice` | Admins only |
| `POST` / `DELETE /api/session` | Start / end a login |
| `POST /api/voice` | Logged-in users |
| `PUT` / `DELETE /api/cgpa` | Logged-in users (their own entries only) |

"Forgot password" uses Firebase's built-in reset email, so there is no page for it.

## Getting started

**Requirements:** Node.js 18.18 or newer (20 or newer recommended) and npm.

```bash
git clone <your-repository-url>
cd finsa-cloud
npm install
cp .env.example .env.local     # then fill it in (see below)
npm run dev                    # http://localhost:3000
```

Other commands: `npm run build` (production build) and `npm start` (run the build). There is no automated test suite yet.

### 1. Firebase (free Spark plan, no card)
1. Create a project at console.firebase.google.com. Stay on the Spark plan.
2. **Authentication:** enable the **Email/Password** sign-in method.
3. **Firestore Database:** create a database in production mode. Skip the optional backups, which need a paid plan. Optionally paste `firestore.rules` into the rules tab.
4. **Browser keys:** Project settings, General, Your apps, add a Web app, and copy the four `NEXT_PUBLIC_FIREBASE_*` values.
5. **Server key:** Project settings, Service accounts, Generate new private key. Copy `project_id`, `client_email` and `private_key` from the downloaded file into `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY`. Keep the quotes and the `\n` characters on the private key.

### 2. Cloudinary (free, optional)
Without it announcements still work, as text only. Create an account, copy the **cloud name**, and create an **unsigned** upload preset (Settings, Upload, Upload presets). Put both in `.env.local`.

### 3. Email copies of Student Voice (optional)
Without it, messages still reach the admin inbox. To also email them:
1. Use a Gmail account created for the site, turn on 2-Step Verification, and create an app password at myaccount.google.com/apppasswords.
2. Set `SMTP_USER` (the Gmail address), `SMTP_PASS` (the 16-letter app password) and `FINSA_TO_EMAIL` (who receives the copies; several addresses can be separated with commas).

### 4. Make the first admin
Sign up on the site, then open Firebase, Firestore, `users`, find your document, and change `role` from `student` to `admin`. The change takes effect on the next page load.

## Environment variables

Set these in `.env.local` locally and in the Vercel project settings when deployed. `.env.example` lists them all.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `..._AUTH_DOMAIN`, `..._PROJECT_ID`, `..._APP_ID` | Yes | Firebase keys for the login form (these are not secret) |
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | Yes | Server key for sessions and the database (**secret**) |
| `NEXT_PUBLIC_CLOUDINARY_CL

____________