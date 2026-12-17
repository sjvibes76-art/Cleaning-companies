import type { ExtraId, FrequencyId, ServiceTypeId } from '../utils/pricing';

// =============================================================================
// EASY-TO-EDIT BRAND CONFIGURATION
// Replace these placeholders with your own business information at any time.
// =============================================================================
export const BRAND_CONFIG = {
  businessName: 'BrightHome Cleaning', // [Business Name]
  tagline: 'Spotless Spaces. Happier Homes.',
  cityState: 'Austin, TX',
  serviceRegion: 'Austin, TX and surrounding areas',
  phone: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  smsHref: 'sms:+15551234567',
  email: 'hello@brighthomecleaning.com',
  address: '412 Congress Ave, Suite 300, Austin, TX 78701',
  hours: 'Mon-Sat 7:00 AM - 7:00 PM',
  foundedYear: 2014,
  insuranceCoverage: '$2M General Liability & Bonded',
  // Paste your logo image URL (PNG, SVG, JPG, or local path) below, or leave empty to use the built-in emblem
  logoUrl: '',
  logoAlt: 'BrightHome Cleaning logo',
  // Destination URL when clicking the header/footer logo ('#/' goes to Home, or set an external https:// URL)
  logoHref: '#/',
};

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_bright_living_1797531103826.jpg',
  teamCleaners: '/src/assets/images/team_friendly_cleaners_1797531103586.jpg',
  kitchenClean: '/src/assets/images/sparkling_kitchen_clean_1797531103063.jpg',
  bathroomClean: '/src/assets/images/sparkling_bathroom_clean_1797531105537.jpg',
  commercialOffice: '/src/assets/images/commercial_office_clean_1797531104931.jpg',
  moveOutRoom: '/src/assets/images/moveout_empty_room_1797531104479.jpg',
};

