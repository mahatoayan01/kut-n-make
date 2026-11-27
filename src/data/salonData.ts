export type ServiceCategory =
  | 'Hair'
  | 'Color & Treatments'
  | 'Bridal & Makeup'
  | 'Nails'
  | 'Skin, Waxing & Threading'
  | "Men's Grooming";

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface SalonImageItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Interior' | 'Bridal & Styling' | 'Transformations' | 'Treatment Rooms' | 'Exterior' | 'Sample Services';
  isSample: boolean;
  sourceLabel: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  durationMins: number;
  priceDisplay: string;
  priceNote: string;
  bookingDepositInr: number; // Demo reservation deposit (editable placeholder)
  imageSrc: string;
  imageAlt: string;
  isSampleImage: boolean;
  popular?: boolean;
}

export interface PackageItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  highlights: string[];
  priceDisplay: string;
  durationLabel: string;
  isPlaceholderPrice: boolean;
  recommendedStylist: string;
  imageSrc: string;
  imageAlt: string;
  isSampleImage: boolean;
}

export interface StylistMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  specialty: string;
  noteFromReviews: string;
  availableFor: ServiceCategory[];
}

export interface CustomerReview {
  id: string;
  author: string;
  rating: number;
  relativeTime: string;
  text: string;
  tags?: string[];
  badge?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface InstagramPlaceholderPost {
  id: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
  tag: string;
  isSampleImage: boolean;
}

export interface BookingRecord {
  id: string;
  createdAt: string;
  appointmentDate: string; // YYYY-MM-DD
  timeSlot: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  stylistName: string;
  services: {
    id: string;
    name: string;
    durationMins: number;
    priceDisplay: string;
    depositInr: number;
  }[];
  notes: string;
  status: BookingStatus;
  payment: {
    method: string;
    amountInr: number;
    status: 'Demo Paid' | 'Pay at Salon' | 'Refunded (Demo)';
    reference: string;
    paidAt: string;
  };
}

/**
 * MASTER EDITABLE SALON DATA FILE
 * All business info, images, services, hours, reviews, team, FAQ, and demo bookings
 * live here for easy editing.
 *
 * Placeholders are clearly marked with `PLACEHOLDER` or `[Edit ...]` so you can
 * update missing details such as exact rate cards, Instagram handle, or email.
 */
export const SALON_INFO = {
  name: 'Kut n Make Salon',
  fullTitle: 'Kut & Make Salon & Academy',
  subtitleDevanagari: 'कूट मेक सैलून',
  tagline: 'Consultative Hair Craft, Bridal Artistry & Total Care in Byculla East',
  establishedNote: 'Led by Shirin Merchant · 25+ years in hair & makeup (per client reviews)',
  categoryLabel: 'Unisex Beauty Parlour · Salon & Academy',
  rating: 4.1,
  reviewCount: 95,
  address: {
    line1: 'Yusuf Chambers, Ground Floor Shop No. 4 & 5',
    line2: 'Dr. Ambedkar Road, Opp. Gloria Church',
    area: 'Byculla East, Mumbai, Maharashtra 400027',
    plusCode: 'XRGM+4C Mumbai, Maharashtra',
    coordinates: { lat: 18.9753431, lng: 72.8335119 },
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Kut%20n%20Make%20Salon&query_place_id=ChIJ5RVxY0PO5zsRyVXLPb5Pl0s',
    embedMapUrl:
      'https://www.google.com/maps?q=18.9753431,72.8335119&z=17&output=embed',
  },
  contact: {
    phoneDisplay: '098211 70277',
    phoneHref: 'tel:+919821170277',
    whatsappLink: 'https://wa.link/60c5zd',
    emailPlaceholder: 'hello@kutnmakesalon.in', // PLACEHOLDER — replace with official salon email
    emailIsPlaceholder: true,
    instagramHandlePlaceholder: '@kutnmakesalon', // PLACEHOLDER — not listed on Google Maps
    instagramUrlPlaceholder: 'https://www.instagram.com/', // PLACEHOLDER — add official IG profile URL
    facebookUrlPlaceholder: 'https://www.facebook.com/', // PLACEHOLDER — add official FB page URL
    socialsArePlaceholder: true,
  },
  hours: [
    { day: 'Monday', hours: 'Closed', isClosed: true },
    { day: 'Tuesday', hours: '10:30 AM – 7:30 PM', isClosed: false },
    { day: 'Wednesday', hours: '10:30 AM – 7:30 PM', isClosed: false },
    { day: 'Thursday', hours: '10:30 AM – 7:30 PM', isClosed: false },
    { day: 'Friday', hours: '10:30 AM – 7:30 PM', isClosed: false },
    { day: 'Saturday', hours: '10:30 AM – 7:30 PM', isClosed: false },
    { day: 'Sunday', hours: '10:30 AM – 7:30 PM', isClosed: false },
  ],
  amenities: [
    'Appointments recommended',
    'Credit & Debit Cards accepted',
    'Google Pay & NFC mobile payments',
    'Restroom available',
    'Good for kids',
  ],
  accessibilityNote:
    'Ground-floor storefront at Yusuf Chambers opp. Gloria Church; entrance includes steps (not wheelchair-accessible, per Google Maps listing).',
};

export const OWNER_DEMO_CREDENTIALS = {
  email: 'owner@kutnmake.demo',
  passcode: 'KutNMake2026!',
  note: 'Demo-only client-side owner login for reviewing sample bookings & statuses.',
};

export const SALON_GALLERY: SalonImageItem[] = [
  {
    id: 'img-interior-floor',
    src: '/images/kut-n-make-interior-floor.jpg',
    alt: 'Main styling floor at Kut n Make Salon with espresso leather chairs and gold-framed backlit mirrors',
    caption: 'Main Styling Floor — Gold-framed LED mirrors & espresso chairs',
    category: 'Interior',
    isSample: false,
    sourceLabel: 'Google Maps · Salon Photo',
  },
  {
    id: 'img-bridal-updo',
    src: '/images/kut-n-make-bridal-updo-01.jpg',
    alt: 'Voluminous bridal hair updo with pearl floral hairpins and eye makeup at Kut n Make Salon',
    caption: 'Bridal Hair & Makeup — Textured pearl updo',
    category: 'Bridal & Styling',
    isSample: false,
    sourceLabel: 'Google Maps · Salon Photo',
  },
  {
    id: 'img-evening-chignon',
    src: '/images/kut-n-make-evening-chignon-02.jpg',
    alt: 'Sculpted low chignon bun with crystal and pearl floral hairpins styled at Kut n Make Salon',
    caption: 'Reception & Sangeet Chignon — Sculpted low bun',
    category: 'Bridal & Styling',
    isSample: false,
    sourceLabel: 'Google Maps · Salon Photo',
  },
  {
    id: 'img-haircut-transformation',
    src: '/images/kut-n-make-haircut-transformation.jpg',
    alt: 'Four-angle before and after short layered bob haircut transformation at Kut n Make Salon',
    caption: 'Haircut Transformation — Before & After layered bob',
    category: 'Transformations',
    isSample: false,
    sourceLabel: 'Google Maps · Salon Photo',
  },
  {
    id: 'img-client-color',
    src: '/images/kut-n-make-hair-color-cut-client.jpg',
    alt: 'Client inside Kut n Make Salon showcasing warm brown hair color and layered cut',
    caption: 'Client Result — Warm dimensional color & layered cut',
    category: 'Transformations',
    isSample: false,
    sourceLabel: 'Google Maps · Client Review Photo',
  },
  {
    id: 'img-reception',
    src: '/images/kut-n-make-reception-lounge.jpg',
    alt: 'Reception counter and cushioned waiting lounge inside Kut n Make Salon Byculla East',
    caption: 'Reception & Consultation Lounge',
    category: 'Interior',
    isSample: false,
    sourceLabel: 'Google Maps · Salon Photo',
  },
  {
    id: 'img-vanity-wash',
    src: '/images/kut-n-make-makeup-vanity-wash.jpg',
    alt: 'Hollywood bulb-lit makeup vanity mirror and backwash shampoo chairs at Kut n Make Salon',
    caption: 'Bridal Makeup Vanity & Backwash Zone',
    category: 'Interior',
    isSample: false,
    sourceLabel: 'Google Maps · Salon Photo',
  },
  {
    id: 'img-pedicure-spa',
    src: '/images/kut-n-make-pedicure-spa.jpg',
    alt: 'Pedicure spa bench with warm terracotta herringbone wall and glass block window',
    caption: 'Manicure & Pedicure Lounge',
    category: 'Treatment Rooms',
    isSample: false,
    sourceLabel: 'Google Maps · Salon Photo',
  },
  {
    id: 'img-skin-room',
    src: '/images/kut-n-make-skin-facial-room.jpg',
    alt: 'Private facial, waxing, and skin treatment cabin at Kut n Make Salon',
    caption: 'Private Skin & Waxing Cabin',
    category: 'Treatment Rooms',
    isSample: false,
    sourceLabel: 'Google Maps · Salon Photo',
  },
  {
    id: 'img-corridor',
    src: '/images/kut-n-make-treatment-corridor.jpg',
    alt: 'Corridor leading to private beauty treatment rooms with frosted floral glass and emerald door hardware',
    caption: 'Treatment Suite Corridor',
    category: 'Treatment Rooms',
    isSample: false,
    sourceLabel: 'Google Maps · Salon Photo',
  },
  {
    id: 'img-exterior-day',
    src: '/images/kut-n-make-exterior-day.jpg',
    alt: 'Daytime street view of Kut n Make Salon cream storefront with gold lettering and sage-green trim',
    caption: 'Storefront — Yusuf Chambers, opp. Gloria Church (Day)',
    category: 'Exterior',
    isSample: false,
    sourceLabel: 'Google Maps · Street View',
  },
  {
    id: 'img-exterior-night',
    src: '/images/kut-n-make-exterior-night.jpg',
    alt: 'Illuminated KUT & MAKE SALON storefront signage at night in Byculla East',
    caption: 'Storefront — Evening LED Signage',
    category: 'Exterior',
    isSample: false,
    sourceLabel: 'Google Maps · Salon Photo',
  },
  {
    id: 'img-sample-keratin',
    src: '/images/kut-n-make-sample-keratin-treatment.jpg',
    alt: 'Sample image illustrating glossy smooth hair after a keratin smoothing treatment',
    caption: 'Sample Image — Keratin & Smoothing Finish (Replace with salon photo)',
    category: 'Sample Services',
    isSample: true,
    sourceLabel: 'Sample Image (AI-generated placeholder)',
  },
  {
    id: 'img-sample-nails',
    src: '/images/kut-n-make-sample-nail-art.jpg',
    alt: 'Sample image illustrating minimalist champagne gel manicure and gold foil nail art',
    caption: 'Sample Image — Gel Manicure & Nail Art (Replace with salon photo)',
    category: 'Sample Services',
    isSample: true,
    sourceLabel: 'Sample Image (AI-generated placeholder)',
  },
  {
    id: 'img-sample-facial',
    src: '/images/kut-n-make-sample-skin-facial.jpg',
    alt: 'Sample image illustrating calm botanical facial and skin care ritual',
    caption: 'Sample Image — Skin Care & Facial Ritual (Replace with salon photo)',
    category: 'Sample Services',
    isSample: true,
    sourceLabel: 'Sample Image (AI-generated placeholder)',
  },
  {
    id: 'img-sample-grooming',
    src: '/images/kut-n-make-sample-mens-grooming.jpg',
    alt: 'Sample image illustrating unisex men’s hair cutting tools and warm oak grooming station',
    caption: 'Sample Image — Men’s Hair & Grooming (Replace with salon photo)',
    category: 'Sample Services',
    isSample: true,
    sourceLabel: 'Sample Image (AI-generated placeholder)',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Hair',
  'Color & Treatments',
  'Bridal & Makeup',
  'Nails',
  'Skin, Waxing & Threading',
  "Men's Grooming",
];

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'svc-precision-haircut',
    name: 'Signature Consultation Haircut & Styling',
    category: 'Hair',
    description:
      'Face-framing consultation with Shirin or Leena, wash, precision cut, and polished blow-dry tailored to your texture and daily routine.',
    durationMins: 60,
    priceDisplay: '₹1,500 – ₹2,000',
    priceNote: 'Client-reported range on Google Maps · final quote by length/stylist',
    bookingDepositInr: 500,
    imageSrc: '/images/kut-n-make-haircut-transformation.jpg',
    imageAlt: 'Before and after layered haircut transformation at Kut n Make Salon',
    isSampleImage: false,
    popular: true,
  },
  {
    id: 'svc-occasion-styling',
    name: 'Occasion Updo, Chignon & Blow-Dry',
    category: 'Hair',
    description:
      'Sculpted low buns, textured curls, or bouncy blow-outs crafted for weddings, receptions, and family celebrations.',
    durationMins: 60,
    priceDisplay: 'On consultation [Edit price]',
    priceNote: 'Placeholder — add exact starting price in salonData.ts',
    bookingDepositInr: 500,
    imageSrc: '/images/kut-n-make-evening-chignon-02.jpg',
    imageAlt: 'Low chignon hairstyle with crystal floral pins at Kut n Make Salon',
    isSampleImage: false,
    popular: true,
  },
  {
    id: 'svc-hair-color',
    name: 'Consultative Hair Color & Dimensional Gloss',
    category: 'Color & Treatments',
    description:
      'Skin-tone shade matching, global color, highlights, or root refresh designed to maintain hair health and natural shine.',
    durationMins: 150,
    priceDisplay: 'Starting from ₹2,000+',
    priceNote: 'Client-reported starting tier on Google Maps · varies by length & technique',
    bookingDepositInr: 800,
    imageSrc: '/images/kut-n-make-hair-color-cut-client.jpg',
    imageAlt: 'Warm dimensional brown hair color and layered cut inside Kut n Make Salon',
    isSampleImage: false,
    popular: true,
  },
  {
    id: 'svc-keratin-smoothening',
    name: 'Keratin & Hair Smoothening Treatment',
    category: 'Color & Treatments',
    description:
      'Frizz-taming keratin or smoothening ritual for sleek, manageable movement and luminous gloss in Mumbai humidity.',
    durationMins: 180,
    priceDisplay: 'Starting from ₹6,500+',
    priceNote: 'Touch-up / length quotes per hair density (reviews note ₹6,500–₹8,500 range)',
    bookingDepositInr: 1000,
    imageSrc: '/images/kut-n-make-sample-keratin-treatment.jpg',
    imageAlt: 'Sample image of glossy smooth chestnut hair after keratin treatment',
    isSampleImage: true,
    popular: true,
  },
  {
    id: 'svc-hair-spa',
    name: 'Restorative Hair Spa & Scalp Therapy',
    category: 'Color & Treatments',
    description:
      'Deep conditioning mask, gentle steam hydration, and relaxing backwash massage to replenish dry or color-treated strands.',
    durationMins: 60,
    priceDisplay: 'Starting from ₹2,000+',
    priceNote: 'Client-reported hair treatment range on Google Maps · confirm in salon',
    bookingDepositInr: 500,
    imageSrc: '/images/kut-n-make-makeup-vanity-wash.jpg',
    imageAlt: 'Backwash shampoo chairs and styling area at Kut n Make Salon',
    isSampleImage: false,
  },
  {
    id: 'svc-bridal-makeup',
    name: 'Bridal Makeup, Hair & Draping',
    category: 'Bridal & Makeup',
    description:
      'Bespoke bridal look by Shirin Merchant crafted around your outfit, jewellery, and lighting—paired with secure floral/pearl hairpins.',
    durationMins: 180,
    priceDisplay: 'Custom quote [Edit price]',
    priceNote: 'Placeholder — share event dates for bridal package quote',
    bookingDepositInr: 1500,
    imageSrc: '/images/kut-n-make-bridal-updo-01.jpg',
    imageAlt: 'Bridal hair updo and dramatic eye makeup at Kut n Make Salon',
    isSampleImage: false,
    popular: true,
  },
  {
    id: 'svc-party-makeup',
    name: 'Wedding Family & Party Hair + Makeup',
    category: 'Bridal & Makeup',
    description:
      'Natural, camera-ready hair and makeup tailored for mothers of the bride, bridesmaids, and wedding guests across multi-day functions.',
    durationMins: 120,
    priceDisplay: 'On consultation [Edit price]',
    priceNote: 'Placeholder — add exact party makeup pricing in salonData.ts',
    bookingDepositInr: 800,
    imageSrc: '/images/kut-n-make-makeup-vanity-wash.jpg',
    imageAlt: 'Bulb-lit bridal makeup vanity inside Kut n Make Salon',
    isSampleImage: false,
  },
  {
    id: 'svc-nail-art',
    name: 'Creative Nail Art & Manicure (Batul & Team)',
    category: 'Nails',
    description:
      'Cuticle care, shaping, gel color, and neat custom nail art—widely praised by returning clients for precision and creativity.',
    durationMins: 75,
    priceDisplay: 'On consultation [Edit price]',
    priceNote: 'Placeholder — add gel/extension & nail art menu rates',
    bookingDepositInr: 400,
    imageSrc: '/images/kut-n-make-sample-nail-art.jpg',
    imageAlt: 'Sample image of champagne gel manicure and minimalist gold foil nail art',
    isSampleImage: true,
    popular: true,
  },
  {
    id: 'svc-spa-pedicure',
    name: 'Relaxing Spa Pedicure & Foot Care',
    category: 'Nails',
    description:
      'Warm soak, gentle exfoliation, cuticle tidy, heel smoothing, and polish in our dedicated terracotta-walled pedicure lounge.',
    durationMins: 60,
    priceDisplay: 'On consultation [Edit price]',
    priceNote: 'Placeholder — add classic & spa pedicure rates',
    bookingDepositInr: 400,
    imageSrc: '/images/kut-n-make-pedicure-spa.jpg',
    imageAlt: 'Pedicure spa bench and wash stations inside Kut n Make Salon',
    isSampleImage: false,
  },
  {
    id: 'svc-skin-facial',
    name: 'Customized Skin Care & Glow Facial',
    category: 'Skin, Waxing & Threading',
    description:
      'Conducted in our private treatment cabin with skin sensitivity assessment prior to cleansing, massage, and soothing mask.',
    durationMins: 60,
    priceDisplay: 'On consultation [Edit price]',
    priceNote: 'Placeholder — add facial variants & rates in salonData.ts',
    bookingDepositInr: 500,
    imageSrc: '/images/kut-n-make-sample-skin-facial.jpg',
    imageAlt: 'Sample image of rolled spa towels, facial serum, and rose quartz roller',
    isSampleImage: true,
  },
  {
    id: 'svc-waxing-threading',
    name: 'Gentle Waxing & Eyebrow Threading',
    category: 'Skin, Waxing & Threading',
    description:
      'Private-cabin waxing and brow shaping with pre-service sensitivity check; please inform your technician of any active skincare or sensitive areas.',
    durationMins: 30,
    priceDisplay: 'On consultation [Edit price]',
    priceNote: 'Placeholder — add full arms, legs, face wax & threading rates',
    bookingDepositInr: 200,
    imageSrc: '/images/kut-n-make-skin-facial-room.jpg',
    imageAlt: 'Private facial and waxing treatment cabin at Kut n Make Salon',
    isSampleImage: false,
  },
  {
    id: 'svc-mens-haircut',
    name: "Men's Precision Haircut & Beard Styling",
    category: "Men's Grooming",
    description:
      'Unisex salon hair cutting, fade or classic scissor trim, wash, and beard grooming tailored for clean everyday wear.',
    durationMins: 45,
    priceDisplay: 'On consultation [Edit price]',
    priceNote: "Placeholder — listed per salon's Unisex Salon positioning",
    bookingDepositInr: 300,
    imageSrc: '/images/kut-n-make-sample-mens-grooming.jpg',
    imageAlt: 'Sample image of precision hair shears, boar bristle brush, and grooming station',
    isSampleImage: true,
  },
];

