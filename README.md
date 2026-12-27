# Dr. A. P. Sharma — College Principal Professional Portfolio

A multi-page, responsive institutional leadership website created using standalone **HTML5**, **CSS3**, and **Vanilla JavaScript** for demonstration purposes.

- **Demo Profile:** Dr. A. P. Sharma, Principal & Professor of Engineering
- **Demo Institution:** Horizon Institute of Technology, Pune
- **Technology Stack:** Pure HTML5, CSS3, Vanilla JavaScript (zero frameworks or build tools)
- **Footer Credit:** [Designed by Incubation Center, DYPCOEI](https://dypcoeiincubationcentre.com/it)

> **Note:** All profile details, institutional metrics, announcements, addresses, emails, phone numbers, and map pins in this project are fictional demonstration data.

## Folder Structure

```text
principal-portfolio/
│
├── index.html              # Home — hero, welcome message, statistics, highlights, announcements, quote
├── about.html              # About — biography, qualifications, animated career timeline, philosophy
├── vision.html             # Vision & Mission — vision/mission spread, commitments, 2026–2030 roadmap
├── achievements.html       # Achievements — summary banner, filterable awards, milestone timeline
├── initiatives.html        # Initiatives — tabbed programmes, digital pedagogy, campus mosaic
├── contact.html            # Contact — office details, validated inquiry form, demo map, FAQs
│
├── css/
│   └── style.css           # Shared design system, layout tokens, responsive rules
│
├── js/
│   └── script.js           # Sticky header, mobile menu, counters, reveal, filters, tabs, form validation
│
├── images/                 # Optimized progressive JPEG photography (every file < 500 KB)
│   ├── principal-profile.jpg
│   ├── principal-portrait-close.jpg
│   ├── campus.jpg
│   ├── campus-walkway.jpg
│   ├── library.jpg
│   ├── auditorium.jpg
│   ├── research-lab.jpg
│   ├── innovation-hub.jpg
│   ├── boardroom.jpg
│   ├── keynote-hall.jpg
│   └── convocation.jpg
│
└── README.md
```

## Key Features

- **Institutional Visual Identity:** Deep navy (`#0B1F3A`), warm ivory (`#FAF9F6`), pure white (`#FFFFFF`), and antique brass gold (`#B89342`), paired with *Cormorant Garamond* serif headings and *Inter* body typography.
- **Sticky Navigation & Mobile Drawer:** Consistent header across all six pages with an inline SVG institutional crest, active page highlighting, accessible mobile menu drawer, and smooth page transitions.
- **Interactive Modules (Vanilla JS):**
  - Animated statistics counters (`IntersectionObserver`, tabular numerals)
  - Scroll reveal animations honoring `prefers-reduced-motion`
  - Scroll-linked vertical career timeline progress bar (`about.html`)
  - Category filtering for awards & recognitions (`achievements.html`)
  - Tabbed showcase for flagship initiatives (`initiatives.html`)
  - Real-time & submit front-end validation with character counter and confirmation state (`contact.html`)
  - Smooth FAQ accordion (`contact.html`)
  - Floating **Back to Top** button on every page
- **Responsive Design:** Adapts cleanly across desktop, laptop, tablet, and mobile viewports.

## Viewing Locally

Open `index.html` directly in any modern browser, or serve the folder over HTTP:

```bash
cd principal-portfolio
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
