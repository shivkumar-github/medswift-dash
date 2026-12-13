# MedSwift Health Hub

Build a simple, clean, modern web application for a healthcare startup called MedSwift – Your Hyperlocal Health Hub.

The application should have 3 main pages:

Homepage

Medicine Browsing Page (with stock + add to cart)

Order Tracking Page

Use a minimal, clean UI similar to Swiggy/Zomato style. Keep it very simple, responsive, and easy to understand. No backend required — simulate everything using frontend logic.

🏠 1. HOMEPAGE

Design a clean landing page with:

Header:

Logo: "MedSwift"

Tagline: "Get medicines delivered in 60 minutes"

Navigation:

Home

Medicines

Track Order

Hero Section:

Big heading: "Your Medicines, Delivered Fast"

Subtext: "Upload prescriptions or order OTC medicines from nearby pharmacies."

Two buttons:

"Upload Prescription"

"Browse Medicines"

Features Section:

Show 3 features:

Fast Delivery (within 60 minutes)

Trusted Local Pharmacies

Pharmacist Verified Orders

Footer:

Simple footer with:

About

Contact

© MedSwift

💊 2. MEDICINE BROWSING PAGE

Create a grid layout showing multiple medicines.

Each medicine card should include:

Medicine Name

Short Description (very important)

Price (₹)

Stock Availability (e.g., "In Stock: 20 units" or "Low Stock")

Add to Cart Button

💡 Sample Medicines (use these exactly):

Crocin 500mg
Description: Used for fever and mild pain relief. Fast-acting paracetamol tablet.
Price: ₹50
Stock: 25

Vicks Vaporub
Description: Provides relief from cold, cough, and nasal congestion.
Price: ₹80
Stock: 15

Azithromycin 250mg
Description: Antibiotic used for bacterial infections (only with prescription).
Price: ₹120
Stock: 10

ORS Sachet
Description: Prevents dehydration and restores electrolytes.
Price: ₹20
Stock: 40

Protein Powder
Description: Nutritional supplement for muscle recovery and strength.
Price: ₹500
Stock: 8

🛒 Cart Behavior:

When user clicks "Add to Cart":

Show small confirmation (e.g., "Added to cart")

Maintain cart count (top right)

Show a simple cart summary:

List of selected items

Total price

Delivery Fee: ₹35

Final Total

🚚 3. ORDER TRACKING PAGE

Simulate order tracking visually.

Show a step-based progress UI:

Steps:

Order Confirmed

Verified by Pharmacist

Packed by Pharmacy

Out for Delivery

Delivered

Behavior:

Animate progress using time delay (no backend)

Highlight current step

Show message like:
"Your order is being delivered by a MedSwift partner."

🎨 DESIGN REQUIREMENTS

Clean UI (white + light green/blue theme)

Rounded cards

Soft shadows

Simple icons if possible

Mobile responsive

⚙️ FUNCTIONAL REQUIREMENTS

No real backend required

Use mock data for medicines

Use simple state for cart

Navigation between pages should feel smooth

🧠 IMPORTANT

Focus on:

Clarity

Simplicity

User flow (Homepage → Browse → Cart → Tracking)

Do NOT:

Add login system

Add real payment gateway

Add complex backend

This is a demo MVP for a college project.

🎯 FINAL GOAL

The app should clearly demonstrate:

Medicine browsing

Stock visibility

Cart functionality

Order tracking flow

It should feel like a real product but remain simple.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://medswift-dash.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d012e1c5-0e3e-46d7-a2f6-fd009dc4251f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
