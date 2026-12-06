/**
 * Sample data. Every business, person, address and phone number is fictional:
 * phone numbers use the reserved (512) 555-01xx range and addresses are areas only.
 */
export type CategoryId = 'plumbing' | 'electrical' | 'cleaning' | 'handyman' | 'locksmith' | 'appliance' | 'painting' | 'gardening'

export const categories: { id: CategoryId; name: string; blurb: string }[] = [
  { id: 'plumbing', name: 'Plumbing', blurb: 'Leaks, drains, water heaters' },
  { id: 'electrical', name: 'Electrical', blurb: 'Outlets, lights, panels' },
  { id: 'cleaning', name: 'Cleaning', blurb: 'Regular and deep cleans' },
  { id: 'handyman', name: 'Handyman', blurb: 'Mounting, repairs, assembly' },
  { id: 'locksmith', name: 'Locksmith', blurb: 'Lockouts and lock changes' },
  { id: 'appliance', name: 'Appliances', blurb: 'Washers, fridges, ovens' },
  { id: 'painting', name: 'Painting', blurb: 'Rooms, trim, touch-ups' },
  { id: 'gardening', name: 'Yard care', blurb: 'Mowing, hedges, cleanup' },
]

export type Service = { id: string; name: string; price: number; duration: string; includes: string }
export type Provider = {
  id: string
  name: string
  initials: string
  category: CategoryId
  area: string
  years: number
  team: number
  verified: boolean
  insured: boolean
  next: string
  about: string
  callout: number
  services: Service[]
  tone: string
}