export const SALON_PACKAGES: PackageItem[] = [
  {
    id: 'pkg-bridal-signature',
    title: 'Bridal Hair, Makeup & Trial Suite',
    subtitle: 'Customizable wedding-day look with Shirin Merchant',
    badge: 'Consultation Package',
    highlights: [
      'In-salon shade & look consultation ahead of your ceremony',
      'Bridal updo or chignon styling with floral/pearl pin placement',
      'Event makeup + saree/dupatta pinning assistance',
    ],
    priceDisplay: 'Custom quote [Edit package price]',
    durationLabel: '3–4 hrs · By appointment',
    isPlaceholderPrice: true,
    recommendedStylist: 'Shirin Merchant',
    imageSrc: '/images/kut-n-make-bridal-updo-01.jpg',
    imageAlt: 'Bridal updo and makeup at Kut n Make Salon',
    isSampleImage: false,
  },
  {
    id: 'pkg-wedding-family',
    title: 'Wedding Family & Sangeet Ensemble',
    subtitle: 'Coordinated looks for mothers, sisters & bridesmaids',
    badge: 'Group Booking',
    highlights: [
      'Customized hair & makeup matched to outfits & medications/skin needs',
      'Coordinated time slots across multi-day functions',
      'Optional creative nail prep with Batul & Team',
    ],
    priceDisplay: 'Custom quote [Edit package price]',
    durationLabel: '2+ hrs per guest',
    isPlaceholderPrice: true,
    recommendedStylist: 'Shirin Merchant',
    imageSrc: '/images/kut-n-make-evening-chignon-02.jpg',
    imageAlt: 'Evening chignon hairstyle at Kut n Make Salon',
    isSampleImage: false,
  },
  {
    id: 'pkg-hair-makeover',
    title: 'Cut, Consultative Color & Care Makeover',
    subtitle: 'Complete hair refresh with shade matching & conditioning',
    badge: 'Client Favorite',
    highlights: [
      'Personal shade & face-shape consultation',
      'Layered cut + dimensional color or gloss finish',
      'Post-color conditioning & smooth blow-dry',
    ],
    priceDisplay: 'From ₹3,500+ [Edit bundle price]',
    durationLabel: '2.5–3 hrs',
    isPlaceholderPrice: true,
    recommendedStylist: 'Leena',
    imageSrc: '/images/kut-n-make-hair-color-cut-client.jpg',
    imageAlt: 'Client hair color and cut transformation at Kut n Make Salon',
    isSampleImage: false,
  },
];

