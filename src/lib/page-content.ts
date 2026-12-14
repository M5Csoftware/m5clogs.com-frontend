export type Card = {
  title: string;
  body: string;
};

export type TableSection = {
  kind: "table";
  title: string;
  headers: string[];
  rows: string[][];
};

export type PageSection =
  | {
      kind: "cards";
      title: string;
      intro?: string;
      cards: Card[];
      columns?: 2 | 3 | 4;
    }
  | {
      kind: "split";
      title: string;
      body: string[];
      bullets?: string[];
      aside?: Card;
      tone?: "paper" | "dark";
    }
  | {
      kind: "steps";
      title: string;
      items: Card[];
    }
  | TableSection
  | {
      kind: "faq";
      title: string;
      items: Card[];
    }
  | {
      kind: "stats";
      items: { value: string; label: string }[];
    }
  | {
      kind: "form";
      form: "lead" | "quote" | "track" | "ticket" | "metric" | "currency";
      title: string;
      intro?: string;
    }
  | {
      kind: "prose";
      title: string;
      intro?: string;
      paragraphs?: string[];
      subsections?: { title: string; body: string }[];
    }
  | {
      kind: "cta";
      title: string;
      body: string;
      href?: string;
      label?: string;
    };

export type SitePage = {
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  sections: PageSection[];
};

