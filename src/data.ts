import { ServiceItem, PricingPlan, CoverageArea, FaqItem, Testimonial, BlogArticle } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    id: "obd-testing",
    title: "Mobile OBD Compliance Testing",
    description: "On-site On-Board Diagnostics data download and analysis for newer heavy-duty diesel and alternative fuel trucks (MY 2013+).",
    longDescription: "Our certified technicians come directly to your terminal, jobsite, or yard to extract and analyze vehicle OBD data using CARB-approved equipment. We verify fault codes, monitor statuses, and ensure complete compliance with California Code of Regulations (CCR) Title 13, Section 2193, submitting results straight to the Clean Truck Check portal.",
    price: "$135",
    features: [
      "CARB-Approved diagnostic data harvest",
      "On-site mobile dispatch — zero vehicle downtime",
      "Direct electronic submission to CARB CTC portal",
      "Detailed pass/fail diagnostic report",
      "Fleet maintenance recommendation checklist"
    ],
    iconName: "Cpu",
    badge: "Most Demanded"
  },
  {
    id: "opacity-smoke-testing",
    title: "Visual Opacity & Smoke Testing (OVI)",
    description: "SAE J1667 opacity testing for older, pre-OBD vehicles (MY 1998-2012) to measure exhaust plume density.",
    longDescription: "For older heavy-duty diesel trucks without standard OBD capabilities, visual inspections and visual opacity smoke tests are mandatory. Using state-of-the-art snap-acceleration smoke opacity meters, our certified technicians verify that your fleet's exhaust emissions satisfy California's strict air quality thresholds.",
    price: "$150",
    features: [
      "SAE J1667 snap-acceleration compliance test",
      "Calibrated smoke opacity meter verification",
      "Visual emissions and tampered-equipment check",
      "Complete physical documentation package",
      "Immediate on-site certification paperwork"
    ],
    iconName: "Flame"
  },
  {
    id: "fleet-compliance-management",
    title: "Fleet Compliance Management",
    description: "End-to-end hands-off compliance tracking, testing, and submission scheduling for mid-to-large commercial truck fleets.",
    longDescription: "Avoid administrative nightmares and active DMV registration holds. Our enterprise compliance service tracks test dates based on VIN registration dates, automates mobile technician dispatch, monitors regulatory changes, and maintains active compliance records with centralized billing and dashboard reports.",
    price: "Custom Quote",
    features: [
      "Automated testing window tracking by VIN",
      "Priority fleet-wide mobile dispatch blocks",
      "Multi-vehicle volume discounting",
      "Compliance audit-readiness documentation",
      "Direct liaison support for CARB audit inquiries"
    ],
    iconName: "ShieldAlert",
    badge: "Best Value for Fleets"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "single-truck",
    name: "Single Vehicle Test",
    price: "$135",
    period: "per test",
    subtitle: "Perfect for owner-operators and small regional business vehicles",
    features: [
      "100% Mobile — we come to your location",
      "Official CARB diagnostic data harvest",
      "Instant submission to the CARB CTC database",
      "Digital certificate of compliance",
      "Automated text and email reminders for next term"
    ],
    highlight: false
  },
  {
    id: "small-fleet",
    name: "Small Fleet Package",
    price: "$115",
    period: "per vehicle (2-9 trucks)",
    subtitle: "Optimized for local contracting, delivery, and service fleets",
    features: [
      "Discounted fleet rate per unit",
      "Single-block scheduling at your terminal or yard",
      "Comprehensive digital diagnostic reports",
      "Dedicated portal submission manager",
      "Direct DMV compliance verification support"
    ],
    highlight: true,
    tag: "Highly Recommended"
  },
  {
    id: "enterprise-fleet",
    name: "Enterprise Compliance",
    price: "Custom",
    period: "volume scaling (10+ trucks)",
    subtitle: "Complete compliance management for large transportation fleets",
    features: [
      "Tiered volume pricing (significant discounts)",
      "Automated proactive testing schedule by VIN",
      "Centralized quarterly or bi-annual billing",
      "24-hour priority mobile technician dispatch",
      "Annual regulatory audit preparation support"
    ],
    highlight: false
  }
];

