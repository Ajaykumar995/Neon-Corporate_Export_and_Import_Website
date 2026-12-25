# NEON — Global Export, Import, Procurement & Logistics

A responsive, enterprise-grade corporate homepage for **NEON**, an international export, import, strategic procurement, and multimodal logistics company. Built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

---

## Visual Identity & Design System

- **Primary Brand**: Deep Forest Green (`#073D2E`), Corporate Green (`#0C6B4F`)
- **Warm Accent**: Premium Orange (`#F28C28`), Burnt Orange (`#D96B16`)
- **Surfaces**: Crisp White (`#FFFFFF`), Warm Cream (`#FFF7ED`), Light Background (`#F5F7F5`)
- **Typography**: `Plus Jakarta Sans` (display headings) and `Inter` (body copy)

---

## All 17 Implemented Homepage Sections

1. **Corporate Header & Navigation** — Sticky header with scroll progress bar, `IntersectionObserver` active-section tracking, smooth scrolling, mobile drawer (`Escape` key supported), and *Get a Quote* CTA.
2. **Global Trade Hero Section** — Warm orange/cream and deep forest green hero featuring Export/Import/Multimodal highlights, parallax maritime backdrop, and the interactive **Quick Trade Desk** (*Sea Freight*, *Air Freight*, *Land Transport*, trade scope toggle, Origin, Destination, Corporate Email, and pre-fill).
3. **Our Comprehensive Services** — Six B2B offerings: *Sea Freight*, *Air Freight*, *Land Transportation*, *Warehouse & Distribution*, *Customs Clearance*, and *Global Trade & Procurement*.
4. **Explore Our Global Product Portfolio** — Interactive six-vertical category selector (*Agricultural Products*, *Industrial Machinery*, *Textiles & Garments*, *Electronics & Electrical Products*, *Raw Materials*, *Consumer Goods*) with a live specification panel and quote pre-fill action.
5. **Procurement Solutions** — Four-step horizontal sourcing and vendor-qualification workflow.
6. **Why Choose Our Procurement Network?** — Split editorial layout with intermodal terminal photography and four procurement advantage blocks.
7. **Documentation & Compliance** — Two-column corporate document registry ledger (`CI / PL`, `B/L / AWB`, `COO`, `LC / TT`, `INS`, `PHY / COA`).
8. **Customs & Trade Compliance** — Deep forest-green governance band paired with an interactive **Incoterms® 2020 Reference Matrix** (`EXW`, `FOB`, `CIF`, `DAP`, `DDP`).
9. **Quality Assurance** — Four-stage cargo inspection gate timeline (*Pre-Production*, *In-Process*, *Pre-Shipment*, *Container Loading*) with inspection imagery.
10. **End-to-End Logistics Supply Chain Operations** — Five-stage horizontal supply-chain flow from *Origin Factory* to *Final Delivery*.
11. **How NEON Global Trade Works** — Sticky engagement overview with numbered four-step commercial workflow.
12. **Warehousing & Distribution** — Bonded storage, cross-docking, value-added fulfillment, and batch traceability paired with warehouse photography.
13. **Global Buyers & Suppliers** — Interactive regional corridor switcher (*Asia-Pacific*, *Europe & UK*, *Middle East & Africa*, *Americas*) with an architectural SVG trade network diagram.
14. **Why Businesses Choose NEON** — Clean 2×2 architectural differentiation matrix.
15. **Trusted by Businesses Worldwide** — Six primary B2B industrial and commercial sectors served.
16. **Global Business Enquiry & Call to Action** — Full client-side validated enquiry form with transport mode, trade scope, Incoterms® selection, and pre-fill integration from the Hero Quick Trade Desk and Product Portfolio.
17. **Corporate Footer & Back-to-Top** — Multi-column corporate footer and accessible scroll-to-top button.

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── images/
│       ├── hero-cargo.jpg
│       ├── intermodal-hub.jpg
│       ├── quality-inspection.jpg
│       └── warehouse-distribution.jpg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── data/
    │   └── tradeData.js
    └── components/
        ├── Navbar.jsx
        ├── HeroSection.jsx
        ├── SectionHeader.jsx
        ├── ServicesAndPortfolio.jsx
        ├── ProcurementSections.jsx
        ├── ComplianceAndQuality.jsx
        ├── OperationsAndWarehousing.jsx
        ├── NetworkAndTrust.jsx
        └── EnquiryAndFooter.jsx
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

> **Note on Enquiry Forms (Frontend-Only Scope):** Both the Hero *Quick Trade Desk* and the full *Global Business Enquiry* form perform client-side validation and generate a structured local confirmation summary (`REF: NEON-...`) in the browser. No backend API or email server is connected in this frontend-only build.
