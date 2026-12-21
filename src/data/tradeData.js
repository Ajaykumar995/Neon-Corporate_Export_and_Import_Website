export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'network', label: 'Global Network' },
  { id: 'contact', label: 'Contact' },
];

export const TRANSPORT_MODES = [
  {
    id: 'sea',
    label: 'Sea Freight',
    shortDesc: 'FCL & LCL Ocean Cargo',
    detail: 'Full Container Load (FCL), Less-than-Container Load (LCL), and breakbulk maritime routing across major deepwater ports.',
    leadTime: 'Port-to-Port & Door-to-Door',
  },
  {
    id: 'air',
    label: 'Air Freight',
    shortDesc: 'Priority & Consolidated Air',
    detail: 'Time-critical air cargo consolidation, charter coordination, and airport-to-airport customs release for high-value shipments.',
    leadTime: 'Express & Standard Air',
  },
  {
    id: 'land',
    label: 'Land Transport',
    shortDesc: 'Cross-Border Road & Rail',
    detail: 'Dedicated FTL, LTL, and intermodal drayage connecting manufacturing zones, bonded inland depots, and maritime terminals.',
    leadTime: 'Regional & Cross-Border',
  },
];

// Section 3: Our Comprehensive Services
export const SERVICES_DATA = [
  {
    id: 'export-management',
    tag: 'Outbound Trade',
    title: 'International Export Operations',
    description:
      'End-to-end export execution from factory-floor readiness to overseas port delivery, structured around agreed Incoterms and buyer specifications.',
    capabilities: ['Export Licensing & Permits', 'Container Stuffing & Sealing', 'Letter of Credit Coordination'],
  },
  {
    id: 'import-sourcing',
    tag: 'Inbound Trade',
    title: 'Structured Import & Clearance',
    description:
      'Seamless inbound cargo management with pre-arrival tariff classification, duty optimization, and coordinated last-mile delivery to your facility.',
    capabilities: ['Pre-Arrival Filing', 'Bonded Transit Handling', 'Port-to-Plant Drayage'],
  },
  {
    id: 'global-procurement',
    tag: 'Strategic Sourcing',
    title: 'Global Procurement & Vendor Management',
    description:
      'Direct manufacturer identification, commercial negotiation, and multi-supplier consolidation tailored to enterprise bill-of-materials requirements.',
    capabilities: ['Supplier Due Diligence', 'Contract & Price Benchmarking', 'Consolidated Order Dispatch'],
  },
  {
    id: 'multimodal-freight',
    tag: 'Freight Forwarding',
    title: 'Multimodal Freight & Routing',
    description:
      'Coordinated sea, air, and land freight solutions engineered to balance transit velocity, cargo integrity, and landed-cost predictability.',
    capabilities: ['Ocean FCL / LCL Routing', 'Priority Air Consolidation', 'Intermodal Rail & Road'],
  },
  {
    id: 'customs-brokerage',
    tag: 'Regulatory',
    title: 'Customs Brokerage & Trade Advisory',
    description:
      'Accurate HS code classification, rules-of-origin verification, and regulatory compliance to prevent border holds and demurrage exposure.',
    capabilities: ['HS Tariff Classification', 'Origin & FTA Documentation', 'Audit-Ready Recordkeeping'],
  },
  {
    id: 'warehousing-3pl',
    tag: 'Storage & Fulfillment',
    title: 'Bonded Warehousing & Distribution',
    description:
      'Strategic port-adjacent storage, cross-docking, inventory staging, and regional order distribution backed by real-time stock visibility.',
    capabilities: ['Cross-Docking & Deconsolidation', 'Palletization & Labeling', 'Regional Dispatch Control'],
  },
];