export const TEAM_MEMBERS: StylistMember[] = [
  {
    id: 'stylist-shirin',
    name: 'Shirin Merchant',
    initials: 'SM',
    role: 'Founder · Lead Hair & Makeup Artist',
    specialty: 'Consultative Hair Color, Precision Cuts & Bridal Transformations (25+ yrs expertise)',
    noteFromReviews:
      'Praised across reviews for guiding clients to flattering shades, natural wedding looks, and thoughtful consultations.',
    availableFor: ['Hair', 'Color & Treatments', 'Bridal & Makeup', "Men's Grooming"],
  },
  {
    id: 'stylist-leena',
    name: 'Leena',
    initials: 'LN',
    role: 'Senior Hair Stylist',
    specialty: 'Layered Haircuts, Hair Transformations & Blow-Dry Styling',
    noteFromReviews:
      'Highlighted in recent 5-star reviews for achieving exact requested haircut shapes and smooth transformations.',
    availableFor: ['Hair', 'Color & Treatments', "Men's Grooming"],
  },
  {
    id: 'stylist-batul',
    name: 'Batul & Team',
    initials: 'BT',
    role: 'Lead Nail Technician',
    specialty: 'Creative Nail Art, Gel Polish, Manicures & Pedicures',
    noteFromReviews:
      'Commended by long-time clients for creative, remarkably neat nail work and attentive detailing.',
    availableFor: ['Nails'],
  },
  {
    id: 'stylist-zaysha',
    name: 'Zaysha',
    initials: 'ZY',
    role: 'Stylist Assistant & Client Care',
    specialty: 'Client Comfort, Prep, Hair Wash & Treatment Support',
    noteFromReviews:
      'Recognized in client reviews for warm hospitality and making long color appointments comfortable.',
    availableFor: ['Hair', 'Color & Treatments', 'Skin, Waxing & Threading'],
  },
];

