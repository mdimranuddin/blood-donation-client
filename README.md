# 🩸 HEMORA — Blood Donation Application (Client)

> **Every connection can save a life.**

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-black?logo=nextdotjs)
![DaisyUI](https://img.shields.io/badge/DaisyUI-Tailwind-5A0EF8)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-Test%20Mode-635BFF?logo=stripe&logoColor=white)

## 🌐 Live Links

| | Link |
|---|---|
| 🚀 Live Site | https://blood-donation-client-eta.vercel.app |
| 🖥️ Client Repository | https://github.com/mdimranuddin/blood-donation-client |
| ⚙️ Server Repository | https://github.com/mdimranuddin/blood-donation-server |
| 🔌 Server API | https://blood-donation-server-black-three.vercel.app |

## 🎯 Purpose

HEMORA is a blood donation platform for Bangladesh. It connects blood donors with people who need blood, and helps volunteers and admins manage requests, users and funding. The goal is to make finding and responding to a blood request fast, clear and trustworthy.

## ✨ Key Features

### 🔐 Authentication and Security
- Registration with name, email, avatar (ImgBB), blood group, district and upazila
- Login with BetterAuth (email and password)
- **JWT-protected private APIs** and **role-based access control**
- Blocked users cannot create donation requests
- Private routes stay accessible after a page reload

### 🩸 Donor
- Create, edit and delete blood donation requests
- Track requests with status filter and pagination
- Mark an in-progress request as **Done** or **Canceled**
- Donate to a pending request from the request details page
- Editable profile (email stays read-only)

### 🤝 Volunteer
- View and filter all donation requests
- Update donation status only (no other admin actions)

### 🛡️ Admin
- Dashboard statistics: total users, total funding, total requests
- Daily, weekly and monthly request charts
- Manage users: block, unblock, make volunteer, make admin
- View and manage every donation request

### 🌍 Public Pages
- Home page with hero banner, how it works, blood group compatibility, contact form and footer
- Pending blood requests (request details are private)
- 🔎 **Donor search** by blood group, district and upazila

### 💳 Funding
- Stripe checkout (test mode) with server-side payment verification
- Funding table with donor name, amount and date

### 🤖 AI Chatbot
- Floating assistant (Gemini) for blood donation questions: eligibility, preparation, process and aftercare
- Always reminds users to consult a healthcare professional

### 🎨 UI and UX
- Dark "Pulse" theme with a heartbeat banner
- Fully responsive: mobile, tablet and desktop
- Dashboard with sidebar for every role

## 👥 User Roles

| Role | Access |
|---|---|
| 🩸 Donor | Register, request blood, manage own requests, donate, edit profile |
| 🤝 Volunteer | View and filter all requests, update donation status |
| 🛡️ Admin | Everything: users, all requests, statistics, charts |

> New users start as **Donor** (active). Admin credentials are provided with the assignment submission.

## 🛠️ Tech Stack

| Area | Technology |
|---|---|
| Frontend | Next.js (App Router), DaisyUI, Tailwind CSS, Framer Motion |
| Auth | BetterAuth, MongoDB adapter, JWT |
| Backend | Express.js (separate repository) |
| Database | MongoDB Atlas |
| Payment | Stripe (test mode) |
| AI | Google Gemini API |
| Hosting | Vercel |

## 📦 npm Packages Used

| Package | Purpose |
|---|---|
| `better-auth` | Authentication (email and password, sessions, JWT) |
| `daisyui` | UI component library for Tailwind CSS |
| `framer-motion` | Animations |
| `mongodb` | MongoDB driver used by the auth adapter |
| `next` | React framework (App Router) |
| `react` | UI library |
| `react-dom` | React renderer for the web |

## 💳 Test Payment

Funding runs in Stripe test mode. Use card `4242 4242 4242 4242`, any future expiry date and any 3-digit CVC. Choose the **USD** option on the checkout page.

## 🔑 Environment Variables

Create a `.env.local` file (values are never committed):

~~~
MONGODB_URI=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_KEY=
~~~

## 🚀 Run Locally

~~~bash
git clone https://github.com/mdimranuddin/blood-donation-client.git
cd blood-donation-client
npm install
npm run dev
~~~

The server must be running too: see the [server repository](https://github.com/mdimranuddin/blood-donation-server).

## 🗂️ Project Structure

~~~
app/          pages and routes (home, auth, dashboard, funding, search)
components/   navbar, hero, chatbot, tables, charts, footer
lib/          auth setup and API helper
data/         Bangladesh districts and upazilas
~~~

## 👨‍💻 Author

**Mohammad Imran Uddin**                           

🐙 [GitHub](https://github.com/mdimranuddin) · 💼 [LinkedIn](https://www.linkedin.com/in/mohammadimranuddin) · 🌐 [Portfolio](https://mdimranuddin.vercel.app)