export interface ServiceItem {
  id: ServiceTypeId;
  slug: string;
  name: string;
  shortTitle: string;
  startingPrice: number;
  estimatedDuration: string;
  summary: string;
  whoItsFor: string;
  image: string;
  imageAlt: string;
  checklists: {
    room: string;
    tasks: string[];
  }[];
  recommendedAddOns: ExtraId[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'standard',
    slug: 'standard-cleaning',
    name: 'Standard House Cleaning',
    shortTitle: 'Standard Cleaning',
    startingPrice: 115,
    estimatedDuration: '2 - 3 hours',
    summary:
      'Consistent weekly, bi-weekly, or monthly upkeep that keeps kitchens, baths, bedrooms, and living areas fresh and dust-free.',
    whoItsFor:
      'Busy families, remote professionals, and recurring clients who want a reliably spotless home without giving up their weekends.',
    image: IMAGES.heroLiving,
    imageAlt: 'Bright sunlit modern living room and kitchen after standard cleaning',
    checklists: [
      {
        room: 'Kitchen & Dining',
        tasks: [
          'Sanitize countertops, backsplash, and sink basin',
          'Wipe exterior of refrigerator, oven, microwave, and dishwasher',
          'Clean inside microwave and polish chrome fixtures',
          'Sweep, vacuum, and damp-mop hard floors',
        ],
      },
      {
        room: 'Bathrooms',
        tasks: [
          'Scrub and disinfect toilets, tubs, showers, and glass doors',
          'Clean vanity tops, sinks, and polish mirrors streak-free',
          'Fold towels neatly and empty wastebaskets',
          'Sanitize tile floors and high-touch light switches',
        ],
      },
      {
        room: 'Bedrooms & Living Areas',
        tasks: [
          'Dust furniture, shelves, window sills, and ceiling fans',
          'Make beds with fresh linens (if left out) and straighten pillows',
          'Vacuum carpets, area rugs, and upholstery edges',
          'Wipe glass coffee tables and entry door glass',
        ],
      },
    ],
    recommendedAddOns: ['inside-fridge', 'laundry-fold', 'interior-windows'],
    faqs: [
      {
        question: 'Do I need to be home during a standard cleaning?',
        answer:
          'No. Most recurring clients provide a smart lock code, garage pin, or lockbox instructions so our vetted team can clean while you are away.',
      },
      {
        question: 'Do you bring your own supplies and HEPA vacuums?',
        answer:
          'Yes! Every crew arrives with EPA Safer Choice eco-friendly sprays, color-coded microfiber cloths, and hospital-grade HEPA vacuums.',
      },
    ],
  },
  {
    id: 'deep',
    slug: 'deep-cleaning',
    name: 'Deep Cleaning Service',
    shortTitle: 'Deep Cleaning',
    startingPrice: 195,
    estimatedDuration: '3.5 - 5 hours',
    summary:
      'Top-to-bottom restorative cleaning targeting soap scum, baked-on kitchen residue, baseboards, vents, and neglected corners.',
    whoItsFor:
      'First-time cleaning clients, seasonal spring resets, post-illness refreshes, or homes that have not been professionally detailed in 60+ days.',
    image: IMAGES.kitchenClean,
    imageAlt: 'Spotless modern kitchen with polished quartz island after deep cleaning',
    checklists: [
      {
        room: 'Detailed Kitchen Restoration',
        tasks: [
          'Hand-wash cabinet fronts, pulls, and range hood exterior',
          'Degrease stovetop grates, backsplash grout, and drip pans',
          'Descale faucet aerators and polish stainless steel appliances',
          'Hand-wipe kitchen baseboards, chair legs, and pantry door',
        ],
      },
      {
        room: 'Bathrooms & Tile Descaling',
        tasks: [
          'Remove hard-water buildup from glass shower enclosures and tile',
          'Scrub shower tracks, grout lines, and exhaust fan covers',
          'Sanitize vanity cabinet fronts and behind-toilet floor areas',
          'Polish all chrome, brass, or matte-black hardware',
        ],
      },
      {
        room: 'Whole-Home Detail',
        tasks: [
          'Hand-wipe all baseboards, door frames, and window sills',
          'Dust blinds slat-by-slat and clean air return vents',
          'Vacuum under cushions, sofa frames, and accessible under-bed areas',
          'Remove cobwebs from crown molding and recessed lighting',
        ],
      },
    ],
    recommendedAddOns: ['inside-oven', 'inside-fridge', 'baseboards-blinds'],
    faqs: [
      {
        question: 'What is the difference between Standard and Deep Cleaning?',
        answer:
          'Deep cleaning includes hand-washing baseboards, cabinet exteriors, blinds, vents, and intensive soap-scum/grease removal that takes roughly twice as long.',
      },
      {
        question: 'Should I book a Deep Clean before starting recurring service?',
        answer:
          'Yes, we recommend a Deep Clean on visit one to bring your home to a spotless baseline, followed by discounted Weekly or Bi-Weekly Standard visits.',
      },
    ],
  },
  {
    id: 'move',
    slug: 'move-in-move-out',
    name: 'Move-In / Move-Out Cleaning',
    shortTitle: 'Move-In / Move-Out',
    startingPrice: 255,
    estimatedDuration: '4 - 6 hours',
    summary:
      'Inspection-ready empty-home cleaning covering inside cabinets, drawers, closets, appliances, and baseboards for security deposits or new buyers.',
    whoItsFor:
      'Renters protecting their security deposit, homeowners preparing for listing photos, and families moving into a freshly sanitized home.',
    image: IMAGES.moveOutRoom,
    imageAlt: 'Empty sunlit living room with gleaming hardwood floors ready for move-in',
    checklists: [
      {
        room: 'Inside All Storage & Appliances',
        tasks: [
          'Wipe inside and outside of all kitchen and bathroom cabinets and drawers',
          'Clean inside closets, shelving, and laundry hookup alcoves',
          'Spot-clean interior walls, light switches, and outlet plates',
          'Scrub utility sinks, pantry shelves, and shelving tracks',
        ],
      },
      {
        room: 'Floors, Trim & Fixtures',
        tasks: [
          'Hand-wash baseboards, crown molding, and interior doors',
          'Clean window tracks, sills, and interior glass panes',
          'Detail ceiling fan blades, light fixtures, and HVAC grates',
          'Two-stage vacuum and microfiber damp-mop across all rooms',
        ],
      },
    ],
    recommendedAddOns: ['inside-oven', 'inside-fridge', 'cabinet-interiors'],
    faqs: [
      {
        question: 'Does the home need to be completely empty?',
        answer:
          'Ideally yes—furniture and boxes should be cleared out before arrival so our team can reach inside every cabinet, closet, and corner safely.',
      },
      {
        question: 'Do you offer a landlord or inspection checklist guarantee?',
        answer:
          'Yes. If your property manager flags any missed item on our checklist within 24 hours, we return promptly to re-clean it at no cost.',
      },
    ],
  },
  {
    id: 'commercial',
    slug: 'office-commercial',
    name: 'Office & Commercial Cleaning',
    shortTitle: 'Office / Commercial',
    startingPrice: 185,
    estimatedDuration: 'Custom schedule',
    summary:
      'Reliable after-hours or daytime janitorial care for Austin offices, clinics, fitness studios, retail storefronts, and private schools.',
    whoItsFor:
      'Office managers, medical practices, studio owners, and property teams seeking consistent uniformed crews and COI-backed reliability.',
    image: IMAGES.commercialOffice,
    imageAlt: 'Spotless modern corporate office conference room with glass walls',
    checklists: [
      {
        room: 'Workstations, Lobbies & Conference Rooms',
        tasks: [
          'Sanitize desks, reception counters, and shared conference tables',
          'Clean glass partitions, entry doors, and remove fingerprints',
          'Empty trash/recycling streams and replace liners',
          'Vacuum commercial carpet tiles and damp-mop hard lobbies',
        ],
      },
      {
        room: 'Breakrooms & Restrooms',
        tasks: [
          'Disinfect restrooms, partitions, dispensers, and chrome fixtures',
          'Restock paper towels, toilet tissue, and hand soap supplies',
          'Sanitize breakroom counters, sinks, coffee stations, and tables',
          'Disinfect high-touch door push-plates and elevator buttons',
        ],
      },
    ],
    recommendedAddOns: ['interior-windows', 'inside-fridge'],
    faqs: [
      {
        question: 'Can you provide a Certificate of Insurance (COI)?',
        answer:
          'Yes. We carry $2M general liability and workers compensation coverage and issue custom COIs naming your building management within 24 hours.',
      },
      {
        question: 'Do you clean after 6:00 PM or on weekends?',
        answer:
          'Yes, our commercial teams operate early mornings, evenings, and weekends so your staff and clients never experience disruption.',
      },
    ],
  },
  {
    id: 'post-construction',
    slug: 'post-construction',
    name: 'Post-Construction Cleaning',
    shortTitle: 'Post-Construction',
    startingPrice: 310,
    estimatedDuration: '5 - 7 hours',
    summary:
      'Fine drywall dust extraction, sticker and paint-fleck removal, and multi-pass HEPA detailing after remodels or new builds.',
    whoItsFor:
      'Custom home builders, remodelers, and homeowners finishing kitchen, bath, or whole-home renovations.',
    image: IMAGES.kitchenClean,
    imageAlt: 'Newly remodeled spotless white kitchen with stainless appliances',
    checklists: [
      {
        room: 'Fine Dust & Surface Safe-Care',
        tasks: [
          'HEPA vacuum walls, ceilings, trim, and recessed fixtures',
          'Safely remove manufacturer stickers and light adhesive from glass',
          'Detail inside brand-new cabinetry and drawer glides',
          'Clean window tracks, sliding door channels, and sills',
        ],
      },
      {
        room: 'Final Showcase Polish',
        tasks: [
          'Polish new stone countertops, stainless steel, and plumbing fixtures',
          'Damp-mop hardwood, LVP, or tile with pH-neutral stone-safe solutions',
          'Wipe light switch plates, outlet covers, and door hardware',
        ],
      },
    ],
    recommendedAddOns: ['interior-windows', 'cabinet-interiors', 'patio-sweep'],
    faqs: [
      {
        question: 'How soon after contractors finish should we book?',
        answer:
          'Schedule after all dusty trades (sanding, drywall, grout) are complete so fine dust does not settle back onto newly cleaned surfaces.',
      },
    ],
  },
  {
    id: 'airbnb',
    slug: 'airbnb-rental-turnover',
    name: 'Airbnb & Rental Turnover',
    shortTitle: 'Airbnb / Turnover',
    startingPrice: 125,
    estimatedDuration: '1.5 - 2.5 hours',
    summary:
      'Fast, hotel-grade turnover service between guest check-outs and check-ins, including bed linen staging, restocking, and photo verification.',
    whoItsFor:
      'Short-term rental hosts, Vrbo owners, and boutique property managers maintaining 5-star cleanliness ratings.',
    image: IMAGES.bathroomClean,
    imageAlt: 'Sparkling spa-like bathroom with neatly rolled white towels for rental turnover',
    checklists: [
      {
        room: 'Guest-Ready Staging & Turnover',
        tasks: [
          'Strip beds, launder/replace linens, and stage crisp hotel corners',
          'Restock toiletries, coffee pods, paper goods, and welcome kits',
          'Reset kitchenware, run/empty dishwasher, and sanitize surfaces',
          'Capture timestamped check-out damage & staging photos if needed',
        ],
      },
    ],
    recommendedAddOns: ['laundry-fold', 'inside-fridge', 'patio-sweep'],
    faqs: [
      {
        question: 'Can you handle tight 11 AM to 3 PM turnover windows?',
        answer:
          'Yes! Our turnover crews specialize in mid-day windows and alert you immediately if a previous guest left damage or missing items.',
      },
    ],
  },
  {
    id: 'carpet-window',
    slug: 'carpet-and-window-cleaning',
    name: 'Carpet & Window Cleaning',
    shortTitle: 'Carpet & Windows',
    startingPrice: 145,
    estimatedDuration: '2 - 3 hours',
    summary:
      'Low-moisture eco carpet spot-extraction and streak-free interior/reachable exterior window washing for maximum natural light.',
    whoItsFor:
      'Homeowners refreshing high-traffic bedrooms, pet owners tackling odors, and anyone brightening living spaces for spring or resale.',
    image: IMAGES.heroLiving,
    imageAlt: 'Crystal clear floor-to-ceiling windows and clean sunlit living room',
    checklists: [
      {
        room: 'Windows & Glass',
        tasks: [
          'Streak-free squeegee wash on interior glass panes and sliders',
          'Brush and vacuum window tracks, weep holes, and screens',
          'Polish patio glass doors and sidelights inside and out (ground level)',
        ],
      },
      {
        room: 'Carpets & Rugs',
        tasks: [
          'Pre-treat high-traffic lanes, pet spots, and beverage stains',
          'Hot-water / low-moisture eco extraction for fast 2-hour dry time',
          'Groom carpet fibers for an even, refreshed finish',
        ],
      },
    ],
    recommendedAddOns: ['baseboards-blinds', 'patio-sweep'],
    faqs: [
      {
        question: 'How long do carpets take to dry?',
        answer:
          'With our low-moisture extraction system, most carpets and area rugs dry completely within 2 to 3 hours.',
      },
    ],
  },
];

