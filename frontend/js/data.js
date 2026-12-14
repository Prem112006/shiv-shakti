// ============================================================================
// SERVICES & PROJECTS DATA (Plain JavaScript)
// Edit SERVICES or PROJECTS arrays below to add/remove items easily.
// ============================================================================

window.ShivShaktiData = (() => {
  const SERVICES = [
    // Residential Furniture (6)
    {
      id: "bedroom-furniture",
      name: "Bedroom Furniture",
      category: "Residential",
      description:
        "Hydraulic storage beds, upholstered headboards, bedside tables, and dressing consoles crafted for serene everyday comfort.",
      longDescription:
        "Your bedroom should combine restful warmth with clutter-free storage. We design and fabricate custom hydraulic box beds, cushioned or fluted timber headboards, matching bedside tables, study/vanity corners, and full dressing consoles built strictly to your room dimensions.",
      idealFor: "Master Bedrooms, Guest Rooms, Kids Bedrooms & Villas",
      timeline: "2 – 4 Weeks",
      materials: {
        core: "18mm BWP / Commercial Grade Plywood & Seasoned Hardwood",
        finishes: "Natural Teak Veneer, Matte Laminate, Acrylic or PU Polish",
        hardware: "Heavy-Duty Hydraulic Lift Channels & Soft-Close Drawer Slides",
      },
      highlights: [
        "Noise-free hydraulic storage bed frames with strong steel lift brackets",
        "Custom padded, fluted wood, or cane-accented headboards",
        "Matching floating or floor-standing bedside tables with concealed wiring",
        "Integrated dressing mirror units with hidden jewelry & cosmetic organizers",
      ],
      image:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Custom luxury bedroom bed frame, fluted headboard, and side tables",
    },
    {
      id: "modular-kitchen",
      name: "Modular Kitchen",
      category: "Residential",
      description:
        "Ergonomic L-shaped, U-shaped, and island kitchens with moisture-resistant ply, soft-close channels, and sleek finishes.",
      longDescription:
        "Built for heavy Indian cooking workflows and effortless upkeep, our modular kitchens combine calibrated moisture-resistant BWP marine plywood carcasses with precision-aligned drawers, corner carousels, tall pantry units, and easy-to-clean shutter finishes.",
      idealFor: "New Apartments, Independent Homes, Kitchen Renovations",
      timeline: "3 – 5 Weeks",
      materials: {
        core: "IS:710 BWP Marine Plywood / HDHMR Moisture-Resistant Carcass",
        finishes: "High-Gloss Acrylic, Matte Anti-Fingerprint Laminate, Fluted Glass & PU",
        hardware: "Soft-Close Tandem Drawers, Pantry Pull-Outs & Corner Magic Units",
      },
      highlights: [
        "Tailored L-shaped, U-shaped, parallel, or island kitchen ergonomics",
        "Moisture-proof under-sink aluminum/PVC lining and ventilation cutouts",
        "Dedicated tall units for built-in microwave, OTG, and bottle pull-outs",
        "Concealed profile lighting under overhead cabinets for crisp counter visibility",
      ],
      image:
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Modern modular kitchen cabinetry with warm wood accents and island",
    },
    {
      id: "wardrobes",
      name: "Wardrobes",
      category: "Residential",
      description:
        "Floor-to-ceiling sliding, hinged, and walk-in wardrobes engineered with smart internal organizers and mirror shutters.",
      longDescription:
        "Maximize every square foot of wall height with custom floor-to-ceiling wardrobes and loft storage. Whether you prefer sleek sliding tracks for compact bedrooms or grand walk-in closets with glass shutters and warm sensor lighting, every compartment is planned around your wardrobe.",
      idealFor: "Master Suites, Walk-In Closets, Compact Bedrooms & Kids Rooms",
      timeline: "2 – 3 Weeks",
      materials: {
        core: "18mm Calibrated Commercial / BWP Plywood with 1mm Edge Banding",
        finishes: "Veneer, Textured Laminate, Lacquered Glass & Fluted Profiles",
        hardware: "Smooth-Glide Sliding Channels, Soft-Close Hinges & Trouser Pull-Outs",
      },
      highlights: [
        "Floor-to-ceiling design with seamless overhead loft storage",
        "Custom internal dividers for sarees, blazers, drawers, and locker safes",
        "Aluminum-framed tinted glass or full-length mirror shutter options",
        "Motion-sensor LED strip lighting inside hanging bays",
      ],
      image:
        "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Handcrafted solid wood wardrobe cabinet with clean minimalist doors",
    },
    {
      id: "living-room-furniture",
      name: "Living Room Furniture",
      category: "Residential",
      description:
        "Bespoke sofas, wooden coffee tables, accent consoles, and wall paneling that anchor warm, welcoming living spaces.",
      longDescription:
        "Your living room sets the tone for the entire home. We craft solid-wood and upholstered seating, sculptural center tables, foyer shoe & key consoles, dining sets, and architectural wall paneling tailored to your room's traffic flow and natural light.",
      idealFor: "Living Rooms, Drawing Rooms, Foyers & Open-Plan Lounges",
      timeline: "2 – 4 Weeks",
      materials: {
        core: "Seasoned Teak / Marandi Solid Wood & High-Density Foam Framing",
        finishes: "Melamine / PU Wood Polish, Natural Veneer & Performance Fabrics",
        hardware: "Concealed Console Hinges, Brass Inlays & Felt Floor Glides",
      },
      highlights: [
        "Custom L-shaped, 3+2, or lounge sofas sized cleanly to room proportions",
        "Solid-wood coffee tables, nesting side tables, and entryway consoles",
        "Fluted timber, brass inlay, or stone-cladded feature wall paneling",
        "Matching dining tables and crockery sideboards for open living-dining plans",
      ],
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Spacious contemporary living room with custom sofa and wooden ceiling",
    },
    {
      id: "tv-units",
      name: "TV Units",
      category: "Residential",
      description:
        "Floating media consoles, fluted wooden backdrops, concealed cable routing, and ambient LED display niches.",
      longDescription:
        "Turn your entertainment wall into an uncluttered focal point. Our custom TV units hide every set-top box, router, and power cable behind clean access panels while pairing floating storage drawers with warm wood louvers and backlit display shelves.",
      idealFor: "Living Rooms, Family Lounges & Master Bedroom Media Walls",
      timeline: "1 – 2 Weeks",
      materials: {
        core: "18mm Moisture-Resistant Plywood & Charcoal/Wood Louver Panels",
        finishes: "Walnut Veneer, Matte Laminate, Marble-Look Laminate & Profile LED",
        hardware: "Push-to-Open / Soft-Close Drawer Channels & Hidden Wire Grommets",
      },
      highlights: [
        "100% concealed HDMI, power, and Wi-Fi router wire management",
        "Floating bottom consoles for effortless floor cleaning underneath",
        "Warm backlit display niches for books, art pieces, and soundbars",
        "Engineered wall-mount reinforcement for large-format 55–85 inch TVs",
      ],
      image:
        "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Warm living space with custom wood furniture and media lounge setup",
    },
    {
      id: "customized-home-furniture",
      name: "Customized Home Furniture",
      category: "Residential",
      description:
        "Tailor-made study desks, pooja units, crockery cabinets, shoe racks, and full-home turnkey woodwork built to measure.",
      longDescription:
        "Every home has unique corners and traditions that ready-made furniture never fits properly. We build bespoke pooja mandirs, ergonomic work-from-home study stations, bar/crockery cabinets, utility laundry storage, and complete full-home turnkey woodwork.",
      idealFor: "Full-Home Contracting, Study Rooms, Pooja Corners & Balconies",
      timeline: "2 – 6 Weeks (Scope Dependent)",
      materials: {
        core: "BWP / MR Plywood, Seasoned Timber & Corian / Stone Accents",
        finishes: "CNC Jaali Cuts, Gold Brass Accents, Veneers & Matte Laminates",
        hardware: "Soft-Close Hinges, Lockable Drawers & Glass Display Fittings",
      },
      highlights: [
        "Custom pooja units with CNC wood jaali, bell niches, and drawer storage",
        "Ergonomic study & WFH desks with overhead bookcases and task lighting",
        "Glass-front crockery units, bar counters, and ventilated shoe cabinets",
        "Single-contract full-home execution across all rooms with unified finishes",
      ],
      image:
        "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Bespoke residential seating, side tables, and wall paneling",
    },

    // Commercial Furniture (6)
    {
      id: "office-furniture",
      name: "Office Furniture",
      category: "Commercial",
      description:
        "Executive cabins, conference tables, storage credenzas, and acoustic partitions built for productive modern offices.",
      longDescription:
        "Create an organized, impressive workplace that reflects your company's professionalism. We fabricate executive MD desks, boardroom conference tables with integrated power boxes, file credenzas, and sleek wood-and-glass cabin partitions.",
      idealFor: "Corporate Offices, CA/Law Practices, Clinics & Co-Working Studios",
      timeline: "2 – 5 Weeks",
      materials: {
        core: "Heavy-Duty Commercial Plywood, Blockboard & Powder-Coated Steel",
        finishes: "Scratch-Resistant Textured Laminate, Veneer & Toughened Glass",
        hardware: "Flip-Top Power Boxes, Cable Trays & Central-Lock Pedestals",
      },
      highlights: [
        "Large conference tables with concealed pop-up HDMI/power modules",
        "Executive desks paired with matching back-credenza storage",
        "Wood-framed toughened glass partitions for quiet acoustic cabins",
        "Durable scratch- and stain-resistant surfaces built for daily team use",
      ],
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Modern office workspace with timber partitions and custom cabinetry",
    },
    {
      id: "cafe-furniture",
      name: "Cafe Furniture",
      category: "Commercial",
      description:
        "Durable solid-wood cafe tables, bar stools, barista service counters, and cozy banquette seating with high-traffic finishes.",
      longDescription:
        "Great cafes keep guests lingering comfortably while withstanding non-stop daily service. We craft solid-wood and metal-base cafe tables, custom espresso/POS counters, pastry display cladding, communal benches, and cozy cushioned banquettes.",
      idealFor: "Coffee Shops, Bakeries, Dessert Parlors & Tea Lounges",
      timeline: "2 – 4 Weeks",
      materials: {
        core: "Seasoned Solid Wood, BWP Marine Ply & Mild Steel Frames",
        finishes: "Waterproof Matte PU Coating, Compact Laminate & Commercial Fabric",
        hardware: "Heavy-Duty Leveling Glides, Concealed Cash Drawers & Stainless Trim",
      },
      highlights: [
        "Spill- and heat-resistant sealed tabletops built for continuous turnover",
        "Ergonomic barista/POS counters planned around coffee machine & sink plumbing",
        "Space-maximizing wall banquette seating with under-bench storage",
        "Custom menu boards, condiment stations, and warm timber wall cladding",
      ],
      image:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Inviting cafe interior featuring custom wooden counter and seating",
    },
    {
      id: "restaurant-furniture",
      name: "Restaurant Furniture",
      category: "Commercial",
      description:
        "Custom dining tables, upholstered booths, host desks, and architectural timber wall slats tailored for hospitality venues.",
      longDescription:
        "From intimate fine-dining rooms to bustling all-day restaurants, we manufacture dining table clusters, plush tufted booth seating, host/waiter service stations, bar counters, and acoustic timber wall slats that elevate guest comfort.",
      idealFor: "Fine Dining Restaurants, Family Kitchens, Bistros & Cloud-Kitchen Lounges",
      timeline: "3 – 5 Weeks",
      materials: {
        core: "Solid Hardwood, BWP Plywood & High-Resilience Commercial Foam",
        finishes: "Stain-Proof Leatherette, PU-Sealed Timber & Fluted Oak/Walnut Slats",
        hardware: "Weighted Cast-Iron/MS Table Bases & Soft-Close Cutlery Stations",
      },
      highlights: [
        "Modular 2-seater and 4-seater tables that combine smoothly for large groups",
        "Easy-wipe commercial upholstery booths with comfortable lumbar angles",
        "Host reception podiums and discreet POS/cutlery waiter stations",
        "Architectural wooden ceiling baffles and slatted feature walls",
      ],
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Upscale restaurant interior with custom wood dining tables and booths",
    },
    {
      id: "commercial-interior-furniture",
      name: "Commercial Interior Furniture",
      category: "Commercial",
      description:
        "Complete contracting for retail showrooms, clinics, salons, and studios—combining display fixtures with clean carpentry.",
      longDescription:
        "Turnkey interior woodwork for retail stores, boutiques, dental/medical clinics, salons, and architectural showrooms. We align display shelving, backlit product niches, billing desks, and storage walls cleanly with your brand palette.",
      idealFor: "Retail Showrooms, Salons, Medical Clinics, Jewellers & Boutiques",
      timeline: "3 – 6 Weeks",
      materials: {
        core: "Commercial Plywood, HDHMR, Toughened Glass & Brushed Brass/SS",
        finishes: "High-Pressure Laminates, Duco/PU Paint & Integrated Showcase LEDs",
        hardware: "Lockable Glass Display Tracks, Heavy Shelf Brackets & Concealed Hinges",
      },
      highlights: [
        "Backlit retail merchandise shelving and island display gondolas",
        "Clean-surface clinical cabinetry and hygienic salon styling stations",
        "Billing counters with concealed POS, printer, and UPS compartments",
        "Fast-track execution planned around your store launch date",
      ],
      image:
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Expansive commercial interior fitted with custom timber tables and bars",
    },
    {
      id: "reception-workstation-furniture",
      name: "Reception & Workstation Furniture",
      category: "Commercial",
      description:
        "Signature reception counters and modular multi-desk workstations with concealed raceways and ergonomic clearances.",
      longDescription:
        "Make a strong first impression at the entrance while keeping daily team seating organized. We fabricate sculpted fluted or stone-accented reception desks alongside multi-seat modular workstation bays with neat LAN/power raceways and privacy dividers.",
      idealFor: "Corporate Lobbies, IT Offices, Educational Institutes & Agencies",
      timeline: "2 – 4 Weeks",
      materials: {
        core: "18–25mm Commercial Ply/MDF, Steel Legs & Acoustic Pinboard Panels",
        finishes: "Fluted Wood, Corian/Quartz Top Counters, Matte Laminate & Brass Trim",
        hardware: "Integrated Wire Raceways, Keyboard Trays & Lockable Mobile Pedestals",
      },
      highlights: [
        "Custom front-desk reception counters sized for 1–3 receptionists",
        "Linear and cluster workstations with dedicated power/network channels",
        "Fabric-wrapped acoustic desk dividers for reduced open-office noise",
        "Under-desk mobile drawer pedestals with centralized locking",
      ],
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Contemporary corporate workstation corridor and custom wooden storage",
    },
    {
      id: "customized-commercial-furniture",
      name: "Customized Commercial Furniture",
      category: "Commercial",
      description:
        "Architectural counters, display shelving, and custom commercial woodwork fabricated strictly to your brand specifications.",
      longDescription:
        "Have an architect's CAD drawing or a one-of-a-kind commercial fixture concept? We partner directly with business owners and interior designers to fabricate custom architectural counters, product demo tables, acoustic paneling, and bespoke commercial carpentry.",
      idealFor: "Architect Collaborations, Flagship Stores, Lounges & Hospitality",
      timeline: "Custom Schedule",
      materials: {
        core: "Architectural Grade Plywood, Solid Timber, Metal & Acrylic",
        finishes: "Custom Stain Matching, Veneer Book-Matching & Brass Fabrication",
        hardware: "Commercial-Grade Soft-Close & Custom Metal Joinery",
      },
      highlights: [
        "Strict adherence to architectural 2D/3D working drawings and elevations",
        "Mock-up sampling for stains, veneers, and custom joinery profiles",
        "Multi-material integration combining timber, steel, glass, and lighting",
        "Dedicated site supervisor for clean coordination with MEP & ceiling teams",
      ],
      image:
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Custom-built commercial service counter and backlit display shelving",
    },
  ];

  const PROJECTS = [
    {
      id: "proj-warm-walnut-living",
      title: "Warm Timber & Lounge Living Suite",
      category: "Residential",
      subType: "Living & TV",
      location: "[CITY] — Residence",
      year: "2026",
      area: "340 sq. ft. Living Area",
      timeline: "3 Weeks",
      scope: "Custom Sofa, Coffee Table & Ceiling Trim",
      description:
        "Full living room furniture package pairing tailored neutral upholstery with solid-wood coffee tables and warm ceiling timber paneling.",
      longDescription:
        "Designed as the social heart of a modern family residence, this project unified custom modular fabric seating with a low-profile solid-wood coffee table, handcrafted leather ottomans, and continuous timber window & ceiling framing.",
      materials: "Seasoned Teak Wood, BWP Plywood, Textured Linen Upholstery & Matte PU",
      highlights: [
        "Deep-seated modular sofa framed in seasoned hardwood with high-resilience foam",
        "Solid-wood center table with concealed lower storage shelf",
        "Matched window casing and timber soffit accents for architectural continuity",
        "Delivered and installed cleanly within 21 days from measurement",
      ],
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Custom luxury living room furniture with warm wood ceiling and sectional seating",
      gallery: [
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80",
      ],
      featured: true,
    },
    {
      id: "proj-island-modular-kitchen",
      title: "Ivory & Oak Island Modular Kitchen",
      category: "Residential",
      subType: "Kitchen",
      location: "[CITY] — Villa",
      year: "2026",
      area: "210 sq. ft. Kitchen",
      timeline: "4 Weeks",
      scope: "BWP Plywood Carcass, Island Counter & Tall Pantry",
      description:
        "Spacious modular kitchen featuring a central prep island, matte-lacquer tall units, soft-close pantry pull-outs, and warm oak overhead beam detailing.",
      longDescription:
        "Built for a family that loves hosting, this expansive modular kitchen centers around a multi-purpose prep and breakfast island. Moisture-proof marine plywood carcasses ensure long-term durability around wet zones while matte ivory shutters brighten the room.",
      materials: "IS:710 Marine BWP Ply, Satin Matte Laminate, Oak Veneer & Soft-Close Channels",
      highlights: [
        "Central island counter with double-sided drawer storage and bar-stool overhang",
        "Tall pull-out pantry larder and dedicated appliance housing",
        "Soft-close heavy-duty cutlery and thali tandem drawers",
        "Under-cabinet warm LED task strips with concealed drivers",
      ],
      image:
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Modern white and oak modular kitchen with central island and bar stools",
      gallery: [
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&w=1200&q=80",
      ],
      featured: true,
    },
    {
      id: "proj-fluted-master-bedroom",
      title: "Fluted Upholstered Master Bedroom",
      category: "Residential",
      subType: "Bedroom",
      location: "[CITY] — 4 BHK Penthouse",
      year: "2025",
      area: "240 sq. ft. Master Suite",
      timeline: "3 Weeks",
      scope: "King Hydraulic Bed, Side Tables & Wall Paneling",
      description:
        "Custom king-size platform bed with vertically fluted padded headboard, floating veneer nightstands, and warm brass-finished accents.",
      longDescription:
        "A serene penthouse bedroom crafted around a bespoke king hydraulic bed with generous under-mattress storage. Vertically fluted upholstery softens the sleeping wall while custom floating side drawers keep floor space open and airy.",
      materials: "18mm BWP Plywood, Velvet-Touch Upholstery, Dark Oak Veneer & Hydraulic Fittings",
      highlights: [
        "Full-capacity hydraulic lift storage bed with reinforced steel frame",
        "Wall-to-wall vertically fluted upholstered headboard",
        "Two floating nightstands with soft-close drawers and concealed switch cutouts",
        "Coordinated dresser console and bench seating at foot of bed",
      ],
      image:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Contemporary master bedroom with custom fluted upholstered bed frame",
      gallery: [
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80",
      ],
      featured: true,
    },
    {
      id: "proj-executive-office-studio",
      title: "Timber & Glass Executive Office",
      category: "Commercial",
      subType: "Office",
      location: "[CITY] — Corporate Tower",
      year: "2026",
      area: "1,650 sq. ft. Office",
      timeline: "4 Weeks",
      scope: "Acoustic Partitions, Lounge Seating & Storage",
      description:
        "Collaborative commercial office fit-out with natural oak glass-partition frames, built-in open shelving, and ergonomic client lounge furniture.",
      longDescription:
        "Executed for an advisory firm seeking warmth without sacrificing acoustic privacy, this project features solid-wood framed toughened-glass cabin partitions, modular client lounge seating, and custom open-and-closed document storage walls.",
      materials: "Commercial Grade Ply, Natural Oak Veneer, Toughened Glass & Acoustic Felt",
      highlights: [
        "Timber-framed toughened glass cabin walls with sound-dampening seals",
        "Custom reception lounge chairs and low modular sofa seating",
        "Built-in birch/oak display and binder storage cabinetry",
        "Completed ahead of the client's team move-in deadline",
      ],
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Modern office interior with custom wooden partitions and seating",
      gallery: [
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      ],
      featured: true,
    },
    {
      id: "proj-artisan-roastery-cafe",
      title: "Artisan Wood Roastery & Cafe",
      category: "Commercial",
      subType: "Cafe & Restaurant",
      location: "[CITY] — High Street",
      year: "2025",
      area: "1,100 sq. ft. Cafe",
      timeline: "3.5 Weeks",
      scope: "Barista Counter, Cafe Tables & Shelving",
      description:
        "Turnkey cafe woodwork featuring a long solid-wood service counter, custom cafe dining tables, and durable polyurethane-sealed seating.",
      longDescription:
        "For this bustling neighborhood coffee roastery, we built a centerpiece espresso bar with concealed plumbing and POS bays, surrounded by custom two-top and four-top solid-wood dining tables and backlit retail bean shelving.",
      materials: "Seasoned Timber, BWP Marine Ply, Matte Waterproof PU & Mild Steel",
      highlights: [
        "Long barista service counter with stainless prep recesses and storage underneath",
        "Water- and heat-resistant sealed tabletops for continuous daily service",
        "Coordinated wooden bar stools, dining chairs, and cushioned corner bench",
        "Back-bar open display shelves for coffee tins and merchandise",
      ],
      image:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Warm cafe interior featuring custom wooden counter and table seating",
      gallery: [
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
      ],
      featured: true,
    },
    {
      id: "proj-fine-dine-bistro",
      title: "Signature Wood-Slat Fine Dining",
      category: "Commercial",
      subType: "Cafe & Restaurant",
      location: "[CITY] — Commercial Hub",
      year: "2025",
      area: "2,200 sq. ft. Restaurant",
      timeline: "5 Weeks",
      scope: "Booth Seating, Dining Tables & Slatted Walls",
      description:
        "High-end restaurant interior crafted with vertical timber wall slats, deep tufted leather booth seating, and scratch-resistant tabletops.",
      longDescription:
        "To deliver an upscale dining ambiance, our team fabricated towering vertical timber wall screens, plush perimeter tufted leatherette booths, custom wood-and-steel dining tables, and discreet service stations for smooth floor hospitality.",
      materials: "Teak Veneer Slats, Commercial Marine Ply, High-Density Foam & Commercial Leatherette",
      highlights: [
        "Floor-to-ceiling vertical wooden slat partitions for warm acoustics",
        "Custom U-shaped and linear tufted booth seating with stain-proof upholstery",
        "Heavy weighted-base dining tables engineered to stay wobble-free",
        "Integrated host desk and concealed cutlery/napkin service cabinets",
      ],
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Fine dining restaurant with wooden slatted walls and custom booth seating",
      gallery: [
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
      ],
      featured: true,
    },
    {
      id: "proj-teak-minimalist-wardrobe",
      title: "Natural Teak Minimalist Wardrobe",
      category: "Residential",
      subType: "Wardrobe",
      location: "[CITY] — Apartment",
      year: "2025",
      area: "Bedroom Storage Wall",
      timeline: "2 Weeks",
      scope: "Custom Veneered Wardrobe & Concealed Handles",
      description:
        "Clean-lined double-door wardrobe crafted in warm teak veneer with integrated recessed finger pulls, soft-close hinges, and custom drawer organizers.",
      longDescription:
        "Crafted for a minimalist apartment bedroom, this wardrobe pairs natural horizontal-grain teak veneer with recessed solid-wood finger pulls and tailored internal compartments including soft-close jewelry drawers and dual hanging bays.",
      materials: "18mm BWP Plywood, Natural Burmese Teak Veneer & Soft-Close Hinges",
      highlights: [
        "Seamless recessed wooden handles with smooth chamfered grip",
        "Internal velvet-lined accessory drawer and hidden locker compartment",
        "Anti-warp straightener channels built into tall wardrobe shutters",
        "Hand-rubbed matte melamine finish highlighting natural wood grain",
      ],
      image:
        "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Minimalist wooden wardrobe cabinet with recessed handles",
      gallery: [
        "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      id: "proj-open-plan-kitchen-living",
      title: "Open-Concept Kitchen & Dining",
      category: "Residential",
      subType: "Kitchen",
      location: "[CITY] — Duplex Home",
      year: "2025",
      area: "420 sq. ft. Open Plan",
      timeline: "4 Weeks",
      scope: "Modular Kitchen, Breakfast Bar & Living Console",
      description:
        "Seamless open-plan residential woodwork uniting sage-toned island cabinetry with bespoke living room seating and concealed storage.",
      longDescription:
        "Executed as a unified open-plan living and kitchen contract, we balanced cool sage island cabinetry and white tall pantry units with warm living-room sofa seating and matching timber accents.",
      materials: "BWP Marine Ply, Matte PU Lacquer, Quartz Countertops & Soft-Close Hardware",
      highlights: [
        "Coordinated color palette linking kitchen island to living room furniture",
        "Full-height concealed utility pantry and built-in chimney housing",
        "Deep pot-and-pan drawers with anti-skid mats",
        "Custom sofa and side table grouping sized for open circulation",
      ],
      image:
        "https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Open plan residential kitchen island and living room furniture",
      gallery: [
        "https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      id: "proj-corporate-workstation-bay",
      title: "Corporate Workstation & Credenza Bay",
      category: "Commercial",
      subType: "Reception",
      location: "[CITY] — IT Park",
      year: "2026",
      area: "2,800 sq. ft. Floor",
      timeline: "4.5 Weeks",
      scope: "Modular Workstations, Low Credenzas & Cabins",
      description:
        "Sleek commercial corridor and workstation installation featuring custom walnut credenzas, modular desk clusters, and matte-black glass cabins.",
      longDescription:
        "Designed for a growing corporate floorplate, we delivered linear workstation bays, lockable corridor credenza storage, built-in pantry cabinetry, and framed glass meeting rooms—keeping every data and power cable hidden inside integrated raceways.",
      materials: "Commercial Plywood, Walnut Laminate, Powder-Coated Steel & Toughened Glass",
      highlights: [
        "Modular workstation clusters with integrated power & LAN channels",
        "Custom low walnut credenzas dividing open bays cleanly",
        "Executive meeting room table and pantry coffee station cabinetry",
        "Precision site execution completed outside building business hours",
      ],
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Modern corporate office corridor with custom wooden credenza storage",
      gallery: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      id: "proj-sculptural-living-lounge",
      title: "Scandinavian Living & Media Lounge",
      category: "Residential",
      subType: "Living & TV",
      location: "[CITY] — Residence",
      year: "2025",
      area: "280 sq. ft. Lounge",
      timeline: "2.5 Weeks",
      scope: "Sectional Sofa, Sculpted Wood Tables & Media Wall",
      description:
        "Airy contemporary lounge outfitted with solid turned-wood coffee tables, tailored sectional seating, and clean media storage.",
      longDescription:
        "Focusing on natural light and tactile timber shapes, this residence features custom turned solid-wood nesting coffee tables, a deep corner sectional sofa in breathable woven linen, and low-glare media cabinetry.",
      materials: "Turned Solid Ash/Teak Wood, Commercial Ply & Woven Linen Fabric",
      highlights: [
        "Hand-turned solid wood coffee tables with smooth rounded edges",
        "Custom L-shaped sectional sized for family movie nights",
        "Coordinated floating TV unit with concealed cable conduit",
        "Kid-friendly rounded timber corners and stain-guarded fabric",
      ],
      image:
        "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Bright living room featuring round solid wood coffee tables and lounge sofa",
      gallery: [
        "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      id: "proj-botanical-accent-suite",
      title: "Heritage Green & Tan Living Accent",
      category: "Residential",
      subType: "Living & TV",
      location: "[CITY] — Bungalow",
      year: "2024",
      area: "310 sq. ft. Drawing Room",
      timeline: "3 Weeks",
      scope: "Custom Tan Leather Sofa, Sideboards & Framing",
      description:
        "Rich residential seating arrangement featuring bespoke tan upholstery, matte-black metal-and-wood side tables, and custom wall paneling.",
      longDescription:
        "Built for a bungalow drawing room with bold botanical wall tones, we crafted a bespoke tan leather-finish sofa, warm wooden accent armchairs, and custom metal-framed timber coffee and side tables.",
      materials: "Seasoned Hardwood, Matte Black MS Frame, Tan Leatherette & Wood Veneer",
      highlights: [
        "Bespoke tan three-seater sofa with tailored button-tufted cushions",
        "Matching solid-wood & matte-steel center and corner tables",
        "Custom timber picture-frame trim and accent sideboard",
        "Hand-finished matte natural wood polish",
      ],
      image:
        "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Bespoke living room with tan sofa, wooden coffee table, and accent wall",
      gallery: [
        "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      id: "proj-industrial-bistro-hall",
      title: "All-Day Dining & Co-Work Bistro",
      category: "Commercial",
      subType: "Cafe & Restaurant",
      location: "[CITY] — Retail Plaza",
      year: "2026",
      area: "2,600 sq. ft. Bistro",
      timeline: "5 Weeks",
      scope: "Communal Tables, Counter & Mezzanine Railings",
      description:
        "High-capacity hospitality contracting delivering custom communal oak tables, counter cladding, and durable commercial seating.",
      longDescription:
        "Combining daytime co-work comfort with evening dining energy, this spacious bistro features long solid-oak communal tables, two-seater café tables, a wood-cladded order counter, and custom cushioned perimeter seating.",
      materials: "Solid Oak / Ash Timber, BWP Plywood, Steel Legs & Commercial PU Sealant",
      highlights: [
        "Long communal tables with integrated under-table power outlets for guests",
        "Full-length counter front cladding with durable kick-plates",
        "Heavy-duty commercial dining chairs and cushioned bench bays",
        "Weather-resistant clear coat engineered for frequent sanitizing",
      ],
      image:
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Spacious commercial bistro with custom timber tables and service bar",
      gallery: [
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
      ],
    },
  ];

  return { SERVICES, PROJECTS };
})();