export const providers: Provider[] = [
  { id: 'eastside-plumbing', name: 'Eastside Plumbing Co.', initials: 'EP', category: 'plumbing', area: 'East Austin', years: 11, team: 6, verified: true, insured: true, next: 'Today · 2–4 pm', callout: 0, about: 'Licensed master plumber and a five-van team. Fixed prices quoted before work starts; parts priced at cost plus 15%.', tone: '#FFD7C2', services: [
    { id: 'leak', name: 'Fix a leaking tap or pipe', price: 129, duration: 'About 1 hr', includes: 'Diagnosis, washers and seals, test' },
    { id: 'drain', name: 'Unblock a drain', price: 149, duration: 'About 1 hr', includes: 'Snake or jet, camera check if needed' },
    { id: 'heater', name: 'Water heater flush and check', price: 189, duration: '1.5 hrs', includes: 'Flush, anode check, thermostat test' },
  ] },
  { id: 'pipeline-pros', name: 'Pipeline Pros', initials: 'PP', category: 'plumbing', area: 'North Loop', years: 7, team: 3, verified: true, insured: true, next: 'Tomorrow · 8–10 am', callout: 0, about: 'Small crew focused on older homes and slab leaks. Every visit ends with a photo report.', tone: '#D8E6F7', services: [
    { id: 'leak', name: 'Fix a leaking tap or pipe', price: 119, duration: 'About 1 hr', includes: 'Diagnosis, seals, pressure test' },
    { id: 'toilet', name: 'Repair a running toilet', price: 109, duration: '45 min', includes: 'Fill valve or flapper, adjust' },
  ] },
  { id: 'bright-spark', name: 'Bright Spark Electric', initials: 'BS', category: 'electrical', area: 'Mueller', years: 9, team: 4, verified: true, insured: true, next: 'Today · 4–6 pm', callout: 0, about: 'Licensed electricians for repairs and small installs. Upfront prices include permits where needed.', tone: '#FFE9A8', services: [
    { id: 'outlet', name: 'Replace an outlet or switch', price: 99, duration: '45 min', includes: 'Part, install, safety test' },
    { id: 'fixture', name: 'Install a light fixture', price: 149, duration: '1 hr', includes: 'Mounting, wiring, disposal of old fixture' },
    { id: 'panel', name: 'Breaker panel inspection', price: 179, duration: '1.5 hrs', includes: 'Thermal scan, written report' },
  ] },
  { id: 'current-co', name: 'Current & Co.', initials: 'CC', category: 'electrical', area: 'South Lamar', years: 5, team: 2, verified: true, insured: false, next: 'Thu · 10–12 pm', callout: 0, about: 'Two-person team for EV chargers, ceiling fans and smart switches.', tone: '#E3DCF6', services: [
    { id: 'fan', name: 'Install a ceiling fan', price: 169, duration: '1.5 hrs', includes: 'Mounting, wiring, balance' },
    { id: 'smart', name: 'Fit smart switches (up to 3)', price: 139, duration: '1 hr', includes: 'Install and app setup' },
  ] },
  { id: 'fresh-fold', name: 'Fresh Fold Cleaning', initials: 'FF', category: 'cleaning', area: 'Hyde Park', years: 6, team: 12, verified: true, insured: true, next: 'Today · 1–3 pm', callout: 0, about: 'Background-checked cleaners and eco products. Same cleaner each visit when you book weekly.', tone: '#CDEBD9', services: [
    { id: 'standard', name: 'Standard clean (2 bed)', price: 119, duration: '2.5 hrs', includes: 'Kitchen, bathrooms, floors, dusting' },
    { id: 'deep', name: 'Deep clean (2 bed)', price: 229, duration: '4.5 hrs', includes: 'Inside oven and fridge, baseboards, windows' },
    { id: 'move', name: 'Move-out clean (2 bed)', price: 289, duration: '5 hrs', includes: 'Cabinets inside, walls spot-cleaned' },
  ] },
  { id: 'sparkle-squad', name: 'Sparkle Squad', initials: 'SS', category: 'cleaning', area: 'Zilker', years: 3, team: 8, verified: true, insured: true, next: 'Tomorrow · 9–11 am', callout: 0, about: 'Flexible cleaning crews for homes and short-term rentals.', tone: '#F9D9E6', services: [
    { id: 'standard', name: 'Standard clean (2 bed)', price: 109, duration: '2.5 hrs', includes: 'Kitchen, bathrooms, floors' },
    { id: 'turnover', name: 'Rental turnover', price: 139, duration: '2 hrs', includes: 'Linen change, restock checklist, photos' },
  ] },
  { id: 'fix-it-fred', name: 'Northline Handyman', initials: 'NH', category: 'handyman', area: 'Crestview', years: 14, team: 2, verified: true, insured: true, next: 'Today · 3–5 pm', callout: 0, about: 'Small jobs done properly: mounting, drywall patches, doors and furniture assembly.', tone: '#FFDDBF', services: [
    { id: 'tv', name: 'Mount a TV (up to 65")', price: 119, duration: '1 hr', includes: 'Stud mount, cable tidy' },
    { id: 'drywall', name: 'Patch drywall (up to 3 holes)', price: 139, duration: '1.5 hrs', includes: 'Patch, sand, prime' },
    { id: 'assembly', name: 'Assemble furniture (2 items)', price: 99, duration: '1.5 hrs', includes: 'Assembly, packaging removal' },
  ] },
  { id: 'hammer-honey', name: 'Hammer & Honey', initials: 'HH', category: 'handyman', area: 'Bouldin', years: 4, team: 3, verified: true, insured: false, next: 'Fri · 1–3 pm', callout: 0, about: 'Repairs and odd jobs with a tidy finish. We bring drop cloths and leave nothing behind.', tone: '#FCE6B5', services: [
    { id: 'door', name: 'Fix a sticking door', price: 89, duration: '45 min', includes: 'Plane, rehang, adjust latch' },
    { id: 'shelves', name: 'Hang shelves (up to 4)', price: 109, duration: '1 hr', includes: 'Level, anchor, fit' },
  ] },
  { id: 'keyway', name: 'Keyway Locksmiths', initials: 'KL', category: 'locksmith', area: 'Downtown', years: 10, team: 5, verified: true, insured: true, next: 'Within 45 min', callout: 0, about: '24/7 lockouts and same-day lock changes. Price fixed before we arrive.', tone: '#DDE3EA', services: [
    { id: 'lockout', name: 'House lockout', price: 109, duration: '30 min', includes: 'Non-destructive entry where possible' },
    { id: 'rekey', name: 'Rekey locks (up to 3)', price: 129, duration: '1 hr', includes: 'New pins, 2 keys per lock' },
  ] },
  { id: 'whirl-fix', name: 'Spin Cycle Appliance Repair', initials: 'SC', category: 'appliance', area: 'Windsor Park', years: 8, team: 4, verified: true, insured: true, next: 'Tomorrow · 12–2 pm', callout: 0, about: 'Washer, dryer, fridge and oven repairs. Diagnosis fee is waived if you go ahead with the repair.', tone: '#D6EEF2', services: [
    { id: 'washer', name: 'Washer or dryer repair', price: 159, duration: '1–2 hrs', includes: 'Diagnosis, labour; parts quoted' },
    { id: 'fridge', name: 'Fridge not cooling', price: 179, duration: '1–2 hrs', includes: 'Diagnosis, labour; parts quoted' },
  ] },
  { id: 'clean-coat', name: 'Clean Coat Painting', initials: 'CP', category: 'painting', area: 'Travis Heights', years: 12, team: 7, verified: true, insured: true, next: 'Mon · 8–12 pm', callout: 0, about: 'Interior painting with zero-VOC paint. Furniture moved and covered, cleanup included.', tone: '#E8E1F5', services: [
    { id: 'room', name: 'Paint one room (walls)', price: 449, duration: '1 day', includes: '2 coats, paint included' },
    { id: 'touchup', name: 'Touch-ups (half day)', price: 229, duration: '4 hrs', includes: 'Patch, prime, colour-match' },
  ] },
  { id: 'green-acre', name: 'Green Acre Yard Care', initials: 'GA', category: 'gardening', area: 'Allandale', years: 5, team: 6, verified: true, insured: true, next: 'Tomorrow · 7–9 am', callout: 0, about: 'Lawns, hedges and seasonal cleanups. Green waste hauled away.', tone: '#D5EFC7', services: [
    { id: 'mow', name: 'Mow and edge (up to 1/4 acre)', price: 59, duration: '1 hr', includes: 'Mow, edge, blow' },
    { id: 'cleanup', name: 'Seasonal cleanup', price: 189, duration: '3 hrs', includes: 'Leaves, beds, haul-away' },
  ] },
]