export const GOOGLE_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-durriya',
    author: 'Durriya Faizullabhoy',
    rating: 5,
    relativeTime: '7 months ago',
    text: "Shirin from Kut n Make is an absolute gem, a true professional in every sense with an incredible instinct for what works best and the skill to execute it flawlessly. Her talent with hair and makeup is nothing short of magical. During my daughter’s wedding, I was dealing with several hair and skin concerns due to medications... Every look she created was elegant, natural, and perfectly suited to the occasion.",
    tags: ['Hair straightening', 'Haircut', 'Hairstyling', 'Hair coloring'],
    badge: 'Bridal & Wedding',
  },
  {
    id: 'rev-gulzar',
    author: 'Gulzar Mardhani',
    rating: 5,
    relativeTime: '5 months ago',
    text: "I had a wonderful experience at Kut & Make. A special thank you to Shirin and her assistant Zaysha for their outstanding service. Shirin did an excellent job with my hair color and haircut, understanding exactly what I wanted and delivering beautiful results. Zaysha was attentive, friendly, and made sure I was comfortable throughout the entire appointment.",
    tags: ['Hair treatments', '₹2,000+'],
    badge: 'Hair & Color',
  },
  {
    id: 'rev-tasneem',
    author: 'Tasneem Parekh',
    rating: 5,
    relativeTime: '7 months ago',
    text: "One of the best salons in Mumbai... I get everything done from them... head to toe all services done from them... very efficient and result oriented they are... Their Nail technician Batul and her team is toooo good, very creative and extremely neat in her work... and their Hair stylist is also very good with her cuts and colors.",
    tags: ['Hair & Nails', 'Shirin, Leena & Batul'],
    badge: 'Full Service',
  },
  {
    id: 'rev-rukhsar',
    author: 'Rukhsar Kadri',
    rating: 5,
    relativeTime: '2 months ago',
    text: 'I had a lovely experience having a hair cut with Leena, she is professional at her work and gave me the exact hair style I desired, so amazing her hair cutting skills are. Thank you leena and the team of kut n make.',
    tags: ['Haircut', '₹1,500–2,000', 'Pristine'],
    badge: 'Haircut',
  },
  {
    id: 'rev-mariyam',
    author: 'Mariyam Saboowala',
    rating: 4,
    relativeTime: '7 months ago',
    text: 'From the consultation itself, the stylist really took the time to understand what I wanted and also suggested shades that would suit my skin tone and lifestyle. They used high-quality products, explained each step, and made sure my hair health was maintained throughout the coloring process. Beautiful, rich color with a smooth, glossy finish.',
    tags: ['Hair color makeover'],
    badge: 'Consultation',
  },
  {
    id: 'rev-fatema-d',
    author: 'Fatema Dhanerawala',
    rating: 5,
    relativeTime: '7 months ago',
    text: 'Shirin merchant with her expertise of 25+ years in hair and make up is just fab, gave me a guided consultation in choosing the colour which would suit me the best and the results are just what I wanted. Can’t thank Shirin and her team who are really good at what they do!',
    tags: ['Color consultation'],
    badge: '25+ Yrs Craft',
  },
  {
    id: 'rev-pinky',
    author: 'Pinky Thakkar',
    rating: 5,
    relativeTime: 'a month ago',
    text: "Always 200% satisfaction. Shirin suggests the best haircut and colour and works around one's preferences. Thank you always for the best results and getting the imaginary to life!",
    tags: ['Local Guide'],
    badge: 'Regular Client',
  },
  {
    id: 'rev-sarrah',
    author: 'Sarrah Mukadam',
    rating: 5,
    relativeTime: '7 months ago',
    text: 'I got my hair color and nails from here and they absolutely nailed it !!!!',
    tags: ['Shampoo & conditioning', 'Haircut', 'Hair coloring'],
    badge: 'Color & Nails',
  },
];

