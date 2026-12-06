# Tradewren

**A booking app for home-services companies, built with Expo: upfront prices, two-hour arrival windows, checkout, live tracking with an ETA, job-done ratings and a staff mode for the crew. One codebase for iOS, Android and web.**

**Live (web build):** https://tradewren-home-services-app.vercel.app · **App:** [/onboarding](https://tradewren-home-services-app.vercel.app/onboarding) · **Staff mode:** [/staff](https://tradewren-home-services-app.vercel.app/staff)

![Tradewren: home-services booking app](screenshots/cover.png)

## What it does

- **Onboarding** in three swipeable screens, then a home screen with eight trade categories and service search.
- **Provider lists with upfront prices** (no "from" ranges), next availability and **Verified** / **Insured** badges. Sort by soonest or price, filter to insured pros. No star ratings on display.
- **Provider profile:** services with fixed prices, what's included, licence and insurance notes; pick a service and **choose a time** in a bottom sheet (@gorhom/bottom-sheet) with real two-hour windows, some fully booked.
- **Checkout:** order summary, address and notes, and payment through a **Stripe adapter**. Without keys it runs a test-mode payment end to end; with a Stripe test key it opens Stripe Checkout.
- **Live tracking:** the pro's pin moves along a route on a map (react-native-maps on iOS/Android, MapLibre on the web) with a live ETA and status steps.
- **Job complete:** receipt and a 1–5 rating with a private note to the business.
- **Staff mode:** the crew's job list for today and tomorrow, job detail with customer notes, and one-tap status updates (start driving, arrived, start job, complete). Updates flow into the customer's tracking screen on the same device.

## Screens

| Home | Provider list | Choose a time | Live tracking | Staff jobs |
|---|---|---|---|---|
| ![Home](screenshots/framed-home.png) | ![Provider list](screenshots/framed-providers.png) | ![Booking time window](screenshots/framed-booking.png) | ![Tracking](screenshots/framed-tracking.png) | ![Staff mode](screenshots/framed-staff.png) |

Walkthrough video (web build at 390×844): [`screenshots/walkthrough.webm`](screenshots/walkthrough.webm) · [MP4](screenshots/walkthrough.mp4)

## Stack

- **App:** Expo SDK 58, Expo Router (file-based, static web export), React Native 0.88, TypeScript (strict)
- **UI:** Tamagui v3 (`@tamagui/core` + stacks, custom theme), Space Grotesk via `expo-font`, React Native SVG icons
- **Interaction:** @gorhom/bottom-sheet, React Native Reanimated 4, Gesture Handler
- **Maps:** react-native-maps (native), react-map-gl + MapLibre GL with OpenFreeMap tiles (web, no key)
- **State:** a small `useSyncExternalStore` store persisted with AsyncStorage (localStorage on the web)
- **Payments:** Stripe Checkout through a Vercel function (`api/checkout.ts`), demo mode without keys
- **Web:** a hand-built static landing page (no app JavaScript) plus the exported app; Playwright tests; Vercel

## Architecture

Expo Router maps `src/app` to screens on every platform. On the web the app is exported statically: every route, including each category and provider page, is prerendered to HTML, and the server-rendered Tamagui styles are written into each page so the first paint is styled. Platform files split what differs: `route-map.tsx` uses react-native-maps on iOS and Android, `route-map.web.tsx` lazy-loads MapLibre; `gesture-root.web.tsx` keeps gesture-handler and the bottom sheet out of the web bundle until someone picks a time. Bookings, staff job statuses and ratings live in one store persisted with AsyncStorage, so staff mode and the customer's tracking screen stay in sync on a device. Checkout calls `/api/checkout`, a Vercel function that looks up the price server-side and creates a Stripe Checkout Session when `STRIPE_SECRET_KEY` is set; otherwise the app simulates a test-mode payment.

```mermaid
flowchart LR
  L[Static landing page] --> O[Onboarding]
  O --> H[Home: categories + search]
  H --> C[Category: providers, upfront prices, badges]
  C --> P[Provider: services]
  P -->|bottom sheet| T[Time window]
  T --> K[Checkout]
  K -->|web, STRIPE_SECRET_KEY| S[api/checkout → Stripe Checkout]
  K -->|no key| D[Simulated test payment]
  K --> TR[Live tracking: map + ETA]
  TR --> J[Job complete + rating]
  ST[Staff mode] -->|status updates| ST2[(AsyncStorage store)]
  TR <--> ST2
```

## Run it

```bash
npm install
npx expo start                 # i = iOS simulator, a = Android, w = web
npm run typecheck && npx expo lint
npm run build                  # static web export to dist/ (landing page, fonts, 404, sitemap)
npm run test:e2e               # Playwright against dist/ on :3700
BASE_URL=https://tradewren-home-services-app.vercel.app npm run test:e2e
```

### iOS and Android builds with EAS

The app has native modules (maps, Reanimated, gesture handler), so use a development build rather than Expo Go:

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --profile development --platform ios      # dev client for the simulator or a device
eas build --profile preview --platform android      # installable APK for testers
eas build --profile production --platform all       # store builds
eas submit --platform ios                           # App Store Connect
eas submit --platform android                       # Google Play
```

Bundle IDs are `com.booleanworks.tradewren` (change them per client). On Android, react-native-maps needs a Google Maps API key in `app.json` under `android.config.googleMaps.apiKey`.

## Environment variables

Nothing is required. See `.env.example`.

| Variable | Turns on |
|---|---|
| `STRIPE_SECRET_KEY` | `/api/checkout` creates Stripe Checkout Sessions (use a test key, `sk_test_…`) |

## Lighthouse

Mobile, measured on the live web build with Lighthouse 13.7.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` landing (static) | 100 | 100 | 100 | 100 | 1.1 s | 0.016 |
| `/home` (app) | 98 | 100 | 100 | 100 | 1.0 s | 0 |
| `/provider/eastside-plumbing` | 98 | 100 | 100 | 100 | 1.0 s | 0 |
| `/staff` | 97 | 100 | 100 | 100 | 0.9 s | 0 |
| `/onboarding` | 98 | 100 | 100 | 100 | 0.9 s | 0 |

Measured 6 December 2026. App screens carry the React Native Web runtime (about 200 ms of blocking time), so single runs vary by a few points; one early run of `/home` scored 71 on a slow connection and re-ran at 96–98.

## Image credits

No photography. Icons are drawn with React Native SVG for this project; map tiles © OpenFreeMap, OpenMapTiles, OpenStreetMap contributors. Every business, person, address and phone number in the demo is fictional (phone numbers use the reserved 555-01xx range).

---

Built by Boolean Works — [booleanworks.com](https://booleanworks.com) — available for projects like this.