export const providerById = (id: string) => providers.find((p) => p.id === id)
export const categoryById = (id: string) => categories.find((c) => c.id === id)
export const fromPrice = (p: Provider) => Math.min(...p.services.map((s) => s.price))
export const usd = (n: number) => `$${n.toLocaleString('en-US')}`

export const TIME_WINDOWS = ['8–10 am', '10–12 pm', '12–2 pm', '2–4 pm', '4–6 pm'] as const

/** Jobs already on the staff app's list (sample customers, first names and areas only). */
export type StaffJob = { id: string; customer: string; initials: string; area: string; service: string; providerId: string; window: string; day: string; price: number; notes: string; status: JobStatus }
export type JobStatus = 'confirmed' | 'on_the_way' | 'arrived' | 'in_progress' | 'complete'
export const statusFlow: JobStatus[] = ['confirmed', 'on_the_way', 'arrived', 'in_progress', 'complete']
export const statusLabel: Record<JobStatus, string> = { confirmed: 'Confirmed', on_the_way: 'On the way', arrived: 'Arrived', in_progress: 'In progress', complete: 'Complete' }
export const nextAction: Record<JobStatus, string | null> = { confirmed: 'Start driving', on_the_way: 'Mark arrived', arrived: 'Start job', in_progress: 'Complete job', complete: null }

export const seedStaffJobs: StaffJob[] = [
  { id: 'job-1042', customer: 'Maria G.', initials: 'MG', area: 'Hyde Park', service: 'Unblock a drain', providerId: 'eastside-plumbing', window: '8–10 am', day: 'Today', price: 149, notes: 'Kitchen sink. Dog in the yard, use the front door.', status: 'complete' },
  { id: 'job-1043', customer: 'Devon R.', initials: 'DR', area: 'Mueller', service: 'Fix a leaking tap or pipe', providerId: 'eastside-plumbing', window: '10–12 pm', day: 'Today', price: 129, notes: 'Bathroom tap drips constantly.', status: 'in_progress' },
  { id: 'job-1044', customer: 'Priya S.', initials: 'PS', area: 'East Austin', service: 'Water heater flush and check', providerId: 'eastside-plumbing', window: '2–4 pm', day: 'Today', price: 189, notes: 'Garage unit, code for side gate in app.', status: 'confirmed' },
  { id: 'job-1045', customer: 'Tom W.', initials: 'TW', area: 'Windsor Park', service: 'Unblock a drain', providerId: 'eastside-plumbing', window: '4–6 pm', day: 'Today', price: 149, notes: 'Shower drain, slow for a week.', status: 'confirmed' },
  { id: 'job-1046', customer: 'Lena K.', initials: 'LK', area: 'Cherrywood', service: 'Fix a leaking tap or pipe', providerId: 'eastside-plumbing', window: '8–10 am', day: 'Tomorrow', price: 129, notes: '', status: 'confirmed' },
]

export const support = { phone: '(512) 555-0147', email: 'help@example.com' }