export const INSTAGRAM_PLACEHOLDER_FEED: InstagramPlaceholderPost[] = [
  {
    id: 'ig-1',
    imageSrc: '/images/kut-n-make-bridal-updo-01.jpg',
    imageAlt: 'Bridal updo and makeup at Kut n Make Salon',
    caption: 'Textured bridal updo with pearl pins & dramatic eyes.',
    tag: 'Bridal Studio',
    isSampleImage: false,
  },
  {
    id: 'ig-2',
    imageSrc: '/images/kut-n-make-haircut-transformation.jpg',
    imageAlt: 'Before and after layered bob haircut transformation',
    caption: '4-angle layered bob transformation inside our Byculla salon.',
    tag: 'Cut Transformation',
    isSampleImage: false,
  },
  {
    id: 'ig-3',
    imageSrc: '/images/kut-n-make-evening-chignon-02.jpg',
    imageAlt: 'Sculpted low chignon bun with crystal pins',
    caption: 'Low chignon with crystal & pearl pins for wedding evenings.',
    tag: 'Occasion Hair',
    isSampleImage: false,
  },
  {
    id: 'ig-4',
    imageSrc: '/images/kut-n-make-sample-nail-art.jpg',
    imageAlt: 'Sample image of champagne nail art',
    caption: 'Sample nail showcase — replace with Batul & Team’s latest nail set.',
    tag: 'Sample · Nails',
    isSampleImage: true,
  },
];