// Section 4: Explore Our Global Product Portfolio
export const PRODUCT_PORTFOLIO = [
  {
    category: 'Industrial & Engineering Goods',
    code: 'CAT-01',
    summary: 'Precision machinery components, valves, fasteners, electrical enclosures, and industrial hardware for manufacturing lines.',
    items: ['CNC & Machined Components', 'Industrial Pumps & Valves', 'Power Transmission Hardware'],
  },
  {
    category: 'Raw Materials & Metals',
    code: 'CAT-02',
    summary: 'Mill-certified ferrous and non-ferrous alloys, rolled coils, extrusions, and industrial polymers for downstream processing.',
    items: ['Stainless & Carbon Steel Products', 'Aluminum Extrusions & Sheets', 'Engineering Polymers & Resins'],
  },
  {
    category: 'Agricultural & Food Commodities',
    code: 'CAT-03',
    summary: 'Traceable bulk grains, oilseeds, pulses, and processed food ingredients handled under strict phytosanitary controls.',
    items: ['Grains, Pulses & Oilseeds', 'Refined & Crude Edible Oils', 'Spices & Food-Grade Ingredients'],
  },
  {
    category: 'Chemicals & Specialty Inputs',
    code: 'CAT-04',
    summary: 'Industrial-grade reagents, coatings, adhesives, and water-treatment chemicals transported with full SDS compliance.',
    items: ['Industrial Solvents & Acids', 'Coating & Polymer Additives', 'Water Treatment Compounds'],
  },
  {
    category: 'Packaging & Paper Products',
    code: 'CAT-05',
    summary: 'Export-grade corrugated solutions, kraft paper rolls, flexible barrier films, and palletization consumables.',
    items: ['Kraft Liner & Corrugated Board', 'Stretch & Barrier Films', 'FIBC Bulk Bags & Drums'],
  },
  {
    category: 'Consumer & Commercial Goods',
    code: 'CAT-06',
    summary: 'High-volume commercial textiles, hospitality supplies, lighting fixtures, and retail-ready packaged merchandise.',
    items: ['Commercial Textiles & Fabrics', 'LED & Architectural Lighting', 'Packaged FMCG Supplies'],
  },
];

// Section 5: Procurement Solutions
export const PROCUREMENT_STEPS = [
  {
    step: '01',
    title: 'Specification & Technical Alignment',
    description:
      'We translate your technical drawings, material grades, packaging standards, and target landed-cost parameters into structured RFQs.',
  },
  {
    step: '02',
    title: 'Vetted Supplier Qualification',
    description:
      'Shortlisting manufacturers based on production capacity, export track record, financial stability, and facility audit readiness.',
  },
  {
    step: '03',
    title: 'Commercial Negotiation & Contracting',
    description:
      'Securing transparent unit pricing, Incoterms accountability, payment milestones, and enforceable delivery schedules.',
  },
  {
    step: '04',
    title: 'Production Monitoring & Consolidation',
    description:
      'Tracking manufacturing milestones, coordinating pre-shipment inspection, and consolidating multi-vendor orders into unified dispatches.',
  },
];

// Section 6: Why Choose Our Procurement Network?
export const PROCUREMENT_ADVANTAGES = [
  {
    title: 'Direct Manufacturer Access',
    description: 'Eliminate unnecessary intermediary markups by sourcing directly from audited primary producers and OEM factories.',
  },
  {
    title: 'Multi-Region Redundancy',
    description: 'Mitigate single-country supply disruptions with qualified backup suppliers across Asia, Europe, and the Middle East.',
  },
  {
    title: 'Transparent Landed Costing',
    description: 'Clear breakdown of ex-works price, inland haulage, freight, insurance, and duties before purchase orders are finalized.',
  },
  {
    title: 'Consolidated Multi-SKU Shipping',
    description: 'Combine orders from multiple regional factories into single FCL containers to optimize freight utilization.',
  },
];

// Section 7: Documentation & Compliance
export const DOCUMENTATION_ITEMS = [
  {
    docCode: 'CI / PL',
    title: 'Commercial Invoice & Packing List',
    description: 'Itemized valuation, HS codes, net/gross weights, and carton dimensions synchronized with buyer and customs formats.',
  },
  {
    docCode: 'B/L / AWB',
    title: 'Bill of Lading & Air Waybill',
    description: 'Accurate carrier title and transport contracts issued promptly for ocean, air, and multimodal consignments.',
  },
  {
    docCode: 'COO',
    title: 'Certificate of Origin',
    description: 'Chamber-attested non-preferential and preferential origin certificates supporting duty reduction under trade agreements.',
  },
  {
    docCode: 'LC / TT',
    title: 'Trade Finance & Bank Documents',
    description: 'Discrepancy-free document presentation aligned with Documentary Credits (UCP 600) and international banking standards.',
  },
  {
    docCode: 'INS',
    title: 'Marine & Cargo Insurance',
    description: 'All-risk Institute Cargo Clauses coverage certificates protecting cargo value from origin warehouse to final destination.',
  },
  {
    docCode: 'PHY / COA',
    title: 'Inspection, Phytosanitary & COA',
    description: 'Certificates of Analysis, fumigation records, and third-party pre-shipment inspection reports required at destination ports.',
  },
];