export interface PricingTier {
  id: ServiceTypeId;
  name: string;
  subtitle: string;
  basePrice: number;
  popular?: boolean;
  description: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'standard',
    name: 'Standard Clean',
    subtitle: 'Ideal for routine weekly or bi-weekly upkeep',
    basePrice: 115,
    description: 'Everything needed to keep bedrooms, baths, kitchen, and living rooms spotless week after week.',
    features: [
      'Kitchen counters, sink, stovetop & appliance exteriors',
      'Bathroom toilets, showers, tubs, mirrors & vanities',
      'All hard floors vacuumed & microfiber damp-mopped',
      'Carpets vacuumed & furniture surfaces dusted',
      'Trash emptied & beds neatly straightened',
    ],
  },
  {
    id: 'deep',
    name: 'Deep Clean',
    subtitle: 'Our #1 choice for first-time visits & seasonal resets',
    basePrice: 195,
    popular: true,
    description: 'Intensive top-to-bottom detailing that removes buildup from trim, cabinets, grout, and hard-to-reach corners.',
    features: [
      'Everything in Standard Clean included',
      'Hand-washed baseboards, door frames & window sills',
      'Cabinet exteriors & range hood degreased',
      'Hard-water shower glass & tile grout descaled',
      'Blinds, ceiling fans & air vents detailed',
    ],
  },
  {
    id: 'move',
    name: 'Premium / Move-Out',
    subtitle: 'Complete empty-home turnover & inspection prep',
    basePrice: 255,
    description: 'Designed for empty homes, lease handovers, and new move-ins requiring inside-storage sanitization.',
    features: [
      'Everything in Deep Clean included',
      'Inside all empty kitchen & bathroom cabinets/drawers',
      'Inside closets, pantry shelves & laundry alcoves',
      'Window tracks, interior glass & spot wall-washing',
      '24-hour landlord inspection re-clean guarantee',
    ],
  },
];