export const SALON_FAQS: FaqItem[] = [
  {
    id: 'faq-hours',
    question: 'What are Kut n Make Salon’s opening days and hours?',
    answer:
      'We are open Tuesday through Sunday from 10:30 AM to 7:30 PM, and closed every Monday. Appointments are recommended—especially on weekends and for color or bridal services.',
  },
  {
    id: 'faq-location',
    question: 'Where exactly is the salon located in Byculla East?',
    answer:
      'Find us at Yusuf Chambers, Ground Floor Shop No. 4 & 5, Dr. Ambedkar Road, directly opposite Gloria Church in Byculla East, Mumbai 400027 (Plus Code: XRGM+4C).',
  },
  {
    id: 'faq-consult',
    question: 'Can I get a shade or bridal consultation before committing to a treatment?',
    answer:
      'Yes. Shirin Merchant and our senior stylists begin hair color, smoothening, and bridal bookings with a personal consultation to evaluate hair health, skin tone, and upkeep.',
  },
  {
    id: 'faq-payments',
    question: 'Which payment methods are accepted at the salon?',
    answer:
      'At the salon, we accept Credit Cards, Debit Cards, Google Pay (UPI), and NFC mobile payments. Note that online checkout on this website is a demo reservation preview only.',
  },
  {
    id: 'faq-accessibility',
    question: 'Is there parking or step-free access?',
    answer:
      'Our shop is on the ground floor at Yusuf Chambers, though per our Google Maps profile the entrance has steps and does not currently have wheelchair-accessible entrance or dedicated car parking.',
  },
];