// Section 8: Customs & Trade Compliance
export const CUSTOMS_PILLARS = [
  {
    title: 'Harmonized System (HS) Classification',
    description:
      'Rigorous product classification at 6-to-10-digit tariff levels to ensure accurate duty assessment and avoid post-clearance penalties.',
  },
  {
    title: 'Incoterms 2020 Governance',
    description:
      'Clear allocation of risk, freight cost, insurance, and customs responsibility across EXW, FOB, CIF, DAP, and DDP terms.',
  },
  {
    title: 'Sanctions & Restricted Party Screening',
    description:
      'Mandatory screening of counterparties, vessels, and end-use declarations against international trade compliance frameworks.',
  },
  {
    title: 'Duty & Bonded Regime Advisory',
    description:
      'Structured use of bonded warehousing, temporary import regimes, and free-trade zone mechanisms to optimize working capital.',
  },
];

export const INCOTERMS_MATRIX = [
  {
    code: 'EXW',
    name: 'Ex Works',
    exportClearance: 'Buyer',
    mainFreight: 'Buyer',
    insurance: 'Buyer',
    importClearance: 'Buyer',
    summary: 'Seller makes goods available at factory premises; buyer assumes full export, transit, and import responsibility.',
  },
  {
    code: 'FOB',
    name: 'Free On Board',
    exportClearance: 'Seller',
    mainFreight: 'Buyer',
    insurance: 'Buyer',
    importClearance: 'Buyer',
    summary: 'Seller completes export clearance and loads cargo onto the nominated vessel at the port of shipment.',
  },
  {
    code: 'CIF',
    name: 'Cost, Insurance & Freight',
    exportClearance: 'Seller',
    mainFreight: 'Seller',
    insurance: 'Seller',
    importClearance: 'Buyer',
    summary: 'Seller covers ocean freight and minimum marine insurance to the destination port; risk transfers on vessel loading.',
  },
  {
    code: 'DAP',
    name: 'Delivered at Place',
    exportClearance: 'Seller',
    mainFreight: 'Seller',
    insurance: 'Seller (Risk)',
    importClearance: 'Buyer',
    summary: 'Seller delivers goods ready for unloading at the named destination terminal or facility prior to import duty settlement.',
  },
  {
    code: 'DDP',
    name: 'Delivered Duty Paid',
    exportClearance: 'Seller',
    mainFreight: 'Seller',
    insurance: 'Seller (Risk)',
    importClearance: 'Seller',
    summary: 'Maximum seller obligation: NEON coordinates export, main carriage, import customs clearance, and duty-paid delivery.',
  },
];

// Section 9: Quality Assurance
export const QUALITY_GATES = [
  {
    phase: 'Pre-Production',
    title: 'Raw Material & Sample Verification',
    description: 'Approval of golden samples, material test certificates, and packaging specifications prior to mass production.',
  },
  {
    phase: 'In-Process',
    title: 'Factory Production Monitoring',
    description: 'Scheduled mid-production checks verifying dimensional tolerances, labeling accuracy, and batch consistency.',
  },
  {
    phase: 'Pre-Shipment',
    title: 'Final Random Inspection (FRI)',
    description: 'AQL-based visual, functional, and quantity verification alongside drop-testing and moisture checks before dispatch.',
  },
  {
    phase: 'Container Loading',
    title: 'Stuffing Supervision & Seal Control',
    description: 'On-site supervision of container cleanliness, load distribution, lashing, and high-security bolt seal recording.',
  },
];

// Section 10: End-to-End Logistics Supply Chain Operations
export const SUPPLY_CHAIN_STAGES = [
  {
    stage: 'Origin Factory',
    sublabel: 'Pickup & Export Packing',
    detail: 'Scheduled collection, palletization, and barcode verification at supplier premises.',
  },
  {
    stage: 'Export Customs',
    sublabel: 'Clearance & Gate-In',
    detail: 'Electronic customs filing, security screening, and port/airport terminal gate-in.',
  },
  {
    stage: 'Main Carriage',
    sublabel: 'Sea / Air / Land Transit',
    detail: 'Allocated vessel space, priority airlift, or cross-border corridor transit with milestone tracking.',
  },
  {
    stage: 'Import Clearance',
    sublabel: 'Duty & Regulatory Release',
    detail: 'Pre-arrival customs assessment, duty settlement, and regulatory inspection coordination.',
  },
  {
    stage: 'Final Delivery',
    sublabel: 'Warehousing & Last Mile',
    detail: 'Deconsolidation, bonded storage, or direct scheduled delivery to your receiving dock.',
  },
];