export const RECURRING_TIERS: {
  id: FrequencyId;
  label: string;
  badge: string;
  discountLabel: string;
}[] = [
  { id: 'onetime', label: 'One-Time', badge: 'Standard rate', discountLabel: 'No commitment' },
  { id: 'weekly', label: 'Weekly', badge: 'Save 20%', discountLabel: '20% off every clean' },
  { id: 'biweekly', label: 'Bi-Weekly', badge: 'Save 15%', discountLabel: '15% off · Most popular' },
  { id: 'monthly', label: 'Monthly', badge: 'Save 10%', discountLabel: '10% off every clean' },
];

export const QUOTE_EXTRAS: { id: ExtraId; label: string; price: number; note: string }[] = [
  { id: 'inside-fridge', label: 'Inside Refrigerator', price: 35, note: 'Shelves, crisper drawers & seals' },
  { id: 'inside-oven', label: 'Inside Oven', price: 40, note: 'Racks, glass door & baked-on residue' },
  { id: 'interior-windows', label: 'Interior Windows', price: 55, note: 'Up to 12 panes, sills & tracks' },
  { id: 'laundry-fold', label: 'Laundry Wash & Fold', price: 30, note: '1 full load washed, dried & folded' },
  { id: 'baseboards-blinds', label: 'Baseboards & Blinds', price: 45, note: 'Hand-wiped trim & blind slats' },
  { id: 'cabinet-interiors', label: 'Inside Empty Cabinets', price: 50, note: 'Kitchen & bath interior shelving' },
  { id: 'patio-sweep', label: 'Patio / Porch Sweep', price: 35, note: 'Sweep deck & wipe patio furniture' },
];

