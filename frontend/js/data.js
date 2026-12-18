// ============================================================================
// SERVICES & PROJECTS DATA (Plain JavaScript)
// Every single service (12) and project (12) has its own distinct design &
// Before/After photo pair matching its exact name and category.
// ============================================================================

window.ShivShaktiData = (() => {
  const PAIRS = {
    kitchenWalnut: {
      before: "assets/work/kitchen-before.jpg",
      after: "assets/work/kitchen-after.jpg",
    },
    kitchenCharcoal: {
      before: "assets/work/kitchen3-before.jpg",
      after: "assets/work/kitchen3-after.jpg",
    },
    bedroomTeak: {
      before: "assets/work/bedroom-before.jpg",
      after: "assets/work/bedroom-after.jpg",
    },
    bedroomBacklit: {
      before: "assets/work/bedroom3-before.jpg",
      after: "assets/work/bedroom3-after.jpg",
    },
    livingFlutedTv: {
      before: "assets/work/living-before.jpg",
      after: "assets/work/living-after.jpg",
    },
    livingArchitectural: {
      before: "assets/work/living-arch-before.jpg",
      after: "assets/work/living-arch-after.jpg",
    },
    livingModernTv: {
      before: "assets/work/living3-before.jpg",
      after: "assets/work/living3-after.jpg",
    },
    homeCustom: {
      before: "assets/work/home-custom-before.jpg",
      after: "assets/work/home-custom-after.jpg",
    },
    wardrobeSliding: {
      before: "assets/work/wardrobe-before.jpg",
      after: "assets/work/wardrobe-after.jpg",
    },
    wardrobeGreigeFluted: {
      before: "assets/work/wardrobe3-before.jpg",
      after: "assets/work/wardrobe3-after.jpg",
    },
    officeWorkstations: {
      before: "assets/work/office-before.jpg",
      after: "assets/work/office-after.jpg",
    },
    officeCorridor: {
      before: "assets/work/office2-before.jpg",
      after: "assets/work/office2-after.jpg",
    },
    officeTimberStudio: {
      before: "assets/work/studio-before.jpg",
      after: "assets/work/studio-after.jpg",
    },
    cafeRoastery: {
      before: "assets/work/cafe-before.jpg",
      after: "assets/work/cafe-after.jpg",
    },
    restaurantFineDine: {
      before: "assets/work/restaurant-before.jpg",
      after: "assets/work/restaurant-after.jpg",
    },
    commercialBistro: {
      before: "assets/work/bistro-before.jpg",
      after: "assets/work/bistro-after.jpg",
    },
  };

  const SERVICES = [
    // Residential Furniture (6 — all unique photos)
    {
      id: "bedroom-furniture",
      beforeImage: PAIRS.bedroomTeak.before,
      beforeAlt:
        "Bare unfurnished apartment bedroom prior to custom bed and wardrobe installation",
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
      image: PAIRS.bedroomTeak.after,
      imageAlt:
        "Completed Indian master bedroom with teak platform bed, upholstered headboard, and full wardrobe",
    },
    {
      id: "modular-kitchen",
      beforeImage: PAIRS.kitchenWalnut.before,
      beforeAlt:
        "Bare cement-plastered kitchen walls and open kadappa granite platform before modular work",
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
      image: PAIRS.kitchenWalnut.after,
      imageAlt:
        "Completed custom Indian modular kitchen with walnut base cabinets, cream shutters, and tall pantry",
    },
    {
      id: "wardrobes",
      beforeImage: PAIRS.wardrobeSliding.before,
      beforeAlt:
        "Bare plastered recessed wall with contractor pencil marks and concrete loft slab before wardrobe install",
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
      image: PAIRS.wardrobeSliding.after,
      imageAlt:
        "Completed sliding teak laminate wardrobe with frosted glass band, loft cabinets, and dressing console",
    },
    {
      id: "living-room-furniture",
      beforeImage: PAIRS.livingArchitectural.before,
      beforeAlt:
        "Empty unfurnished architectural living room with timber window frames and bare plank flooring before sofa and table installation",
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
      image: PAIRS.livingArchitectural.after,
      imageAlt:
        "Spacious contemporary living room with custom sofa, solid wood center table, and architectural wood trim",
    },
    {
      id: "tv-units",
      beforeImage: PAIRS.livingFlutedTv.before,
      beforeAlt:
        "Bare TV wall with exposed electrical conduit and socket cutouts before fluted walnut paneling",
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
      image: PAIRS.livingFlutedTv.after,
      imageAlt:
        "Completed fluted walnut TV panel and floating media console in a sunlit living room",
    },
    {
      id: "customized-home-furniture",
      beforeImage: PAIRS.homeCustom.before,
      beforeAlt:
        "Bare plastered apartment wall with exposed electrical switchboxes before bespoke home woodwork and paneling",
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
      image: PAIRS.homeCustom.after,
      imageAlt:
        "Bespoke residential seating, solid wood side tables, and custom wall paneling",
    },

    // Commercial Furniture (6 — all unique photos)
    {
      id: "office-furniture",
      beforeImage: PAIRS.officeWorkstations.before,
      beforeAlt:
        "Bare commercial office concrete shell with floor electrical conduits prior to workstation fit-out",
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
      image: PAIRS.officeWorkstations.after,
      imageAlt:
        "Completed corporate office with walnut modular workstations, storage walls, and glass manager cabin",
    },
    {
      id: "cafe-furniture",
      beforeImage: PAIRS.cafeRoastery.before,
      beforeAlt:
        "Raw cement-plastered commercial shell with exposed plumbing stub-outs before cafe fit-out",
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
      image: PAIRS.cafeRoastery.after,
      imageAlt:
        "Completed cafe interior with solid wood tables, leather booth seating, slatted wall, and barista counter",
    },
    {
      id: "restaurant-furniture",
      beforeImage: PAIRS.restaurantFineDine.before,
      beforeAlt:
        "Raw concrete commercial restaurant shell with bare columns and ceiling wires prior to dining interior buildout",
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
      image: PAIRS.restaurantFineDine.after,
      imageAlt:
        "Upscale fine dining restaurant interior with custom wood slatted walls and booth seating",
    },
    {
      id: "commercial-interior-furniture",
      beforeImage: PAIRS.officeTimberStudio.before,
      beforeAlt:
        "Empty commercial studio shell with tall industrial windows and bare plastered walls prior to timber partitions",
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
      image: PAIRS.officeTimberStudio.after,
      imageAlt:
        "Completed commercial interior featuring custom timber glass partitions, open shelving, and lounge furniture",
    },
    {
      id: "reception-workstation-furniture",
      beforeImage: PAIRS.officeCorridor.before,
      beforeAlt:
        "Raw concrete office floorplate with exposed ceiling cable trays and drywall seams prior to reception and corridor fit-out",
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
      image: PAIRS.officeCorridor.after,
      imageAlt:
        "Corporate workstation corridor with custom walnut credenza cabinetry and glass meeting rooms",
    },
    {
      id: "customized-commercial-furniture",
      beforeImage: PAIRS.commercialBistro.before,
      beforeAlt:
        "Empty industrial commercial hall with exposed brick and concrete slab prior to custom bistro woodwork",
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
      image: PAIRS.commercialBistro.after,
      imageAlt:
        "Expansive custom commercial interior with communal oak tables and custom service counter",
    },
  ];

  const PROJECTS = [
    // 1. Kitchen
    {
      id: "proj-charcoal-terracotta-kitchen",
      beforeImage: PAIRS.kitchenCharcoal.before,
      beforeAlt:
        "Empty cement kitchen wall with pencil marks, electrical points, and water pipes before kitchen work",
      title: "Charcoal, Terracotta & Black Glass Kitchen",
      category: "Residential",
      subType: "Kitchen",
      location: "Ahmedabad, Gujarat — Residence",
      year: "2026",
      area: "155 sq. ft. Kitchen",
      timeline: "3.5 Weeks",
      scope: "Lower Cabinets, White Quartz Counter, Upper Glass Cabinets & Overhead Lofts",
      description:
        "Modern modular kitchen made with waterproof plywood, handle-free grey drawers, white quartz counter, and black glass with terracotta upper cabinets.",
      longDescription:
        "We started with a bare cement wall, open water pipes, and electrical points. First, we built strong waterproof marine plywood boxes for the bottom cabinets and fitted smooth soft-close drawers with matte grey laminate. Next, we installed a white quartz stone counter with a black sink and copper tap. On the upper wall, we made black glass and terracotta-colour cabinets, topped with grey loft storage and an LED light strip underneath.",
      materials: "Waterproof Marine Plywood, Matte Grey & Terracotta Laminate, Black Glass, White Quartz Stone",
      highlights: [
        "Built with waterproof marine plywood so water and steam do not damage the cabinets",
        "Handle-free grey lower drawers with smooth soft-close channels that shut quietly",
        "Easy-to-clean white quartz counter with a black sink and copper tap",
        "Black glass and terracotta upper cabinets with bright LED strip lighting under the loft",
      ],
      image: PAIRS.kitchenCharcoal.after,
      imageAlt:
        "Finished modular kitchen with grey lower drawers, white quartz counter, copper tap, and black glass with terracotta upper cabinets",
      featured: true,
    },

    // 2. Bedroom
    {
      id: "proj-taupe-backlit-bedroom",
      beforeImage: PAIRS.bedroomBacklit.before,
      beforeAlt:
        "Empty bedroom wall with pencil layout marks, open electrical switchboxes, and bare concrete floor before furniture work",
      title: "Cushioned Bed & Backlit Wall Bedroom",
      category: "Residential",
      subType: "Bedroom",
      location: "Ahmedabad, Gujarat — Residence",
      year: "2026",
      area: "225 sq. ft. Master Bedroom",
      timeline: "3 Weeks",
      scope: "Storage Bed, Cushioned Headboard, Wall Paneling, LED Shelf, Side Table & Mirror",
      description:
        "Cozy master bedroom built with 18mm plywood, teak wood borders, a soft cushioned headboard, wall paneling with warm LED shelf, and a wall-mounted side table.",
      longDescription:
        "Starting from bare plastered walls and a raw concrete floor, we built a strong 18mm plywood bed with teak wood edges and soft cushioned fabric for the headboard. Behind the bed, we fixed vertical fluted wall panels and made a wooden shelf with warm LED strip light inside. On the side, we mounted a two-drawer floating side table right under the switchboard and fitted a full-length mirror with a wooden frame.",
      materials: "18mm Waterproof Plywood, Teak Wood Veneer, Soft Cushion Fabric, Matte Laminate, LED Light",
      highlights: [
        "Strong 18mm plywood bed frame with teak wood borders and soft suede-feel headboard",
        "Vertical fluted wall panels with a warm LED-lit wooden display shelf above the bed",
        "Wall-mounted 2-drawer side table fitted neatly under the room switchboard",
        "Full-length mirror in a matching wooden frame with wooden ceiling strips",
      ],
      image: PAIRS.bedroomBacklit.after,
      imageAlt:
        "Finished master bedroom with cushioned bed, fluted wall panels, warm LED wooden shelf, side table, and mirror",
      featured: true,
    },

    // 3. Living & TV
    {
      id: "proj-teak-marble-tv-console",
      beforeImage: PAIRS.livingModernTv.before,
      beforeAlt:
        "Empty living room wall with open electrical boxes and hanging wires before TV unit work",
      title: "Teak Panel, Mirror & Marble-Look TV Unit",
      category: "Residential",
      subType: "Living & TV",
      location: "Ahmedabad, Gujarat — Residence",
      year: "2026",
      area: "240 sq. ft. Living & TV Wall",
      timeline: "2.5 Weeks",
      scope: "Wooden TV Wall Panel, White Marble-Look TV Cabinet, Glass Cupboard & Door Frame",
      description:
        "Living room TV unit made with plywood and teak wood veneer, a white marble-look TV cabinet, tinted bronze mirror above, and a tall glass cupboard on the side.",
      longDescription:
        "Starting with a bare wall and hanging TV wires, we built a sturdy 18mm plywood frame behind the TV so every power and speaker wire stays hidden inside. We finished the TV wall in warm teak wood veneer and fitted a bronze-tinted mirror panel above with warm LED light along the side edge. Below the TV, we made a white marble-look laminate cabinet on black metal legs, and added a tall glass-door storage cupboard and matching wood door frame on the left.",
      materials: "18mm Plywood, Teak Wood Veneer, White Marble-Look Laminate, Bronze Tinted Mirror & Glass",
      highlights: [
        "All TV, speaker, and power wires are hidden neatly inside the wooden back panel",
        "Low TV cabinet finished in white marble-look laminate with brass knobs and metal legs",
        "Warm teak wood TV backdrop topped with a bronze-tinted mirror and warm side LED light",
        "Tall wooden storage cupboard with dark glass doors and matching room door frame",
      ],
      image: PAIRS.livingModernTv.after,
      imageAlt:
        "Finished living room TV unit with teak wood wall, bronze mirror top, white marble-look cabinet, and side glass cupboard",
      featured: true,
    },

    // 4. Wardrobe
    {
      id: "proj-greige-fluted-wardrobe",
      beforeImage: PAIRS.wardrobeGreigeFluted.before,
      beforeAlt:
        "Empty bedroom corner wall with pencil marks and open switchboxes before wardrobe work",
      title: "Full-Height Matte Grey & Ribbed-Band Wardrobe",
      category: "Residential",
      subType: "Wardrobe",
      location: "Ahmedabad, Gujarat — Residence",
      year: "2026",
      area: "Full-Height Bedroom Wall",
      timeline: "2.5 Weeks",
      scope: "4-Door Full-Height Wardrobe, Ribbed Center Design, Ceiling Wood Strips & Door Frame",
      description:
        "Floor-to-ceiling 4-door wardrobe made from 18mm plywood with matte grey-beige laminate, a ribbed middle design line, black handles, and wooden ceiling strips.",
      longDescription:
        "We measured the bare wall niche and marked the layout in pencil before building the wardrobe box out of strong 18mm waterproof plywood. All four tall doors are covered in smooth matte grey-beige laminate with a neat horizontal ribbed strip across the middle and slim black handles. We cut the side panel cleanly to fit the wall switchboard, added soft-close hinges, and finished the ceiling above with warm wooden strips and spotlights.",
      materials: "18mm Waterproof Plywood, Matte Laminate, Ribbed Wood Trim, Teak Veneer & Soft-Close Hinges",
      highlights: [
        "Made with 18mm waterproof plywood from floor to ceiling for maximum clothes storage",
        "Clean ribbed wood band running straight across all four doors with slim black handles",
        "Soft-close hinges on every door so shutters close gently without banging",
        "Side switchboard fitted cleanly into the wardrobe side with matching wooden ceiling strips",
      ],
      image: PAIRS.wardrobeGreigeFluted.after,
      imageAlt:
        "Finished floor-to-ceiling 4-door matte grey-beige wardrobe with ribbed middle band, black handles, and wooden ceiling strips",
      featured: true,
    },

    // 5. Office
    {
      id: "proj-executive-office-studio",
      beforeImage: PAIRS.officeWorkstations.before,
      beforeAlt:
        "Empty concrete office hall with floor wire boxes before office furniture work",
      title: "Office Desks, Storage Wall & Glass Cabin",
      category: "Commercial",
      subType: "Office",
      location: "Ahmedabad, Gujarat — Corporate Tower",
      year: "2026",
      area: "1,800 sq. ft. Office",
      timeline: "4 Weeks",
      scope: "Staff Work Desks, Full Wall Storage Cupboards & Wooden-Frame Glass Cabin",
      description:
        "Complete office woodwork turning an empty concrete hall into clean staff desks, wall storage cupboards, and a strong glass manager cabin.",
      longDescription:
        "Starting from a bare cement floor with open floor wire boxes, we built rows of staff work desks using heavy-duty commercial plywood with white and walnut-wood laminates on powder-coated steel legs. Every computer and power wire runs hidden inside desk channels directly from the floor boxes. Along the wall we built full storage cupboards for files, and around the pillar we built a quiet manager cabin using walnut wood frames and thick toughened glass.",
      materials: "Commercial Plywood, White & Walnut Laminate, Steel Desk Legs & Thick Toughened Glass",
      highlights: [
        "Built from commercial plywood and steel frames with hidden channels for computer and power wires",
        "Manager cabin framed in walnut-finish wood with thick toughened glass for quiet meetings",
        "Full wall of upper and lower cupboards for neat office file storage",
        "Lockable under-desk drawer units fitted at every staff seat",
      ],
      image: PAIRS.officeWorkstations.after,
      imageAlt:
        "Finished office with walnut and white work desks, wall cupboards, and glass manager cabin",
      featured: true,
    },

    // 6. Reception
    {
      id: "proj-corporate-workstation-bay",
      beforeImage: PAIRS.officeCorridor.before,
      beforeAlt:
        "Empty concrete office passage with raw pillars and walls before wooden storage and glass cabin work",
      title: "Office Passage Storage & Glass Meeting Rooms",
      category: "Commercial",
      subType: "Reception",
      location: "Ahmedabad, Gujarat — Business Park",
      year: "2026",
      area: "2,400 sq. ft. Floor",
      timeline: "4.5 Weeks",
      scope: "Passage Wooden Storage Cabinets, Coffee Pantry Unit & Black-Frame Glass Cabins",
      description:
        "Clean office passage and reception area built with low walnut-wood storage cabinets, a built-in coffee pantry unit, and black-framed glass meeting rooms.",
      longDescription:
        "We turned an empty commercial office floor into a tidy workspace by building long low storage cabinets along the passage using commercial plywood and natural walnut veneer. At the end of the passage we built a neat pantry cabinet to fit the fridge and coffee machine, and installed matte-black aluminum and toughened glass partitions for the meeting rooms.",
      materials: "Commercial Plywood, Walnut Wood Veneer, Matte Black Aluminum Frames & Toughened Glass",
      highlights: [
        "Long open-and-closed walnut wood storage cabinets built along the main passage",
        "Toughened glass meeting rooms with matte-black frames to reduce outside noise",
        "Built-in office pantry unit made to fit the refrigerator and coffee maker neatly",
        "Completed cleanly and handed over on time before the team moved in",
      ],
      image: PAIRS.officeCorridor.after,
      imageAlt:
        "Finished office passage with low walnut wood storage cabinets and black-framed glass cabins",
    },

    // 7. Cafe & Restaurant #1
    {
      id: "proj-artisan-roastery-cafe",
      beforeImage: PAIRS.cafeRoastery.before,
      beforeAlt:
        "Empty cement cafe room with open water pipes and hanging ceiling wires before woodwork",
      title: "Wood-Slatted Cafe & Coffee Counter",
      category: "Commercial",
      subType: "Cafe & Restaurant",
      location: "Ahmedabad, Gujarat — High Street",
      year: "2025",
      area: "1,400 sq. ft. Cafe",
      timeline: "4 Weeks",
      scope: "Coffee Service Counter, Cushioned Booth Seats, Wood Wall Strips & Dining Tables",
      description:
        "Warm cafe interior made from solid wood, waterproof plywood, and cushioned leatherette seating, turning a bare cement shop into a welcoming coffee spot.",
      longDescription:
        "Starting from raw cement walls, bare floors, and open plumbing pipes, we built the main coffee counter right over the water lines using waterproof marine plywood and vertical wood strips. Along the walls we fixed tall wooden slat panels, made cushioned leatherette corner sofa booths with soft foam, and crafted solid-wood cafe tables sealed with waterproof matte polish for daily spills.",
      materials: "Solid Wood, Waterproof Marine Plywood, Waterproof Matte Polish & Easy-Wipe Leatherette",
      highlights: [
        "Coffee counter built from waterproof plywood and wood strips over floor water pipes",
        "Floor-to-ceiling wooden wall strips that give the cafe a warm look and softer sound",
        "Comfortable cushioned leatherette sofa booths and sturdy solid-wood chairs",
        "Tabletops sealed with waterproof matte polish so coffee spills wipe off easily",
      ],
      image: PAIRS.cafeRoastery.after,
      imageAlt:
        "Finished cafe with wooden wall strips, cushioned booth seating, solid wood tables, and coffee counter",
      featured: true,
    },

    // 8. Cafe & Restaurant #2
    {
      id: "proj-fine-dine-bistro",
      beforeImage: PAIRS.restaurantFineDine.before,
      beforeAlt:
        "Empty concrete restaurant hall with unfinished pillars and hanging wires before interior woodwork",
      title: "Wood-Slat Dining Hall & Booth Seating",
      category: "Commercial",
      subType: "Cafe & Restaurant",
      location: "Ahmedabad, Gujarat — Commercial Hub",
      year: "2025",
      area: "2,200 sq. ft. Restaurant",
      timeline: "5 Weeks",
      scope: "Tall Wood Partition Screens, Cushioned Sofa Booths & Heavy Dining Tables",
      description:
        "Family dining restaurant built with tall wooden divider screens, soft black leatherette sofa booths, and strong scratch-proof dining tables.",
      longDescription:
        "Made for busy daily restaurant service, we built tall vertical wooden slat screens out of plywood and teak veneer to divide the dining hall into cozy sections. Along the walls we made deep cushioned sofa booths with high-density foam and stain-proof black leatherette, paired with heavy-base solid-wood tables, a welcome counter, and waiter cutlery stations.",
      materials: "Teak Wood Veneer, Waterproof Plywood, High-Density Foam & Easy-Clean Leatherette",
      highlights: [
        "Tall wooden slat divider screens creating cozy seating corners across the hall",
        "Deep black cushioned sofa booths made with strong foam and easy-clean leatherette",
        "Heavy weighted table bases with scratch-resistant wooden tops that do not wobble",
        "Matching welcome desk at the entrance and hidden waiter cutlery storage units",
      ],
      image: PAIRS.restaurantFineDine.after,
      imageAlt:
        "Finished dining restaurant with tall wooden slat screens, black cushioned booths, and wooden tables",
    },
  ];

  return { SERVICES, PROJECTS };
})();
