# MoveWell Physiotherapy

A modern, responsive landing page for a sports physiotherapy clinic based in Islington, London. Designed to help runners, gym enthusiasts, and active individuals understand their injuries and take the next step towards recovery.

## Overview

MoveWell is a clean, user-focused website concept built with a clinical yet energetic visual style. It features a floating navigation bar, interactive sections, responsive layouts, and a frontend appointment request form.

## Features

- Modern floating navigation with mobile menu
- Responsive hero section with clear calls to action
- Sports injury and condition overview
- Step-by-step assessment process
- Team and patient testimonial sections
- Interactive FAQ accordion
- Appointment request form with frontend validation
- Animated UI elements and smooth transitions
- Responsive footer with navigation and contact information

## Tech Stack

- **Framework:** Next.js
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/movewell-physio.git
```

Navigate to the project directory:

```bash
cd movewell-physio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
movewell-physio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── Conditions.tsx
│       ├── Assessment.tsx
│       ├── Team.tsx
│       ├── Testimonials.tsx
│       ├── FAQ.tsx
│       └── Booking.tsx
├── public/
├── package.json
└── README.md
```

## Booking Form

The appointment request form currently operates on the frontend only. It includes basic form validation and a success state but does not submit data to a backend or create actual appointments.

## Project Status

Frontend development completed. Deployment, performance testing, and final content verification are the next steps.

## Disclaimer

This is a website concept developed for portfolio and demonstration purposes. Clinic contact details, staff information, and testimonials should be verified and replaced with authentic information before production use.

---

**Built with Next.js, Tailwind CSS, and Framer Motion.**