export interface GalleryItem {
  id: string;
  category: 'Kitchen' | 'Bathroom' | 'Living Room' | 'Office' | 'Move-Out';
  title: string;
  location: string;
  duration: string;
  serviceUsed: string;
  summary: string;
  afterImage: string;
  beforeTreatment: 'grease' | 'hardwater' | 'clutter' | 'dust' | 'scuff';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-kitchen',
    category: 'Kitchen',
    title: 'Quartz Island & Stainless Range Restoration',
    location: 'Westlake Hills, TX',
    duration: '3.5 hrs',
    serviceUsed: 'Deep Cleaning + Inside Oven',
    summary: 'Removed cooked-on range grease, dull water rings on quartz, and cabinet fingerprints for a mirror-bright finish.',
    afterImage: IMAGES.kitchenClean,
    beforeTreatment: 'grease',
  },
  {
    id: 'gal-bath',
    category: 'Bathroom',
    title: 'Frameless Glass Shower & Double Vanity',
    location: 'Zilker, Austin',
    duration: '2.5 hrs',
    serviceUsed: 'Deep Cleaning',
    summary: 'Eliminated calcium soap haze from frameless glass and restored grout lines and chrome fixtures to spotless shine.',
    afterImage: IMAGES.bathroomClean,
    beforeTreatment: 'hardwater',
  },
  {
    id: 'gal-living',
    category: 'Living Room',
    title: 'Open-Concept Living & Hardwood Refresh',
    location: 'Round Rock, TX',
    duration: '2.5 hrs',
    serviceUsed: 'Bi-Weekly Standard Clean',
    summary: 'Extracted pet hair from upholstery and area rugs, polished oak floors, and washed interior patio glass.',
    afterImage: IMAGES.heroLiving,
    beforeTreatment: 'dust',
  },
  {
    id: 'gal-office',
    category: 'Office',
    title: 'Downtown Suite Glass & Conference Room',
    location: 'Downtown Austin',
    duration: '3 hrs',
    serviceUsed: 'Commercial Nightly Care',
    summary: 'Cleared smudges off 40 feet of conference glass, sanitized workstations, and burnished sealed concrete floors.',
    afterImage: IMAGES.commercialOffice,
    beforeTreatment: 'clutter',
  },
  {
    id: 'gal-moveout',
    category: 'Move-Out',
    title: 'Full Deposit Move-Out Turnkey Prep',
    location: 'Cedar Park, TX',
    duration: '5 hrs',
    serviceUsed: 'Move-In / Move-Out Clean',
    summary: 'Hand-wiped all baseboards, scoured window tracks, and neutralized scuff marks on oak floors prior to landlord walkthrough.',
    afterImage: IMAGES.moveOutRoom,
    beforeTreatment: 'scuff',
  },
];

export interface ServiceAreaItem {
  city: string;
  neighborhoods: string[];
  zips: string[];
  description: string;
}