export const TIME_SLOTS = [
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:15 PM',
];

function getRelativeIsoDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  // Skip Monday if landing on Monday (day 1) for realistic open day demo dates
  if (d.getDay() === 1) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().slice(0, 10);
}

export const INITIAL_DEMO_BOOKINGS: BookingRecord[] = [
  {
    id: 'KNM-2401',
    createdAt: '2026-11-26T11:20:00',
    appointmentDate: getRelativeIsoDate(0),
    timeSlot: '11:30 AM',
    customerName: 'Zoya Merchant (Sample)',
    customerPhone: '+91 98200 00112',
    customerEmail: 'zoya.sample@example.com',
    stylistName: 'Shirin Merchant',
    services: [
      {
        id: 'svc-hair-color',
        name: 'Consultative Hair Color & Dimensional Gloss',
        durationMins: 150,
        priceDisplay: 'Starting from ₹2,000+',
        depositInr: 800,
      },
    ],
    notes: 'Warm chestnut gloss consultation before sister’s sangeet.',
    status: 'Confirmed',
    payment: {
      method: 'Google Pay / UPI (Demo)',
      amountInr: 800,
      status: 'Demo Paid',
      reference: 'DEMO-UPI-88412',
      paidAt: '2026-11-26 11:22 AM',
    },
  },
  {
    id: 'KNM-2402',
    createdAt: '2026-11-26T16:05:00',
    appointmentDate: getRelativeIsoDate(0),
    timeSlot: '02:00 PM',
    customerName: 'Nadia Patel (Sample)',
    customerPhone: '+91 98200 00234',
    customerEmail: 'nadia.sample@example.com',
    stylistName: 'Leena',
    services: [
      {
        id: 'svc-precision-haircut',
        name: 'Signature Consultation Haircut & Styling',
        durationMins: 60,
        priceDisplay: '₹1,500 – ₹2,000',
        depositInr: 500,
      },
      {
        id: 'svc-nail-art',
        name: 'Creative Nail Art & Manicure (Batul & Team)',
        durationMins: 75,
        priceDisplay: 'On consultation [Edit price]',
        depositInr: 400,
      },
    ],
    notes: 'Layered shoulder cut + neutral gold gel nails.',
    status: 'Pending',
    payment: {
      method: 'Card Reservation (Demo)',
      amountInr: 900,
      status: 'Demo Paid',
      reference: 'DEMO-CRD-44910',
      paidAt: '2026-11-26 04:08 PM',
    },
  },
  {
    id: 'KNM-2403',
    createdAt: '2026-11-25T14:40:00',
    appointmentDate: getRelativeIsoDate(0),
    timeSlot: '05:00 PM',
    customerName: 'Farah Shaikh (Sample)',
    customerPhone: '+91 98200 00345',
    customerEmail: 'farah.sample@example.com',
    stylistName: 'Batul & Team',
    services: [
      {
        id: 'svc-spa-pedicure',
        name: 'Relaxing Spa Pedicure & Foot Care',
        durationMins: 60,
        priceDisplay: 'On consultation [Edit price]',
        depositInr: 400,
      },
    ],
    notes: 'Spa pedicure session.',
    status: 'Completed',
    payment: {
      method: 'Pay at Salon (Demo)',
      amountInr: 400,
      status: 'Pay at Salon',
      reference: 'DEMO-SALON-1092',
      paidAt: 'Settled at salon',
    },
  },
  {
    id: 'KNM-2404',
    createdAt: '2026-11-25T10:15:00',
    appointmentDate: getRelativeIsoDate(2),
    timeSlot: '12:30 PM',
    customerName: 'Aaliya Khan (Sample)',
    customerPhone: '+91 98200 00456',
    customerEmail: 'aaliya.sample@example.com',
    stylistName: 'Shirin Merchant',
    services: [
      {
        id: 'svc-bridal-makeup',
        name: 'Bridal Makeup, Hair & Draping',
        durationMins: 180,
        priceDisplay: 'Custom quote [Edit price]',
        depositInr: 1500,
      },
    ],
    notes: 'Bridal trial & outfit drape check.',
    status: 'Confirmed',
    payment: {
      method: 'Google Pay / UPI (Demo)',
      amountInr: 1500,
      status: 'Demo Paid',
      reference: 'DEMO-UPI-77301',
      paidAt: '2026-11-25 10:19 AM',
    },
  },
  {
    id: 'KNM-2405',
    createdAt: '2026-11-24T17:50:00',
    appointmentDate: getRelativeIsoDate(-1),
    timeSlot: '03:30 PM',
    customerName: 'Rohan Desai (Sample)',
    customerPhone: '+91 98200 00567',
    customerEmail: 'rohan.sample@example.com',
    stylistName: 'Leena',
    services: [
      {
        id: 'svc-mens-haircut',
        name: "Men's Precision Haircut & Beard Styling",
        durationMins: 45,
        priceDisplay: 'On consultation [Edit price]',
        depositInr: 300,
      },
    ],
    notes: 'Rescheduled via WhatsApp.',
    status: 'Cancelled',
    payment: {
      method: 'Card Reservation (Demo)',
      amountInr: 300,
      status: 'Refunded (Demo)',
      reference: 'DEMO-REF-20941',
      paidAt: '2026-11-24 05:52 PM',
    },
  },
];