// Section 11: How NEON Global Trade Works
export const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Submit Trade or Freight Brief',
    description: 'Share your product specifications, origin/destination corridors, volume, and target delivery window.',
  },
  {
    number: '02',
    title: 'Commercial & Routing Proposal',
    description: 'Receive a structured quotation detailing sourcing options, freight routing, Incoterms, and documentation scope.',
  },
  {
    number: '03',
    title: 'Execution, QA & Compliance',
    description: 'NEON coordinates procurement, factory inspection, export documentation, and carrier booking under one point of contact.',
  },
  {
    number: '04',
    title: 'Customs Release & Final Delivery',
    description: 'Track cargo milestones through destination customs clearance and confirmed receipt at your designated facility.',
  },
];

// Section 12: Warehousing & Distribution
export const WAREHOUSE_CAPABILITIES = [
  {
    title: 'Port-Adjacent & Bonded Facilities',
    description: 'Strategic staging near major maritime gateways to defer duty payment until goods enter domestic circulation.',
  },
  {
    title: 'Cross-Docking & Consolidation',
    description: 'Rapid transfer from inbound trucks to outbound containers, minimizing storage dwell time and handling costs.',
  },
  {
    title: 'Value-Added Fulfillment',
    description: 'Export crating, shrink-wrapping, multilingual compliance labeling, kitting, and pallet reconfiguration.',
  },
  {
    title: 'Inventory & Batch Traceability',
    description: 'Structured SKU, lot, and serial tracking supporting FIFO/FEFO dispatch rules for industrial and commercial stock.',
  },
];

// Section 13: Global Buyers & Suppliers
export const NETWORK_REGIONS = [
  {
    region: 'Asia-Pacific',
    corridors: 'Shanghai • Ningbo • Shenzhen • Singapore • Nhava Sheva • Busan',
    role: 'Primary manufacturing, industrial sourcing, electronics, textiles, and consolidated export hubs.',
  },
  {
    region: 'Europe & UK',
    corridors: 'Rotterdam • Hamburg • Antwerp • Felixstowe • Milan',
    role: 'Precision engineering imports, regulatory-compliant distribution, and high-value industrial trade.',
  },
  {
    region: 'Middle East & Africa',
    corridors: 'Jebel Ali • Dammam • Sohar • Mombasa • Durban',
    role: 'Transshipment gateways, project cargo, construction materials, and commodity distribution.',
  },
  {
    region: 'Americas',
    corridors: 'Los Angeles • Savannah • Houston • Santos • Manzanillo',
    role: 'Consumer and industrial import corridors, agricultural exports, and intermodal inland distribution.',
  },
];

// Section 14: Why Businesses Choose NEON
export const WHY_NEON_PILLARS = [
  {
    title: 'Single-Point Accountability',
    description:
      'Instead of fragmenting procurement, inspection, customs, and freight across disconnected brokers, NEON unifies execution under one dedicated desk.',
  },
  {
    title: 'Compliance-First Discipline',
    description:
      'Every shipment is governed by verified documentation, accurate HS classification, and strict adherence to international trade regulations.',
  },
  {
    title: 'Transparent Commercial Terms',
    description:
      'Itemized quotations with clear Incoterms boundaries eliminate hidden port surcharges, unexpected detention, and ambiguous liability.',
  },
  {
    title: 'Adaptable Multimodal Capacity',
    description:
      'Seamless switching between ocean FCL/LCL, air freight, and overland corridors when market demand or port congestion shifts.',
  },
];

// Section 15: Trusted by Businesses Worldwide
export const ENTERPRISE_SECTORS = [
  {
    sector: 'Industrial Manufacturing',
    detail: 'Recurring raw material, component, and capital equipment supply chains operating on tight production schedules.',
  },
  {
    sector: 'Wholesale & Distribution',
    detail: 'High-volume import consolidation and regional warehousing for national and multi-market commercial distributors.',
  },
  {
    sector: 'Infrastructure & Energy',
    detail: 'Out-of-gauge project cargo, structural steel, piping, and electrical equipment delivered to site timelines.',
  },
  {
    sector: 'Agribusiness & Food Processing',
    detail: 'Temperature-aware and phytosanitary-compliant movement of bulk commodities and food-grade inputs.',
  },
  {
    sector: 'Retail & Consumer Brands',
    detail: 'Factory-direct sourcing, pre-shipment quality audits, and seasonal inventory replenishment across continents.',
  },
  {
    sector: 'Chemical & Packaging',
    detail: 'Compliant transport of regulated industrial inputs, specialty resins, and high-volume packaging substrates.',
  },
];