export const sitePages = {
  "ecommerce-export-shipping": {
    title: "Cross-Border E-Commerce Shipping from India – M5C",
    description:
      "Ship Shopify, Etsy and Amazon orders from India by postal or express. DDP options, CSB-V filing and one tracking link.",
    eyebrow: "Services / E-commerce",
    intro:
      "Ship your online orders worldwide, without customs surprises. Postal and express options, export paperwork and a single tracking view from one desk.",
    sections: [
      {
        kind: "cards",
        title: "Postal when it saves, express when it matters",
        intro:
          "We compare India Post and express on every order. The right service depends on weight, destination, delivery promise and customs eligibility.",
        cards: [
          { title: "One booking", body: "Postal and express options for online sellers, chosen per order." },
          { title: "Customs checked", body: "CSB-V and postal declarations reviewed before a shipment moves." },
          { title: "Buyer-friendly delivery", body: "DDP options for major markets, with one tracking link." },
        ],
      },
      {
        kind: "steps",
        title: "From order to overseas delivery",
        items: [
          { title: "Connect your orders", body: "Upload or sync Shopify, Etsy, Amazon and other marketplace orders." },
          { title: "Pick up and weigh", body: "Same-day pickup across Delhi NCR for orders booked by [1 pm]." },
          { title: "Clear customs", body: "We check the invoice and export declaration before dispatch." },
          { title: "Deliver and track", body: "Your buyer gets one tracking link across the postal or carrier journey." },
        ],
      },
      {
        kind: "cards",
        title: "Starting rates for popular services",
        intro: "Indicative rates below are placeholders and must be replaced with approved M5C rates before launch.",
        cards: [
          { title: "Postal e-commerce", body: "[₹X / 50 g] · Parcels up to 2 kg · [7–20 working days]" },
          { title: "Express economy", body: "[₹Y / 500 g] · 0.5–10 kg · [5–9 working days]" },
          { title: "Express priority", body: "[₹Z / 500 g] · Urgent orders · [3–5 working days]" },
        ],
      },
      {
        kind: "cards",
        title: "Built for the categories India exports best",
        cards: [
          { title: "Jewellery and silver", body: "Insured express, with value declarations handled carefully." },
          { title: "Apparel and textiles", body: "Postal for single garments and express for bulk orders." },
          { title: "Ayurveda and wellness", body: "Ingredient and labelling checks before dispatch." },
          { title: "Home decor and handicrafts", body: "Packaging advice to reduce volumetric weight." },
          { title: "Books, art and collectibles", body: "Lower-cost postal options with tracking." },
        ],
        columns: 3,
      },
      {
        kind: "table",
        title: "How M5C compares",
        headers: ["What you need", "Self-serve shipping apps", "India Post direct", "M5C"],
        rows: [
          ["Postal and express in one booking", "Express only", "Postal only", "Both, chosen per order"],
          ["Customs filing checked by a person", "No", "You file yourself", "Yes, before pickup"],
          ["DDP for buyers", "Some lanes", "No", "Yes, major markets"],
          ["Pickup from your premises", "Yes", "Drop at post office", "Yes, Delhi NCR [and partner cities]"],
          ["Named contact when something breaks", "Ticket queue", "Counter staff", "Export desk on WhatsApp"],
        ],
      },
      {
        kind: "faq",
        title: "E-commerce shipping questions",
        items: [
          { title: "Can I ship Shopify orders internationally from India with M5C?", body: "Yes. Upload or sync your orders and we pick up, file customs and deliver to [200+] countries by postal or express." },
          { title: "Is postal shipping reliable for e-commerce orders?", body: "Tracked postal services can cost less for parcels under 2 kg, with longer transit times than express." },
          { title: "What is the maximum value under CSB-V?", body: "Up to ₹10 lakh per consignment. Above that, a regular shipping bill may be required." },
          { title: "Do I need an IEC?", body: "Commercial shipments generally require an IEC. The export desk can help you confirm and prepare." },
        ],
      },
      {
        kind: "cta",
        title: "Your next international order could cost less to ship.",
        body: "Share one month of order data and ask the export desk about routing options. Rates and savings need confirmation before publication.",
        label: "Get a quote",
      },
    ],
  },
  "air-freight": {
    title: "Air Freight Forwarder in Delhi – Air Cargo Export | M5C",
    description:
      "Air cargo from IGI Delhi to global hubs, with export customs, documentation and pickup handled by M5C's freight desk.",
    eyebrow: "Services / Air freight",
    intro:
      "Air freight from Delhi, booked and cleared by one desk. For manufacturers and wholesalers moving 45 kg to multiple tonnes, with a named freight executive until proof of delivery.",
    sections: [
      {
        kind: "cards",
        title: "Where air exports go wrong",
        cards: [
          { title: "Rate swings", body: "Spot air rates move week to week, making it hard to quote buyers confidently." },
          { title: "Missed cut-offs", body: "Document errors can cause cargo to miss a flight and delivery window." },
          { title: "Too many hand-offs", body: "One desk coordinates the transporter, customs agent and airline." },
        ],
      },
      {
        kind: "split",
        title: "What's included",
        body: ["Pickup, export documentation and airline booking are coordinated by M5C's freight desk."],
        bullets: [
          "Pickup from your factory or warehouse in Delhi NCR",
          "Shipping bill, commercial invoice and packing list prepared and checked",
          "Export customs clearance at IGI Airport cargo terminal",
          "Airline booking on direct and transit routes to [major hubs]",
          "Door delivery and import clearance at destination on request",
          "Dangerous goods and temperature-controlled handling [on approval]",
        ],
        aside: {
          title: "Rate locks for regular shippers",
          body: "Commit to a monthly volume and ask about holding an air rate for the quarter.",
        },
        tone: "paper",
      },
      {
        kind: "cta",
        title: "Flying cargo this month?",
        body: "Share weight, dimensions and destination. The source HTML promises a same-working-day rate; confirm this service level before launch.",
        label: "Get air freight rates",
      },
    ],
  },
  "sea-freight": {
    title: "Sea Freight FCL & LCL from India – M5C Logistics",
    description:
      "Full-container and shared-container sea freight from Delhi NCR via ICD and west-coast ports.",
    eyebrow: "Services / Sea freight",
    intro:
      "FCL and LCL sea freight, from factory to foreign port. Share a container from 1 CBM or book a full 20 ft or 40 ft container.",
    sections: [
      {
        kind: "table",
        title: "Pick the container that fits the order",
        headers: ["Option", "Best for", "How it's priced", "Typical transit"],
        rows: [
          ["LCL (shared container)", "1–15 CBM, first export orders, samples in bulk", "Per CBM or per tonne, whichever is higher", "[25–40 days]"],
          ["FCL 20 ft", "About 25–28 CBM or heavy goods", "Per container", "[20–35 days]"],
          ["FCL 40 ft / 40 ft HC", "About 55–68 CBM, furniture and textiles", "Per container", "[20–35 days]"],
        ],
      },
      {
        kind: "split",
        title: "What's included",
        body: ["We coordinate consolidation, export documents and onward transport to the departure port."],
        bullets: [
          "Factory stuffing or warehouse consolidation in Delhi NCR",
          "ICD clearance (Tughlakabad, Patparganj, Dadri) or port clearance",
          "Rail or road to Nhava Sheva and Mundra",
          "Bill of lading, certificate of origin and export documents",
          "Destination delivery including Amazon FBA and 3PL appointments",
        ],
        aside: {
          title: "Too small for a full container?",
          body: "LCL lets you ship a few pallets by sea at a fraction of air cost. Ask about weekly consolidation from Delhi NCR.",
        },
        tone: "paper",
      },
      {
        kind: "cta",
        title: "Moving a container this quarter?",
        body: "Tell us volume, commodity and destination port. Ask for FCL and LCL options side by side.",
        label: "Get sea freight rates",
      },
    ],
  },
  "customs-export-advisory": {
    title: "Export Customs Clearance & Advisory, Delhi – M5C",
    description:
      "M5C's export desk checks HS codes, invoices and CSB or postal filings before your shipment moves.",
    eyebrow: "Services / Customs and export advisory",
    intro:
      "Clear customs the first time. Our export desk checks paperwork before your shipment moves and helps select a route that suits your goods.",
    sections: [
      {
        kind: "cards",
        title: "What the export desk handles",
        cards: [
          { title: "Route selection", body: "Gift, courier, CSB-V, postal declaration or full shipping bill, based on value and eligibility." },
          { title: "HS classification", body: "Product classification support so duty, incentives and destination rules line up." },
          { title: "Document review", body: "Invoice, packing list, declared value, AD code and IEC checked before pickup." },
          { title: "Incentive filing", body: "RoDTEP, Duty Drawback and RoSCTL claims on eligible exports." },
          { title: "Restricted goods", body: "Guidance on gemstones, Ayurveda, food, cosmetics and batteries by destination." },
          { title: "New exporter setup", body: "IEC, AD code registration and first-shipment walkthrough." },
        ],
      },
      {
        kind: "form",
        form: "lead",
        title: "Free 15-minute export health check",
        intro: "Tell us what you ship and where. The export desk can review your route, possible incentives, paperwork gaps and packaging.",
      },
    ],
  },
  "warehousing-returns": {
    title: "Overseas Warehousing & Returns for Indian Sellers – M5C",
    description:
      "Overseas storage, FBA prep and returns consolidation for Indian exporters.",
    eyebrow: "Services / Warehousing and returns",
    intro:
      "Stock closer to buyers. Bring returns home cheaper. Explore overseas inventory, Amazon FBA preparation and returns consolidation.",
    sections: [
      {
        kind: "cards",
        title: "Three ways it pays back",
        cards: [
          { title: "Faster delivery abroad", body: "Ship inventory in bulk and deliver locally in days where destination storage is available." },
          { title: "Amazon FBA prep", body: "Labelling, bundling and carton preparation to marketplace requirements." },
          { title: "Returns consolidation", body: "Consolidate eligible overseas returns instead of handling each one separately." },
        ],
      },
      {
        kind: "split",
        title: "Plan the right stock route",
        body: ["Availability, market coverage and service levels depend on destination and partner capacity. Confirm the current service area with M5C."],
        bullets: ["Overseas storage [confirm markets]", "FBA preparation and appointments", "Returns collection and consolidation", "Air or sea replenishment from India"],
        aside: {
          title: "Ask before you commit inventory",
          body: "Share your products, expected volume and destination markets for a tailored plan.",
        },
        tone: "paper",
      },
    ],
  },
  about: {
    title: "About M5C Logistics – Leadership, 30 Years in Express & Freight",
    description:
      "M5C Logistics was founded in 2023 on three decades of express and freight experience.",
    eyebrow: "Company / About",
    intro:
      "Three decades of express and freight, built into one company. Founded in 2023 on industry experience, M5C Logistics connects Indian businesses with overseas markets.",
    sections: [
      {
        kind: "stats",
        items: [
          { value: "30", label: "years in express and freight" },
          { value: "300+", label: "professionals, India and abroad" },
          { value: "6", label: "international markets" },
          { value: "2023", label: "company incorporated" },
        ],
      },
      {
        kind: "split",
        title: "Our story",
        body: [
          "M5C Logistics began with a simple idea: Indian exporters deserve a logistics partner who knows every route and every rule, and who stays accountable after pickup.",
          "In 2023 that experience became M 5 Continent Logistics Solution Pvt. Ltd. From a head office in Delhi and hubs in Ahmedabad, Mumbai and Ludhiana, the company moves air freight, sea freight, express parcels and e-commerce orders.",
          "Reliable transit, compliant clearance and fair, transparent pricing guide every quote.",
        ],
        aside: {
          title: "Our commitment",
          body: "Strong relationships with clients and partners, clear pricing, and a team that delivers on every commitment.",
        },
      },
      {
        kind: "cards",
        title: "Leadership",
        cards: [
          { title: "Mandeep Singal · Managing Director and founder", body: "Brings 30 years of express and freight experience and leads carrier partnerships and expansion." },
          { title: "Chirag Singal · Director", body: "Focuses on sales growth, pricing and imports, keeping rates competitive and billing accurate." },
        ],
      },
      {
        kind: "cards",
        title: "What we believe",
        cards: [
          { title: "Route over brand", body: "Each shipment should take the route that fits its cost and delivery promise." },
          { title: "Compliant clearance", body: "We check paperwork before we move." },
          { title: "Fair, clear pricing", body: "Show volumetric weight and avoid fees added after pickup." },
          { title: "Long-term relationships", body: "A named desk on WhatsApp and phone, with escalation when needed." },
        ],
      },
      {
        kind: "cta",
        title: "Talk to the team behind M5C.",
        body: "Exporters in Delhi NCR are welcome at the Dwarka facility. Book a visit or a call with the desk.",
        href: "/contact",
        label: "Contact the desk",
      },
    ],
  },
  track: {
    title: "Track Your Shipment – AWB & Container – M5C",
    description:
      "Enter your AWB, container or M5C reference number to open shipment tracking.",
    eyebrow: "Tools / Shipment tracking",
    intro:
      "Enter an AWB, container number or M5C reference. You can track several at once, separated by commas.",
    sections: [
      { kind: "form", form: "track", title: "Track a shipment" },
      {
        kind: "split",
        title: "What the statuses mean",
        body: ["Booked: shipment created and pickup scheduled.", "Picked up: collected and on the way to the Dwarka hub.", "Export cleared: Indian customs has given Let Export Order.", "In transit: with the postal, express or freight carrier.", "Customs hold: destination customs needs information.", "Delivered: proof of delivery may be available in the portal."],
        aside: {
          title: "Shipping regularly?",
          body: "Client portals provide shipment lists, invoices and proof of delivery. Problem with a shipment? Raise a ticket.",
        },
      },
    ],
  },
  "get-a-quote": {
    title: "Get an Export Shipping Quote – M5C Logistics",
    description:
      "Tell us weight, destination and product. Get a chargeable-weight estimate and a confirmed quote from the export desk.",
    eyebrow: "Get a quote",
    intro:
      "Tell us where your shipment is going and what it weighs. The calculator shows chargeable weight and a suggested route; final rates must be confirmed by the export desk.",
    sections: [
      { kind: "form", form: "quote", title: "Shipment details" },
      {
        kind: "split",
        title: "How we price",
        body: ["You pay the higher of actual weight and volumetric weight. Volumetric weight is length × width × height in cm ÷ 5,000."],
        bullets: [
          "Rates exclude GST and destination duties unless you choose DDP",
          "Final price depends on shipment contents, dimensions and destination",
          "Bulk and contract rates may be available for 500+ parcels a month",
        ],
      },
    ],
  },
  contact: {
    title: "Contact M5C Logistics – Export Desk, Dwarka, New Delhi",
    description:
      "Call, email or visit the M5C export desk at Dwarka Sector 28, New Delhi.",
    eyebrow: "Company / Contact",
    intro:
      "Talk to the export desk about a route, a product or a shipment. The supplied HTML states same-working-day email responses; confirm that service promise before launch.",
    sections: [
      {
        kind: "split",
        title: "Reach us",
        body: [
          "Phone: +91 11 4711 1700",
          "Email: info@m5clogs.com",
          "Hub: Khasra No. 91, Bamnoli Village, Dwarka Sector 28, New Delhi 110061",
          "Hours: Mon–Sat, [9:30 am–7:00 pm IST]",
        ],
        aside: {
          title: "Support and grievances",
          body: "For shipment issues, use the support ticket form. For privacy requests, see the Privacy Policy.",
        },
      },
      { kind: "form", form: "lead", title: "Send a message" },
    ],
  },
  "express-delivery": {
    title: "Express Delivery from India – International Courier | M5C",
    description:
      "Time-sensitive parcels and documents from India through major express networks, with customs handled by M5C.",
    eyebrow: "Services / Express delivery",
    intro:
      "Express delivery for shipments that can't wait. Send documents, samples and urgent parcels door to door through major express networks.",
    sections: [
      {
        kind: "cards",
        title: "When express is the right choice",
        cards: [
          { title: "Samples for buyers", body: "Get product samples in front of an overseas buyer within days." },
          { title: "Urgent documents", body: "Contracts, certificates and shipping documents that need a signature at the other end." },
          { title: "High-value orders", body: "Jewellery and premium products that need full tracking and fewer hand-offs." },
        ],
      },
      {
        kind: "split",
        title: "What's included",
        body: ["Pickup, customs clearance and door-to-door delivery, coordinated through one desk."],
        bullets: ["Pickup across Delhi NCR, or drop at the Dwarka hub", "Weighing, volumetric check and packing advice", "Export customs clearance before dispatch", "Door-to-door delivery with one tracking link", "DDP option so the receiver pays nothing on arrival"],
        aside: {
          title: "Transit times",
          body: "Express usually takes [3 to 7] working days to major markets. Confirm the current estimate for your destination.",
        },
        tone: "paper",
      },
    ],
  },
  "personal-baggage": {
    title: "Send Personal Baggage Abroad from India – M5C Logistics",
    description:
      "Send your belongings abroad for study, work or relocation. M5C can coordinate customs and delivery.",
    eyebrow: "Services / Personal baggage",
    intro:
      "Send your belongings abroad without airline excess fees. For study, work or a move, share your inventory and destination to confirm available options.",
    sections: [
      {
        kind: "cards",
        title: "Who uses it",
        cards: [
          { title: "Students", body: "Clothes, books and kitchen essentials for your first semester abroad." },
          { title: "Working professionals", body: "Personal effects when starting a new job overseas." },
          { title: "Families relocating", body: "Larger moves by air or sea, with shared-container options." },
        ],
      },
      {
        kind: "steps",
        title: "How it works",
        items: [
          { title: "Share your list", body: "Tell us the items and approximate weight." },
          { title: "Confirm the route", body: "We confirm price and documents for your destination." },
          { title: "Arrange pickup", body: "Pickup from home, with packing on request." },
          { title: "Clear and deliver", body: "Customs clearance and delivery to your address abroad." },
        ],
      },
      {
        kind: "split",
        title: "Documents you'll usually need",
        body: ["Passport and visa copies, a packing list of items with values, and your address abroad. Requirements vary by country."],
        aside: {
          title: "Check KYC requirements",
          body: "The desk confirms the document list before pickup.",
        },
      },
    ],
  },
  "know-your-customer": {
    title: "Know Your Customer (KYC) for Shipping – M5C Logistics",
    description:
      "Documents M5C needs before an international shipment: KYC for individuals and businesses shipping from India.",
    eyebrow: "Tools / KYC",
    intro:
      "Indian customs requires shippers to be verified before an international shipment. Send documents once and confirm how they are stored and used.",
    sections: [
      {
        kind: "table",
        title: "KYC documents",
        headers: ["If you are", "What we need", "Good to know"],
        rows: [
          ["An individual (gifts, samples, personal baggage)", "Government photo ID with address, such as passport, Aadhaar or voter ID, plus PAN where asked", "Name and address must match the shipment"],
          ["A business shipping commercially", "IEC, GST registration, PAN, AD code registered with customs and authorisation letter", "Needed for CSB-V, shipping bills and export incentives"],
          ["A business without IEC", "GST registration and PAN; ask whether your shipment needs an IEC", "M5C can advise on IEC application steps"],
        ],
      },
      {
        kind: "split",
        title: "How to send your KYC",
        body: ["WhatsApp clear photos or PDFs to the export desk, or email them to info@m5clogs.com with your name and mobile."],
        bullets: ["Account clients can upload documents in the client portal", "Send documents only through an approved channel", "Review the Privacy Policy for how data is handled"],
      },
    ],
  },
  "metric-conversion": {
    title: "Metric Conversion for Shipping – kg, lb, cm, inch, CBM | M5C",
    description:
      "Convert weights, lengths and volumes, and calculate volumetric weight for international shipments.",
    eyebrow: "Tools / Metric conversion",
    intro:
      "Quick conversions for weights, sizes and volumes, plus the volumetric weight carriers bill you for.",
    sections: [{ kind: "form", form: "metric", title: "Shipping conversions" }],
  },
  "currency-calculator": {
    title: "Currency Calculator – Convert to and from INR | M5C",
    description:
      "Convert invoice and shipment values between INR and common trading currencies.",
    eyebrow: "Tools / Currency calculator",
    intro:
      "Convert invoice values between rupees and your buyer's currency. Enter a rate supplied by your bank or finance team; this calculator does not provide financial advice.",
    sections: [
      { kind: "form", form: "currency", title: "Currency conversion" },
      {
        kind: "prose",
        title: "Good to know",
        paragraphs: [
          "Exchange rates change throughout the day and providers may apply fees or spreads. Confirm the rate with your bank or payment provider before invoicing.",
        ],
      },
    ],
  },
  "raise-a-ticket": {
    title: "Raise a Support Ticket – M5C Logistics",
    description:
      "Report a delay, damage, customs hold, billing or pickup issue to the M5C export desk.",
    eyebrow: "Support / Raise a ticket",
    intro:
      "Report a delay, damage, customs hold, billing or pickup issue. The form prepares an email request; it does not create a ticket until M5C receives it.",
    sections: [
      { kind: "form", form: "ticket", title: "Ticket details" },
      {
        kind: "steps",
        title: "What happens next",
        items: [
          { title: "Send your request", body: "Submit the prepared email to the export desk." },
          { title: "Keep your reference", body: "Include your AWB or M5C reference so we can identify the shipment." },
          { title: "Share updates", body: "Add photos or documents when requested by the desk." },
        ],
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy – M5C Logistics",
    description:
      "How M5C Logistics collects, uses and protects personal data under applicable Indian data protection law.",
    eyebrow: "Legal / Privacy policy",
    intro:
      "Draft policy supplied in the source HTML. It must be reviewed by M5C's legal counsel before publication.",
    sections: [
      {
        kind: "prose",
        title: "Privacy policy",
        subsections: [
          { title: "1. At a glance", body: "M5C collects data needed to provide logistics, customs, support and website services." },
          { title: "2. Data we collect", body: "Contact details, shipment and customs information, KYC records, payment records and website usage data may be collected." },
          { title: "3. Why we use it", body: "Data is used to book, clear, transport and deliver shipments; provide tracking; respond to enquiries; and meet legal obligations." },
          { title: "4. Consent and withdrawal", body: "Where consent is the basis for processing, you may withdraw it. Withdrawal may affect the service requested." },
          { title: "5. Who we share it with", body: "Information may be shared with carriers, customs authorities, service providers and other parties needed to perform the requested service." },
          { title: "6. Transfers outside India", body: "Shipment data may be transferred to destination countries and overseas service providers as needed for delivery." },
          { title: "7. How long we keep it", body: "Records are retained as required for service delivery, legal compliance and dispute handling." },
          { title: "8. Security and breaches", body: "M5C should apply reasonable safeguards and notify affected people or authorities when required by law." },
          { title: "9. Your rights", body: "You may request access, correction, erasure, grievance redressal or other rights available under applicable law." },
          { title: "10. Children's data", body: "Services are intended for businesses and adults. The source policy states that children's data is not knowingly collected without required consent." },
          { title: "11. Cookies", body: "Essential cookies may operate the website. Analytics cookies should be used only with any consent required by law." },
          { title: "12. Grievance Officer", body: "[Name], Grievance Officer · M 5 Continent Logistics Solution (P) Ltd. · grievance@m5clogs.com · +91 11 4711 1700." },
        ],
      },
    ],
  },
  terms: {
    title: "Terms and Conditions of Carriage – M5C Logistics",
    description:
      "Terms and conditions for shipping, customs and freight services provided by M5C Logistics.",
    eyebrow: "Legal / Terms",
    intro: "Draft terms supplied in the source HTML. Review with legal counsel and confirm all bracketed values before publishing.",
    sections: [
      {
        kind: "prose",
        title: "Terms and Conditions of Service",
        subsections: [
          { title: "1. Services", body: "M5C arranges pickup, consolidation, export customs clearance, postal, express, air or sea carriage, destination delivery, warehousing and returns as agreed in the booking or quote." },
          { title: "2. Shipper responsibilities", body: "The shipper must provide truthful contents, quantity and value, accurate invoices and documents, safe packaging, and ensure the shipment is lawful." },
          { title: "3. Prohibited and restricted goods", body: "Goods prohibited by Indian law, destination law or carrier rules are not accepted. Restricted goods require prior approval and the required documents." },
          { title: "4. Customs, duties and taxes", body: "Export filings are based on information supplied by the shipper. Destination duties depend on DDP or DDU/DAP terms; incentives remain subject to eligibility and government rules." },
          { title: "5. Rates and weight", body: "Charges are based on the greater of actual weight and volumetric weight (L × W × H in cm ÷ 5,000 for express and postal parcels), unless the quote states otherwise." },
          { title: "6. Payment", body: "Payment is due before dispatch unless an approved credit account applies. Confirm credit terms and overdue charges before publication." },
          { title: "7. Transit times", body: "Transit times are estimates unless a guaranteed service is expressly booked in writing." },
          { title: "8. Liability", body: "Liability limits must be confirmed by legal counsel and cannot exclude liability that cannot legally be limited." },
          { title: "9. Insurance", body: "Optional cargo insurance is subject to the insurer's policy terms and confirmed pricing." },
          { title: "10. Claims", body: "Claims must be reported within the applicable time limit with the shipment reference, photographs and invoice. Confirm the correct claims address." },
          { title: "11. Undeliverable shipments", body: "Return, re-delivery, storage, duty and disposal costs may be payable by the shipper under the confirmed service terms." },
          { title: "12. Force majeure", body: "M5C's draft terms address events outside reasonable control, including natural disasters, government action, customs holds and carrier disruption." },
          { title: "13. Governing law and disputes", body: "The source draft specifies Indian law and courts at New Delhi. Confirm this provision with counsel." },
        ],
      },
    ],
  },
  "refund-policy": {
    title: "Cancellation and Refund Policy – M5C Logistics",
    description:
      "When you can cancel an M5C shipment and how refunds are processed.",
    eyebrow: "Legal / Refund policy",
    intro: "Draft cancellation and refund policy supplied in the source HTML. Confirm all fees and timelines before publishing.",
    sections: [
      {
        kind: "table",
        title: "Cancellation and refund schedule",
        headers: ["When you cancel", "What you pay", "Refund"],
        rows: [
          ["Before pickup", "Nothing", "Full refund of any prepayment"],
          ["After pickup, before export filing", "Pickup and handling charge [₹X]", "Balance refunded"],
          ["After export customs filing", "Filing, handling and carrier costs incurred", "Balance refunded, if any"],
          ["After dispatch to carrier", "Freight charge; return costs if requested", "No refund of freight"],
        ],
      },
      {
        kind: "prose",
        title: "Refunds for service failures",
        subsections: [
          { title: "Service failures", body: "If M5C fails to dispatch within the agreed time through its own fault, the source draft allows cancellation and a refund of charges for that shipment." },
          { title: "How refunds are paid", body: "Refunds are made to the original payment method or the bank account on file within [7–10] working days of approval." },
          { title: "How to cancel", body: "Email info@m5clogs.com with your M5C reference. Cancellation is effective when M5C confirms it." },
        ],
      },
    ],
  },
} satisfies Record<string, SitePage>;

export type SitePageSlug = keyof typeof sitePages;
