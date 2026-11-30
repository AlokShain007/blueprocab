# Blue Pro Cab – Patna Taxi Service Website

Modern, responsive, static-ready taxi booking website for **Blue Pro Cab** (Patna, Bihar, India), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **Lucide React**, configured for **GitHub Pages static hosting** (`output: "export"`).

## Business Information

- **Trade Name:** Blue Pro Cab
- **Founder & Proprietor:** Munna Kumar
- **GSTIN:** `10DEQPK0575D1ZR`
- **Phone / WhatsApp:** `8409408169` (`+91 8409408169`)
- **Address:** Sri Ram Complex, Near HDFC ATM, New ByPass Road, Anisabad, Patna-2 (Patna, Bihar, India – 800002)

## Key Features

- **Static Site Generation (`output: "export"`):** Generates a pure static website inside `./out` with zero server-side runtime dependencies.
- **GitHub Pages Ready:** Includes `.github/workflows/deploy.yml`, `public/.nojekyll`, `trailingSlash: true`, and automatic `basePath` / `assetPrefix` support via `NEXT_PUBLIC_BASE_PATH`.
- **Interactive Booking Form with WhatsApp Integration:** Collects pickup, drop, journey type (`Local` / `Outstation`), travel & optional return dates, vehicle choice (`Dzire – Sedan`, `Ertiga – SUV`, `Innova – MPV`, `Wedding Car – Luxury`), passenger name, and mobile number, then opens WhatsApp with a formatted trip request.
- **Responsive Mobile Experience:** Sticky mobile bottom action bar (`Call Now`, `WhatsApp`, `Book Ride`), responsive drawer navigation, and touch-friendly controls.
- **Animations & Accessibility:** GSAP parallax/scroll triggers and Framer Motion reveals with `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Local Static Production Build

To test the GitHub Pages static output locally:

```bash
npm run build
```

This creates the static site inside `./out`.

To simulate a GitHub project repository subpath (for example, `https://username.github.io/blue-pro-cab/`):

```bash
NEXT_PUBLIC_BASE_PATH=/blue-pro-cab npm run build
```

You can preview `./out` locally using any static file server:

```bash
npx serve out
```

## Deploying to GitHub Pages

1. Push the complete repository to GitHub with `main` as your default branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically runs `.github/workflows/deploy.yml`:
   - Installs dependencies with `npm ci`
   - Resolves the repository's `base_path` via `actions/configure-pages@v5`
   - Builds the static export into `./out`
   - Publishes `./out` directly to GitHub Pages

## Project Structure

- `src/app/` – Next.js App Router layout, global styles, metadata, and JSON-LD structured data
- `src/components/` – Modular UI sections (`Navbar`, `Hero`, `AboutSection`, `ServicesSection`, `FleetSection`, `WhyChooseUs`, `BookingSection`, `ContactSection`, `Footer`, `MobileActionBar`)
- `src/data/business.ts` – Verified Blue Pro Cab details, services, fleet data, and WhatsApp URL builder
- `public/images/` – Optimized hero, fleet studio, and founder imagery
- `.github/workflows/deploy.yml` – Automated GitHub Actions deployment workflow
