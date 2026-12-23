# HEMORA - Blood Donation Application (Client)

**Every connection can save a life.**

HEMORA is a blood donation platform for Bangladesh. It connects blood donors with people who need blood, and helps volunteers and admins manage requests, users and funding.

## Live URL

https://blood-donation-client-eta.vercel.app

Server repository: https://github.com/mdimranuddin/blood-donation-server

## Key Features

- Registration and login with BetterAuth (email and password), avatar upload via ImgBB
- Three roles: **Donor**, **Volunteer** and **Admin**, with role-based access
- JWT-protected private APIs
- Responsive dashboard with sidebar for every role
- Donors: create, edit, delete and track blood requests (filter and pagination), donate to pending requests
- Admin: manage all users (block, unblock, make volunteer, make admin), manage all requests, dashboard statistics and daily, weekly, monthly request charts
- Volunteer: view and filter all requests, update donation status only
- Public pending requests page, request details (private) and donor search by blood group, district and upazila
- Funding page with Stripe checkout (test mode)
- AI-powered blood donation chatbot (Gemini)
- Bangladesh districts and upazilas data
- Dark "Pulse" theme, fully responsive

## Tech Stack

Next.js (App Router), DaisyUI, Tailwind CSS, BetterAuth with MongoDB adapter, Express.js, MongoDB, Stripe, Gemini API.

## npm Packages Used (Client)

- `better-auth`
- `daisyui`
- `framer-motion`
- `mongodb`
- `next`
- `react`
- `react-dom`

## Run Locally

```bash
npm install
npm run dev
```

Create a `.env.local` file with:

```
MONGODB_URI=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_KEY=
```