export const COVERAGE_AREAS: CoverageArea[] = [
  {
    county: "Sacramento County",
    cities: ["Sacramento", "Elk Grove", "Rancho Cordova", "Folsom", "Citrus Heights", "Galt", "Arden-Arcade", "North Highlands"],
    serviceFrequency: "Daily dispatch available",
    description: "Our primary dispatch hub. Multiple units on the road daily for rapid-response same-day testing of light/medium/heavy diesel and alternative fleets.",
    region: "Sacramento Valley"
  },
  {
    county: "Contra Costa County",
    cities: ["Concord", "Richmond", "Antioch", "Pittsburg", "Walnut Creek", "San Ramon", "Martinez", "Brentwood", "Oakley", "El Cerrito"],
    serviceFrequency: "Daily dispatch available",
    description: "Deep heavy-duty fleet presence. Mobile testers operate daily in industrial shipping zones, refinery corridors, and central commerce hubs to ensure immediate CARB compliance.",
    region: "Bay Area",
    highlighted: true
  },
  {
    county: "Santa Clara County (San Jose)",
    cities: ["San Jose", "Santa Clara", "Sunnyvale", "Milpitas", "Cupertino", "Mountain View", "Gilroy", "Campbell", "Morgan Hill", "Los Gatos"],
    serviceFrequency: "Daily dispatch available",
    description: "Deep-dive Silicon Valley fleet support. Extensive routes servicing tech logistics, industrial fleets, transport services, and clean diesel/electric freight throughout the South Bay.",
    region: "Bay Area",
    highlighted: true
  },
  {
    county: "Marin County",
    cities: ["San Rafael", "Novato", "Mill Valley", "San Anselmo", "Larkspur", "Corte Madera", "Tiburon", "Sausalito", "Fairfax"],
    serviceFrequency: "Bi-weekly routes",
    description: "Deeper service into North Bay construction, logistics, and municipal fleets. Custom dispatch available on short notice for 5+ truck fleets.",
    region: "North Bay",
    highlighted: true
  },
  {
    county: "Sonoma County",
    cities: ["Santa Rosa", "Petaluma", "Rohnert Park", "Windsor", "Healdsburg", "Sonoma", "Cloverdale", "Sebastopol"],
    serviceFrequency: "Bi-weekly routes",
    description: "Agricultural transport, commercial construction fleets, and freight corridors. Scheduled testing routes covering the entire 101 corridor down to the regional wine country.",
    region: "North Bay",
    highlighted: true
  },
  {
    county: "Yolo County",
    cities: ["Woodland", "West Sacramento", "Davis", "Winters", "Esparto", "Clarksburg"],
    serviceFrequency: "Daily dispatch available",
    description: "Deep agricultural and central logistics corridor support. Our mobile units frequently patrol the I-80 and I-5 freight junctions, ensuring local and long-haul compliance.",
    region: "Sacramento Valley",
    highlighted: true
  },
  {
    county: "San Joaquin County",
    cities: ["Stockton", "Tracy", "Manteca", "Lodi", "Ripon", "Escalon", "Lathrop"],
    serviceFrequency: "Daily dispatch available",
    description: "Central Valley logistics powerhouse. Immediate response for trucking depots, warehouse distribution fleets, and inland ports.",
    region: "Central Valley"
  },
  {
    county: "Stanislaus County",
    cities: ["Modesto", "Turlock", "Ceres", "Oakdale", "Patterson", "Riverbank", "Newman"],
    serviceFrequency: "Tri-weekly routes",
    description: "Serving central farming and food production logistics fleets. Regularly scheduled routes with flexible on-site dispatch.",
    region: "Central Valley"
  },
  {
    county: "Solano County",
    cities: ["Fairfield", "Vallejo", "Vacaville", "Dixon", "Benicia", "Suisun City"],
    serviceFrequency: "Bi-weekly routes",
    description: "Connecting Bay Area transit lines with the Sacramento corridor. Convenient, scheduled testing for local transport and heavy machinery fleets.",
    region: "Bay Area"
  },
  {
    county: "Placer & El Dorado Counties",
    cities: ["Roseville", "Rocklin", "Lincoln", "Auburn", "El Dorado Hills", "Placerville", "Loomis"],
    serviceFrequency: "Bi-weekly routes",
    description: "Serving foothill logistics, commercial construction, and municipal fleets with regular mobile dispatch routes.",
    region: "Sacramento Valley"
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-ctc",
    question: "What is the CARB Clean Truck Check?",
    answer: "The Clean Truck Check (formerly known as the Heavy-Duty Inspection and Maintenance Program) is a mandatory California regulation requiring heavy-duty vehicles (over 14,000 lbs GVWR) operating in California to undergo periodic emissions testing. It replaces the old PSIP program to ensure continuous emissions compliance through remote on-board diagnostic (OBD) data reporting.",
    category: "Regulations",
    regulationCode: "CCR Title 13, § 2193"
  },
  {
    id: "who-must-comply",
    question: "Who must comply with the Clean Truck Check?",
    answer: "Almost all non-gasoline (diesel, alternative fuel, and hybrid) commercial vehicles, motorhomes, and buses with a Gross Vehicle Weight Rating (GVWR) exceeding 14,000 lbs that operate in California must comply. This includes both in-state fleets and out-of-state vehicles traveling into California. Exemptions include light-duty vehicles, zero-emission trucks, and gasoline-powered vehicles.",
    category: "Compliance"
  },
  {
    id: "frequency",
    question: "How often does my vehicle need to be tested?",
    answer: "Currently, vehicles subject to the regulation must be tested twice a year (bi-annually). CARB plans to scale this up to four times a year for certain engine categories in future phases. Your compliance testing window is based directly on your vehicle's DMV registration renewal date or VIN-based schedule.",
    category: "Compliance",
    regulationCode: "CARB Phase II Timeline"
  },
  {
    id: "how-test-conducted",
    question: "How is the test conducted and do I have to bring the truck to a shop?",
    answer: "We are a 100% mobile service, meaning we come directly to you! For 2013 and newer models, our technician plugs a certified OBD reader into your truck's J1939 port, harvests the required data packet, and submits it directly to CARB. For 1998-2012 models, we perform a SAE J1667 snap-acceleration smoke opacity test with physical meters at your site.",
    category: "Testing Process"
  },
  {
    id: "missed-deadline",
    question: "What are the penalties for missing a CARB compliance deadline?",
    answer: "Failing to submit a passing test by your deadline results in immediate DMV registration holds (meaning you cannot renew your vehicle tags), active 'Non-Compliant' flags in the CARB database, and potential roadside citations from CARB enforcement officers ranging from $500 to $5,000 per vehicle per day.",
    category: "Penalties & Audits",
    regulationCode: "CA Health & Safety Code § 43016"
  },
  {
    id: "carb-fees",
    question: "Do your prices include the CARB annual compliance fee?",
    answer: "No. Our fees cover the mobile dispatch, professional certified testing, portal reporting, and documentation. Fleet owners must pay the state's annual $30 registration fee per vehicle directly through the CARB Clean Truck Check Portal (CTC-VIS). We can guide you through this process if needed.",
    category: "Testing Process"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Robert Henderson",
    role: "Director of Logistics",
    company: "Sierra Valley Freight",
    rating: 5,
    quote: "With 24 regional delivery trucks on the road, taking them off their routes for testing is a logistical nightmare. NorCal CARB Mobile came out to our Sacramento depot on a Saturday and knocked out the entire fleet's OBD submissions before lunch. Crisp, fast, and 100% compliant. Highly recommended.",
    location: "Sacramento, CA",
    date: "May 14, 2026"
  },
  {
    id: "testimonial-2",
    name: "Maria Delgado",
    role: "Owner-Operator",
    company: "Delgado & Sons Trucking",
    rating: 5,
    quote: "I was super stressed about my DMV registration hold. Called NorCal CARB Mobile, and their technician met me at a truck stop off I-5 in Stockton the next morning. The data was uploaded, and my registration hold was cleared within hours. Excellent, professional service.",
    location: "Stockton, CA",
    date: "June 2, 2026"
  },
  {
    id: "testimonial-3",
    name: "Marcus Vance",
    role: "Fleet Maintenance Supervisor",
    company: "Northern CA Aggregates & Asphalt",
    rating: 5,
    quote: "We run a mix of newer OBD diesel trucks and older concrete mixers that require visual opacity smoke tests. These guys did both types of tests in one visit, and their pricing was completely transparent. Having clear digital records makes my job a lot easier during inspections.",
    location: "Modesto, CA",
    date: "June 25, 2026"
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "blog-1",
    slug: "what-is-carb-clean-truck-check",
    title: "What Is the CARB Clean Truck Check?",
    excerpt: "Everything you need to know about California's Clean Truck Check program — OBD vs OVI testing, who needs it, and how to stay compliant.",
    content: `### Understanding California's Heavy-Duty Emissions Overhaul

For decades, the Periodic Smoke Inspection Program (PSIP) was the standard for commercial diesel emissions in California. However, beginning in 2023, the California Air Resources Board (CARB) rolled out the **Clean Truck Check** program, establishing a much stricter, continuous oversight system.

This program applies to all non-gasoline (diesel, hybrid, CNG, LNG) heavy-duty commercial vehicles, buses, and motorhomes with a Gross Vehicle Weight Rating (GVWR) of over **14,000 pounds** operating in California, regardless of where they are registered.

#### OBD Testing vs. OVI Inspections: What's the Difference?

How your truck is tested depends strictly on its model year and engine type:

1. **OBD-Equipped Vehicles (Model Year 2013+)**:
   These vehicles must undergo an **On-Board Diagnostics (OBD)** test. Certified testers connect an approved telemetry device directly to your truck’s J1939 data link connector to harvest emissions-related control data. This digital packet checks for active check engine lights, monitor readiness, and specific fault codes before uploading directly to CARB's servers.

2. **Non-OBD Vehicles (Model Year 1998–2012)**:
   Older heavy-duty rigs that do not have standardized OBD diagnostic structures must undergo a **Visual Opacity Smoke Test** (also called an **OVI** - On-Vehicle Inspection) satisfying the **SAE J1667** standard. Our testers use specialized optical exhaust smoke meters during snap-acceleration runs to measure exhaust plume density.

#### Who Must Perform These Tests?

The regulation applies to:
* Fleet operators with 1 or more heavy-duty commercial diesel trucks.
* Out-of-state fleets operating inside California state lines.
* Heavy-duty diesel motorhomes.

#### The Cost of Non-Compliance

CARB and the California DMV have synchronized databases. If your vehicle fails to submit a passing OBD or OVI test by its specific compliance deadline:
* **DMV Registration Hold**: You will be blocked from renewing your license plates.
* **Database Flags**: Roadside enforcement and scales will immediately flag your VIN as non-compliant.
* **Monetary Fines**: Fines start at $500 and can escalate quickly for repeat offenses.

*By using a certified mobile testing provider like **NorCal CARB Mobile**, you bypass the hassle of taking your heavy equipment to fixed testing shops. We arrive on-site, perform the test in minutes, and handle all portal submissions on your behalf.*`,
    date: "June 2026",
    author: {
      name: "Arthur Pendelton",
      title: "Senior Emissions Compliance Director",
      credentials: "CARB Clean Truck Check Tester (HD I/M ID #IF530523), ASE Master Diesel Technician",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&h=120&q=80"
    },
    readTime: "5 min read",
    tags: ["CARB Regulations", "OBD Testing", "Compliance Guides"],
    category: "Regulations",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&h=350&q=80"
  },
  {
    id: "blog-2",
    slug: "how-mobile-carb-testing-works",
    title: "How Mobile CARB Testing Works",
    excerpt: "Walk through the mobile testing process from booking to paperwork. No waiting rooms — we test your trucks on-site at your yard.",
    content: `### Efficient Emissions Testing That Moves at the Speed of Your Business

As a fleet supervisor, owner-operator, or dispatcher, your biggest enemy is **downtime**. Sending a driver to sit in line at a fixed testing facility costs you driver wages, burning diesel fuel, and lost transport revenue. 

At **NorCal CARB Mobile**, we designed a friction-free on-site testing protocol that integrates directly into your existing maintenance windows. Here is exactly how our certified testing process unfolds:

#### Step 1: Booking and Vin-Scheduling
When you schedule a test, we ask for your vehicle manifest, including VINs and DMV registration renewal dates. This allows us to sync with CARB's scheduling requirements and ensure we submit your data precisely within the legal **90-day testing window** prior to your compliance deadline.

#### Step 2: On-Site Mobilization
Our certified mobile technician arrives at your fleet yard, truck terminal, or active construction jobsite in a fully equipped service vehicle. We can schedule tests during early morning shift-changes, evening yard hours, or Saturdays to ensure zero impact on your delivery routes.

#### Step 3: Fast, Non-Invasive Diagnostics
For newer model trucks (2013+):
* The tester identifies the vehicle's J1939 diagnostic connector port.
* We plug in our CARB-approved heavy-duty OBD diagnostic receiver.
* We pull the exact CARB-compliant parameter IDs (PIDs), checking monitor status and engine controller variables.
* The whole connection takes less than **10 minutes per truck**.

For older models (1998-2012):
* We position our calibrated SAE J1667 smoke opacity meter at the exhaust stack.
* The driver performs three standardized snap-acceleration revs.
* The smoke meter measures the light-extinction coefficient of the exhaust smoke, verifying it is below the California-mandated limit (usually 5% or 10% opacity depending on the engine year).

#### Step 4: Electronic Submission & Certification
Our custom hardware immediately transmits the harvested emissions data packet securely to the state's **CTC-VIS database**. 
* We provide you with an immediate digital pass/fail summary and invoice.
* Once CARB accepts the submission, your vehicle's compliance status in the official database transitions to **'Active-Compliant'**.
* We archive all compliance records for a minimum of 4 years, protecting you against future audits.

*Keep your trucks moving. Let the testing shop come to you.*`,
    date: "June 2026",
    author: {
      name: "Jerry Martinez",
      title: "Field Operations Manager",
      credentials: "CARB-Certified Instructor, 15+ Yrs Heavy Truck Diagnostics",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80"
    },
    readTime: "4 min read",
    tags: ["Mobile Testing", "Fleet Operations", "Opacity Testing"],
    category: "Process",
    image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=600&h=350&q=80"
  },
  {
    id: "blog-3",
    slug: "2026-carb-testing-deadlines",
    title: "2026 CARB Testing Deadlines for Fleet Operators",
    excerpt: "Key compliance dates fleet operators need to know for 2026, including twice-yearly testing requirements and penalty thresholds.",
    content: `### Mark Your Calendar: Essential California Heavy-Duty Deadlines

As we enter the latter half of **2026**, enforcement of the CARB Clean Truck Check program is at an all-time high. CARB field inspectors are actively deploying remote emissions sensing equipment and checking compliance portals during audits.

For heavy-duty fleet managers, staying ahead of deadline windows is the difference between smooth logistics and a fleet crippled by DMV registration blocks. Here is your definitive guide to CARB deadlines and submission schedules in 2026.

#### The 90-Day Submission Window Rule

A crucial rule that many fleet owners misunderstand is the **90-day testing window**. You cannot simply test your truck at any random point in the year and count it for compliance. 

* Your CARB test must be conducted and submitted **within the 90 days immediately preceding** your designated compliance deadline.
* For California-registered vehicles, your compliance deadline is your **DMV registration expiration date**.
* For out-of-state vehicles operating in CA, your deadline is determined based on the **last digit of your vehicle's VIN**.

#### 2026 VIN-Based Deadlines (Out-of-State Vehicles)

If your trucks are registered outside California but do business here, your bi-annual compliance deadlines are tied to the last digit of the vehicle's VIN as shown below:

| VIN Last Digit | Bi-Annual Testing Deadline 1 | Bi-Annual Testing Deadline 2 |
| :--- | :--- | :--- |
| **1** | January 31 | July 31 |
| **2** | February 28 | August 31 |
| **3** | March 31 | September 30 |
| **4** | April 30 | October 31 |
| **5** | May 31 | November 30 |
| **6** | June 30 | December 31 |
| **7** | July 31 | January 31 (following year) |
| **8** | August 31 | February 28 (following year) |
| **9** | September 30 | March 31 (following year) |
| **0** | October 31 | April 30 (following year) |

#### Three Mandatory Steps for 2026 Compliance

To ensure your trucks remain fully legal and do not trigger flags, complete these three milestones:

1. **Verify Registration in CTC-VIS**: Ensure every vehicle is registered with active profiles in CARB's Clean Truck Check database.
2. **Pay the annual $30 CARB Compliance Fee**: This state fee is paid directly to CARB through their secure portal.
3. **Conduct & Submit Your Periodic Test**: Partner with a certified tester like **NorCal CARB Mobile** within your 90-day window.

*Avoid last-minute rushes and costly fleet stoppages. We set up automated automated re-testing dates so you never have to track these calendars manually.*`,
    date: "June 2026",
    author: {
      name: "Arthur Pendelton",
      title: "Senior Emissions Compliance Director",
      credentials: "CARB Clean Truck Check Tester (HD I/M ID #IF530523), ASE Master Diesel Technician",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&h=120&q=80"
    },
    readTime: "6 min read",
    tags: ["Deadlines", "Fleet Planning", "Out-Of-State Trucks"],
    category: "Deadlines",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&h=350&q=80"
  }
];
