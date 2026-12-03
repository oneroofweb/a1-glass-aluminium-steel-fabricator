# DESIGN-BRIEF.md — A One Glass Aluminium Steel Fabricator

## 1. Business Identity (Verified Facts Only)
- **Business Name:** A One Glass Aluminium Steel Fabricator
- **Location:** Kishori Lal Chauraha, opp. Ganpati Dry Cleaners, Harihar Nagar, Kamta, Lucknow, Uttar Pradesh 226016
- **Shop Hours:** 10AM - 09PM
- **Phone / WhatsApp:** +91 86042 02257
- **Services Provided:**
  1. **Aluminium & Glass Work:** Aluminium Windows & Doors, Sliding Windows & Doors, Glass Partition, Toughened Glass (10–12 MM), Glazing Glass, Aluminium Kitchen & Wardrobe
  2. **Steel & Iron Work:** Steel Railing, Iron Gates, Iron Grills, Iron Railings
  3. **WPC & PVC Doors:** WPC Doors, PVC Doors, Bathroom PVC Doors, Door Frames
  4. **Interior & Exterior Work:** ACP Sheet, HPL Sheet, PVC Wall Panels, Decorative Wall Panels, Exterior Elevation, Shop & Office Interior
  5. **Modular Kitchen & Furniture:** Modular Kitchen, Modular Wardrobe, Custom Furniture, Storage & Cabinet Work, Interior Furniture, Glass Profile Railing

## 2. Approved Direction (Direction 1: Architectural Blueprint & Anodized Steel)
- **3-Word Mood:** Measured, Structural, Grounded
- **Color Palette (1 Accent Rule):**
  - `--bg-color`: `#F6F5F1` (Warm architectural stone off-white)
  - `--surface-color`: `#ECEAE3` (Matte concrete tint for cards and alternate bands)
  - `--text-color`: `#1A1D20` (Charcoal iron)
  - `--muted-color`: `#5A6065` (Brushed steel gray)
  - `--line-color`: `#D1CFC7` (Fine aluminium hairline border)
  - `--accent-color`: `#B84A27` (Terracotta rust — primary actions and active highlights)
  - `--accent-hover`: `#993C1E` (Deep rust — hover/focus state for primary button)
- **Typography:**
  - Headings: `Space Grotesk` (500, 600)
  - Body: `IBM Plex Sans` (400, 500)
- **Signature Element, Cards & Motion:**
  - Crisp `1px` architectural hairline borders (`--line-color`) with `2px` sharp corners, matte surfaces, and zero blurry shadows.
  - **User Instruction:** Wherever steps or details appear (Service Categories, 4-Step Process, Contact/Visit Details), present them inside structured architectural cards.
  - **Visual Life (Images, Cards & Subtle Motion):** Use real/CC0 workshop-relevant photos with subtle image frame zoom on hover, crisp border feedback on cards, and a short `IntersectionObserver` scroll-reveal (`350ms`, respecting `prefers-reduced-motion`).

## 3. Page Architecture (Single-Page `index.html`)
1. **Header & Navigation:** Business name, 4 anchor links (`Services`, `Process`, `Work`, `Contact`), direct Call link.
2. **Hero Section:** Full-width single-column statement + Call & WhatsApp actions on top, followed by a 50/50 bottom row with the feature photo card on the left and Workshop Details/Address card on the right.
3. **Services Section:** 5 category detail cards covering every listed service cleanly.
4. **Process Section:** 4 numbered step cards (`01` Site Measurement to `04` On-site Fitting).
5. **Work Gallery Section:** Real site/workshop photo cards (`images/` WebP slots with descriptive alt text).
6. **Contact & Footer Section:** Harihar Nagar shop card, hours placeholder, Call/WhatsApp links, simple WhatsApp inquiry form, LocalBusiness JSON-LD schema.

## 4. Missing Details / Placeholders Needed From Client
- Exact street / shop number / landmark in Harihar Nagar, Lucknow
- Opening hours (e.g., Mon–Sun timings)
- Exact service areas in Lucknow
- Confirmation on `"Door Frames &"` (e.g. Door Frames & Chokhat)
- Real workshop/site photos in `images/*.webp` and business logo (optional)
- Final domain name for canonical URL and `sitemap.xml`