export const SERVICE_AREAS: ServiceAreaItem[] = [
  {
    city: 'Central & Downtown Austin',
    neighborhoods: ['Downtown', 'Zilker', 'Barton Hills', 'Clarksville', 'Hyde Park', 'Mueller'],
    zips: ['78701', '78702', '78703', '78704', '78705', '78722', '78723', '78751'],
    description: 'Same-week residential condos, historic bungalows, and downtown commercial suites.',
  },
  {
    city: 'Westlake Hills & Rollingwood',
    neighborhoods: ['Westlake Hills', 'Rollingwood', 'Barton Creek', 'Rob Roy'],
    zips: ['78746', '78733', '78735'],
    description: 'Dedicated 3-person teams experienced with natural stone, custom millwork, and larger estates.',
  },
  {
    city: 'North Austin & Domain',
    neighborhoods: ['Allandale', 'Crestview', 'Great Hills', 'Arboretum', 'The Domain'],
    zips: ['78731', '78756', '78757', '78758', '78759'],
    description: 'Flexible weekday recurring visits and modern apartment/townhome turnover services.',
  },
  {
    city: 'Round Rock & Pflugerville',
    neighborhoods: ['Teravista', 'Forest Creek', 'Brushy Creek', 'Blackhawk'],
    zips: ['78664', '78665', '78681', '78660'],
    description: 'Family-friendly eco cleaning with pet-safe products and consistent assigned teams.',
  },
  {
    city: 'Cedar Park & Leander',
    neighborhoods: ['Twin Creeks', 'Buttercup Creek', 'Crystal Falls', 'Travisso'],
    zips: ['78613', '78641', '78750'],
    description: 'Deep cleans, post-remodel detailing, and bi-weekly upkeep across Northwest metro.',
  },
  {
    city: 'Lakeway & South Austin',
    neighborhoods: ['Lakeway', 'Bee Cave', 'Steiner Ranch', 'Circle C Ranch', 'Sunset Valley'],
    zips: ['78732', '78734', '78738', '78745', '78748', '78749'],
    description: 'Vacation rental turnovers, lakefront home maintenance, and move-out checklists.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  service: string;
  platform: 'Google' | 'Yelp' | 'Nextdoor' | 'Thumbtack';
  rating: number;
  date: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    name: 'Hannah Morales',
    city: 'Zilker, Austin',
    service: 'Bi-Weekly Standard Clean',
    platform: 'Google',
    rating: 5,
    date: 'November 2026',
    quote:
      'Before BrightHome, we spent every Sunday afternoon scrubbing baths. Our same two-person crew has visited every other Thursday for 14 months—the kitchen quartz and kids bathroom look hotel-fresh every single time.',
  },
  {
    id: 'rev-2',
    name: 'David & Priya Patel',
    city: 'Westlake Hills, TX',
    service: 'Deep Cleaning',
    platform: 'Nextdoor',
    rating: 5,
    date: 'November 2026',
    quote:
      'We booked a Deep Clean before hosting family for the holidays. They spent extra time descaling our glass shower doors and hand-wiping every baseboard without any harsh chemical smell around our golden retriever.',
  },
  {
    id: 'rev-3',
    name: 'Marcus Thornton',
    city: 'Round Rock, TX',
    service: 'Move-Out Cleaning',
    platform: 'Yelp',
    rating: 5,
    date: 'October 2026',
    quote:
      'Used BrightHome for our lease move-out and got 100% of our $2,800 security deposit back. The oven and inside cabinets looked brand new during the property manager walkthrough.',
  },
  {
    id: 'rev-4',
    name: 'Claire Bennett, Practice Manager',
    city: 'Downtown Austin',
    service: 'Office & Clinic Cleaning',
    platform: 'Google',
    rating: 5,
    date: 'October 2026',
    quote:
      'Our pediatric dental waiting room and exam suites require spotless reliability. Their evening crew follows our checklist to the letter and sent our COI the same day we signed up.',
  },
  {
    id: 'rev-5',
    name: 'Trevor & Lauren Kim',
    city: 'Cedar Park, TX',
    service: 'Post-Construction Clean',
    platform: 'Thumbtack',
    rating: 5,
    date: 'September 2026',
    quote:
      'After a 3-month kitchen remodel, drywall dust was inside every drawer. BrightHome extracted every speck of dust with HEPA vacuums and made our new brass fixtures shine.',
  },
  {
    id: 'rev-6',
    name: 'Sofia Alvarez',
    city: 'Lakeway, TX',
    service: 'Airbnb Turnover',
    platform: 'Google',
    rating: 5,
    date: 'September 2026',
    quote:
      'Managing two short-term rentals remotely used to be stressful. BrightHome hits every 11 AM to 3 PM turnover window, stages the towels, and texts photos if anything needs restocking.',
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  image: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ultimate-spring-cleaning-checklist',
    title: 'The Complete 30-Point Spring Cleaning Checklist for Busy Homes',
    category: 'Checklists',
    readTime: '5 min read',
    publishedAt: 'October 2026',
    author: 'Elena Vance, Operations Lead',
    image: IMAGES.heroLiving,
    excerpt:
      'A room-by-room order of operations that prevents re-dusting floors and cuts your weekend deep-clean time in half.',
    sections: [
      {
        heading: 'Always Clean Top-to-Bottom, Dry-to-Wet',
        paragraphs: [
          'The biggest mistake homeowners make during a seasonal reset is vacuuming or mopping before dusting ceiling fans and blinds. Gravity pulls fine dust downward—so finishing upper trim first keeps you from cleaning the same floor twice.',
        ],
        bullets: [
          'Start with ceiling fans, crown molding, and HVAC return vents using a damp microfiber duster.',
          'Wipe window tracks and blind slats before misting glass with an ammonia-free cleaner.',
          'Finish each room by edging carpets and damp-mopping hard floors last.',
        ],
      },
      {
        heading: 'High-Impact Kitchen & Bath Zones',
        paragraphs: [
          'Concentrate 60% of your energy on grease and mineral buildup. Soaking range hood filters in warm baking soda water while you scrub bathroom tile lets chemistry do the elbow grease for you.',
        ],
      },
    ],
  },
  {
    slug: 'move-out-cleaning-security-deposit-guide',
    title: 'How to Pass a Move-Out Walkthrough and Protect Your Security Deposit',
    category: 'Moving Guides',
    readTime: '4 min read',
    publishedAt: 'September 2026',
    author: 'Marcus Delgado, Quality Trainer',
    image: IMAGES.moveOutRoom,
    excerpt:
      'The five overlooked areas property managers inspect first—from oven glass to closet tracks and baseboard corners.',
    sections: [
      {
        heading: 'The 5 Spots Landlords Check First',
        paragraphs: [
          'Even tidy tenants lose deposit deductions when inside-appliance and storage zones get skipped during the chaos of moving day.',
        ],
        bullets: [
          'Inside the oven door glass and broiler drawer.',
          'Top of the refrigerator and rubber door gaskets.',
          'Bathroom vanity drawers (hair and powder buildup).',
          'Sliding patio door tracks and window sills.',
          'Scuff marks along hallway baseboards and light switch plates.',
        ],
      },
    ],
  },
  {
    slug: 'eco-friendly-kitchen-sanitizing',
    title: 'Safe, Plant-Based Kitchen Sanitizing Around Kids and Pets',
    category: 'Eco Cleaning',
    readTime: '4 min read',
    publishedAt: 'August 2026',
    author: 'BrightHome Safety Team',
    image: IMAGES.kitchenClean,
    excerpt:
      'Why quaternary ammonium and harsh bleach sprays linger on quartz countertops—and what EPA Safer Choice alternatives work better.',
    sections: [
      {
        heading: 'Why Dwell Time Matters More Than Harsh Fumes',
        paragraphs: [
          'Hospital-grade botanical disinfectants use thyme oil or hydrogen peroxide to break down kitchen bacteria without leaving toxic residue where kids set snacks or pets lick dropped crumbs. Let the spray sit for 60 seconds before wiping with a clean folded microfiber cloth.',
        ],
      },
    ],
  },
  {
    slug: 'office-cleanliness-productivity',
    title: 'High-Touch Office Sanitizing: Reducing Sick Days Year-Round',
    category: 'Commercial Care',
    readTime: '3 min read',
    publishedAt: 'July 2026',
    author: 'BrightHome Commercial Division',
    image: IMAGES.commercialOffice,
    excerpt:
      'A practical breakdown of daily vs. weekly janitorial tasks for 10-to-100 person offices, clinics, and studios.',
    sections: [
      {
        heading: 'Focus on Shared Touchpoints',
        paragraphs: [
          'Breakroom refrigerator handles, conference room remotes, and restroom faucets account for over 80% of workplace cross-contamination. Color-coded microfiber cloths ensure restroom cloths never touch breakroom surfaces.',
        ],
      },
    ],
  },
];

