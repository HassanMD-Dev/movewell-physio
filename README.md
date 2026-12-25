
# MoveWell Physiotherapy

A modern, responsive landing page for a sports physiotherapy clinic based in Islington, London. Designed to help runners, gym enthusiasts, and active individuals understand their injuries and take the next step towards recovery.

## Live Demo

**Website:** https://movewell-physio-kappa.vercel.app/

**GitHub Repository:** https://github.com/HassanMD-Dev/movewell-physio/

## Overview

MoveWell is a clean, user-focused website concept built with a clinical yet energetic visual style. It features a floating navigation bar, interactive sections, responsive layouts, and a frontend appointment request form.

## Features

- Modern floating navigation with responsive mobile menu
- Responsive hero section with clear calls to action
- Sports injury and condition overview
- Step-by-step assessment process
- Team profiles and patient testimonial sections
- Interactive FAQ accordion
- Appointment request form with frontend validation
- Preferred appointment day selection
- Required consent checkbox
- Inline form validation and accessible error states
- Animated UI elements and smooth transitions
- Responsive footer with navigation and opening hours

## Tech Stack

- **Framework:** Next.js
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

### Clone the repository

```bash
git clone https://github.com/HassanMD-Dev/movewell-physio.git
```

### Navigate to the project directory

```bash
cd movewell-physio
```

### Install dependencies

```bash
npm install
```

### Start the development server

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

The appointment request form currently operates on the frontend only. It includes:

- Required field validation
- Preferred appointment day selection
- Consent checkbox validation
- Inline validation messages
- A success state after valid submission

The form does not currently submit information to a backend or create actual appointments.

## Project Status

**Status: Frontend completed and deployed.**

Live deployment is available on Vercel:

https://movewell-physio-kappa.vercel.app/

## Disclaimer

This is a website concept developed for portfolio and demonstration purposes. Staff profiles, testimonials, clinic contact details, opening hours, and healthcare-related claims should be verified and replaced with authentic information before production use.

---

**Built with Next.js, Tailwind CSS, TypeScript, and Framer Motion.**