export const PRINTABLE_CHECKLIST_ROOMS: {
  room: string;
  items: { id: string; text: string; type: 'Standard' | 'Deep' }[];
}[] = [
  {
    room: 'Kitchen',
    items: [
      { id: 'k1', text: 'Clear & sanitize all countertops and backsplash', type: 'Standard' },
      { id: 'k2', text: 'Scrub sink, drain basket & polish faucet', type: 'Standard' },
      { id: 'k3', text: 'Clean stovetop grates, microwave inside/out & fridge exterior', type: 'Standard' },
      { id: 'k4', text: 'Degrease range hood filter & wipe cabinet fronts', type: 'Deep' },
      { id: 'k5', text: 'Empty & sanitize refrigerator shelves and crisper drawers', type: 'Deep' },
      { id: 'k6', text: 'Sweep & damp-mop kitchen floor and kickboards', type: 'Standard' },
    ],
  },
  {
    room: 'Bathrooms',
    items: [
      { id: 'b1', text: 'Scrub & disinfect toilet bowl, seat, hinges & base', type: 'Standard' },
      { id: 'b2', text: 'Wash vanity sink, countertop & polish mirrors streak-free', type: 'Standard' },
      { id: 'b3', text: 'Descale glass shower enclosure, tile walls & tub', type: 'Deep' },
      { id: 'b4', text: 'Dust exhaust fan cover & wipe towel bars', type: 'Deep' },
      { id: 'b5', text: 'Mop bathroom floor & wipe baseboards', type: 'Standard' },
    ],
  },
  {
    room: 'Bedrooms & Living',
    items: [
      { id: 'l1', text: 'Dust ceiling fans, light fixtures & high corners', type: 'Deep' },
      { id: 'l2', text: 'Wipe window sills, blinds & interior glass doors', type: 'Deep' },
      { id: 'l3', text: 'Dust bookshelves, TV stand, tables & lamp shades', type: 'Standard' },
      { id: 'l4', text: 'Make beds, fluff cushions & tidy throws', type: 'Standard' },
      { id: 'l5', text: 'Vacuum carpets, under sofa cushions & mop hardwood', type: 'Standard' },
    ],
  },
];

export const FAQ_ITEMS: {
  category: 'Pricing' | 'Supplies & Eco' | 'Pets & Access' | 'Scheduling' | 'Safety';
  question: string;
  answer: string;
}[] = [
  {
    category: 'Pricing',
    question: 'How is my cleaning price calculated?',
    answer:
      'Pricing is transparent and based on service type (Standard, Deep, or Move-Out), number of bedrooms and bathrooms, and any optional add-ons like inside oven or refrigerator cleaning. Recurring Weekly (20% off), Bi-Weekly (15% off), and Monthly (10% off) discounts apply automatically.',
  },
  {
    category: 'Pricing',
    question: 'Are there any hidden fees or long-term contracts?',
    answer:
      'Never. You see your full itemized estimate before booking, and recurring services can be paused, rescheduled, or canceled anytime with zero penalty.',
  },
  {
    category: 'Supplies & Eco',
    question: 'Do I need to provide cleaning supplies or a vacuum?',
    answer:
      'No! Our teams arrive fully equipped with EPA Safer Choice eco-friendly cleaners, fresh color-coded microfiber cloths (never cross-used between bathrooms and kitchens), and HEPA-filtered vacuums.',
  },
  {
    category: 'Supplies & Eco',
    question: 'Are your products safe for marble, quartz, and hardwood?',
    answer:
      'Yes. We carry pH-neutral stone and hardwood-safe formulas—never abrasive powders, vinegar on marble, or wax-buildup polishes.',
  },
  {
    category: 'Pets & Access',
    question: 'Is your cleaning safe for dogs and cats?',
    answer:
      'Absolutely. We love pets! Our plant-derived solutions leave zero harsh chemical residue. Just note any pets in your booking instructions so our team keeps doors secure.',
  },
  {
    category: 'Pets & Access',
    question: 'How do your cleaners enter my home if I am at work?',
    answer:
      'You can share a smart-lock PIN, garage keypad code, hidden lockbox code, or concierge instructions securely during booking. All access notes are restricted to your assigned crew.',
  },
  {
    category: 'Scheduling',
    question: 'What is your 24-hour cancellation and reschedule policy?',
    answer:
      'Plans change—you can reschedule or cancel free of charge up to 24 hours before your appointment window. Cancellations under 24 hours incur a modest $45 late-schedule fee to compensate the reserved crew.',
  },
  {
    category: 'Safety',
    question: 'Are your cleaners background-checked, insured, and W-2 employees?',
    answer:
      'Yes. Every cleaner is a trained, uniformed W-2 employee (never unvetted gig contractors) who passes a 7-year multi-state background check, reference verification, and is covered under our $2M liability and bond policy.',
  },
  {
    category: 'Safety',
    question: 'What happens if something is missed during my clean?',
    answer:
      'We back every visit with our 100% Happiness Guarantee. Notify us within 24 hours of your service and we will send a crew back promptly to re-clean the area free of charge.',
  },
];

export const CAREER_POSITIONS = [
  {
    id: 'pos-res',
    title: 'Residential Cleaning Specialist',
    type: 'Full-Time or Part-Time · Day Shifts (No Nights/Sundays)',
    pay: '$21 - $26 / hr + 100% of tips',
    summary:
      'Join a supportive 2-person crew delivering spotless home cleanings across Austin. Paid training, company vehicle/mileage reimbursement, and weekly direct deposit.',
  },
  {
    id: 'pos-lead',
    title: 'Commercial Team Lead',
    type: 'Full-Time · Evening Shifts (Mon-Fri)',
    pay: '$24 - $29 / hr + bonus',
    summary:
      'Lead a 3-person janitorial crew serving corporate offices and medical clinics. Responsible for supply staging, quality walk-throughs, and client key security.',
  },
  {
    id: 'pos-qa',
    title: 'Field Quality Inspector & Trainer',
    type: 'Full-Time · Mon-Sat',
    pay: '$52,000 - $60,000 / yr + vehicle allowance',
    summary:
      'Coach new hires on our 48-point cleaning protocol, conduct random quality checks, and ensure new client walk-throughs exceed expectations.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Elena Vance',
    role: 'Founder & Managing Director',
    bio: 'Started BrightHome in Austin in 2014 with a focus on living wages, eco-safe chemistry, and predictable checklists.',
  },
  {
    name: 'Marcus Delgado',
    role: 'Director of Training & Quality',
    bio: '12 years in hospitality housekeeping; oversees our 40-hour hands-on certification program and 48-point inspections.',
  },
  {
    name: 'Kelsey Brooks',
    role: 'Client Experience Lead',
    bio: 'Coordinates scheduling, custom commercial walkthroughs, and ensures every 24-hour guarantee request is resolved same-day.',
  },
];
