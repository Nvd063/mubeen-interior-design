/**
 * MUBEEN ABID — ARCHITECTURE & INTERIOR DESIGN PORTFOLIO CORE
 * Grouped Client Project Showcase & Dynamic Modal Viewer
 */

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNavbar();
  initMobileMenu();
  initGroupedProjects();
  initArchive();
  initScrollReveal();
});

/* ==========================================================================
   01: Comprehensive Projects Data (Grouped by Client / Company)
   ========================================================================== */
const clientGroups = [
  {
    companyId: 'zara-shahjahan',
    companyName: 'Zara Shahjahan',
    contractType: 'Contract Based | 07/2026 – Present',
    coreServices: 'Retail Outlet Planning, Layout Planning, Interior Designing, 3D Modeling, Drafting',
    projects: [
      {
        id: 'zs-dolmen',
        title: 'Retail Outlet — Dolmen Mall Karachi',
        category: 'Retail & Interior Design',
        scope: 'Layout Planning, Customer Flow & Interior Design',
        desc: 'Complete layout planning and high-end retail interior design for the flagship Dolmen Mall outlet, incorporating customer circulation zones, luxury display joinery, and photorealistic 3D visualization.',
        services: ['Retail Layout Planning', 'Interior Designing', '3D Modeling', 'Drafting'],
        specs: { scale: 'Flagship Mall Unit', software: 'AutoCAD, SketchUp, Lumion' },
        image: 'assets/projects/zara-dolmen-01.webp'
      },
      {
        id: 'zs-giga',
        title: 'Retail Outlet — Giga Mall Islamabad',
        category: 'Retail & Commercial Design',
        scope: 'Outlet Planning & Interior Layout',
        desc: 'Comprehensive space planning and technical interior execution drawings for Giga Mall retail presence, balancing display density with open transit space.',
        services: ['Retail Outlet Planning', 'Interior Designing', '3D Modeling', 'Drafting'],
        specs: { scale: 'Mall Retail Space', software: 'AutoCAD, SketchUp, D5 Render' },
        image: 'assets/projects/giga-mall-01.webp'
      },
      {
        id: 'zs-cafeteria',
        title: 'Cafeteria Layout Planning & Execution',
        category: 'Commercial Facility',
        scope: 'Functional Space Planning & Site Execution',
        desc: 'Ergonomic seating layout planning, food service circulation paths, and physical execution supervision for staff and guest dining facilities.',
        services: ['Space Planning', 'Layout Execution', 'Drafting'],
        specs: { scale: 'Dining Facility', software: 'AutoCAD, SketchUp' },
        image: 'assets/projects/cafeteria-layout.webp'
      },
      {
        id: 'zs-classroom',
        title: 'Class-Room Layout Planning',
        category: 'Educational & Training',
        scope: 'Training Facility Layout Planning',
        desc: 'Optimized acoustic and sight-line seating configuration, instructional technology integration, and space planning for corporate training.',
        services: ['Classroom Space Planning', '2D Layouts', 'Drafting'],
        specs: { scale: 'Training Hall', software: 'AutoCAD' },
        image: 'assets/projects/classroom-layout.webp'
      }
    ]
  },
  {
    companyId: 'dua-construction',
    companyName: 'Dua Construction Services',
    contractType: 'Contract Based / Lead Site Supervision',
    coreServices: 'Commercial Planning, Pre-Fab Structures, Industrial Layouts, As-Built Surveys, Site Supervision',
    projects: [
      {
        id: 'dua-elan-47k',
        title: 'ELAN Brand 47,000 Sq.Ft Commercial Office Building',
        category: 'Major Commercial Planning',
        scope: 'Full 47,000 Sq.Ft Building Layout Plan',
        desc: 'Major case study involving the zoning, interior distribution, circulation vectors, and functional layout planning of a 47,000 sq.ft corporate commercial headquarters.',
        services: ['47,000 Sq.Ft Layout Plan', 'Interior Design', '3D Modeling', 'Drafting'],
        specs: { scale: '47,000 Sq.Ft', software: 'AutoCAD, SketchUp' },
        image: 'assets/projects/elan-office-01.webp'
      },
      {
        id: 'dua-elan-survey',
        title: 'ELAN Office Building Existing Condition Survey & Drawing',
        category: 'Architectural Survey & As-Built',
        scope: 'Condition Survey & Detailed Working Drawings',
        desc: 'On-site technical structural measurement, condition auditing, and drafting of accurate as-built architectural drawings for existing structural renovations.',
        services: ['Condition Survey', 'Structural As-Built Drafting', 'Site Inspection'],
        specs: { scale: 'Full Facility Survey', software: 'AutoCAD' },
        image: 'assets/projects/elan-survey-01.webp'
      },
      {
        id: 'dua-mariab-mills-steel',
        title: 'Maria.B Mills 15,000 Sq.Ft Pre-Fab Steel Structure',
        category: 'Industrial Pre-Engineered Structure',
        scope: 'Space Layout Planning for Steel Building',
        desc: 'Industrial spatial optimization, machinery routing, and equipment zoning within a 15,000 sq.ft pre-fabricated steel structure.',
        services: ['Pre-Fab Layout Planning', 'Equipment Circulation', '2D Drafting'],
        specs: { scale: '15,000 Sq.Ft', software: 'AutoCAD' },
        image: 'assets/projects/industrial-steel-01.webp'
      },
      {
        id: 'dua-mariab-1058-commercial',
        title: 'Maria.B 1058 Commercial Office Building (1 Kanal)',
        category: 'Commercial Architecture',
        scope: '1 Kanal Office Building Layout & Space Allocation',
        desc: 'Comprehensive architectural planning for a 1 Kanal commercial facility, detailing floor plates, core circulation, and structural zoning.',
        services: ['1 Kanal Planning', 'Architectural Drafting', 'Space Planning'],
        specs: { scale: '1 Kanal Commercial', software: 'AutoCAD, SketchUp' },
        image: 'assets/projects/1058-commercial.webp'
      },
      {
        id: 'dua-mariab-ho-conf',
        title: 'Maria.B Head-Office Conference Room Planning',
        category: 'Executive Corporate Interior',
        scope: 'Executive Conference Room Layout & Acoustic Planning',
        desc: 'Boardroom spatial layout, audio-visual sight-line design, executive seating coordination, and interior architectural detailing.',
        services: ['Conference Room Planning', 'Interior Detailing', 'Drafting'],
        specs: { scale: 'Executive Boardroom', software: 'AutoCAD, SketchUp' },
        image: 'assets/projects/ho-conference.webp'
      },
      {
        id: 'dua-mariab-extensions',
        title: 'Maria.B Head-Office Extensions Planning',
        category: 'Corporate Facility Expansion',
        scope: 'Architectural Extension & Wing Integration',
        desc: 'Technical space planning and structural tie-in drafting for corporate head-office functional wing additions.',
        services: ['Extension Planning', 'Architectural Integration', '2D Layouts'],
        specs: { scale: 'Corporate Extension', software: 'AutoCAD' },
        image: 'assets/projects/ho-extensions.webp'
      },
      {
        id: 'dua-mariab-parking',
        title: 'Maria.B Head-Office Parking Planning',
        category: 'Traffic & Infrastructure',
        scope: 'Site Parking Layout & Circulation Flow',
        desc: 'Zoned vehicle parking layout, ingress/egress transit routing, and access optimization for corporate staff and visitors.',
        services: ['Parking Layout Planning', 'Site Circulation', 'CAD Drafting'],
        specs: { scale: 'Corporate Parking Lot', software: 'AutoCAD' },
        image: 'assets/projects/ho-parking.webp'
      },
      {
        id: 'dua-mariab-audit',
        title: 'Maria.B Head-Office Audit Office Layout Planning',
        category: 'Corporate Workspaces',
        scope: 'Secure Audit Wing Space Planning',
        desc: 'Workstation distribution, documentation archive zoning, and functional layout for internal financial and operational audit personnel.',
        services: ['Office Layout Planning', 'Space Planning', 'Drafting'],
        specs: { scale: 'Audit Department', software: 'AutoCAD' },
        image: 'assets/projects/ho-audit.webp'
      },
      {
        id: 'dua-fatima-parking',
        title: 'Fatima Embroidery Mills Parking Area Planning',
        category: 'Industrial Infrastructure',
        scope: 'Industrial Fleet & Employee Parking Layout',
        desc: 'Technical site plan drafting for industrial transport staging, heavy vehicle maneuvering, and organized employee parking lots.',
        services: ['Industrial Parking Planning', 'Site Drafting', 'Layout Planning'],
        specs: { scale: 'Industrial Facility Site', software: 'AutoCAD' },
        image: 'assets/projects/fatima-parking.webp'
      },
      {
        id: 'dua-lda-hostel',
        title: '1123 LDA Avenue 1 Hostel Front Elevation Design',
        category: 'Institutional Facade Design',
        scope: 'Front Elevation Architecture & 3D Visualization',
        desc: 'Modern facade treatment, material palette coordination, vertical articulation, and photorealistic elevation rendering.',
        services: ['Front Elevation Design', '3D Modeling', 'Drafting'],
        specs: { scale: 'Multi-Storey Hostel', software: 'SketchUp, D5 Render' },
        image: 'assets/projects/lda-hostel.webp'
      },
      {
        id: 'dua-zs-office',
        title: 'Zara Shahjahan Office Planning',
        category: 'Corporate Office Planning',
        scope: 'Central Administration Layout Planning',
        desc: 'Space planning for corporate management floors, organizing departmental groupings and open communication paths.',
        services: ['Office Layout Planning', 'Space Planning', 'Drafting'],
        specs: { scale: 'Corporate Office Floor', software: 'AutoCAD' },
        image: 'assets/projects/zs-office.webp'
      },
      {
        id: 'dua-zs-accounts',
        title: 'Zara Shahjahan Accounts Office Planning',
        category: 'Corporate Workspace',
        scope: 'Departmental Space Planning & Desk Layout',
        desc: 'Ergonomic desk placement, storage integration, and data line coordination for financial department operations.',
        services: ['Departmental Layout Planning', 'Space Planning', 'Drafting'],
        specs: { scale: 'Accounts Wing', software: 'AutoCAD' },
        image: 'assets/projects/zs-accounts.webp'
      },
      {
        id: 'dua-zs-conf',
        title: 'Zara Shahjahan Conference Room Planning & Interior',
        category: 'Corporate Interior Design',
        scope: 'Conference Room Planning, Interior Design & 3D Viz',
        desc: 'Turnkey interior design and technical planning for high-profile executive conference and design review chambers.',
        services: ['Interior Design', '3D Modeling', 'Space Planning', 'Drafting'],
        specs: { scale: 'Conference Chamber', software: 'AutoCAD, SketchUp, Lumion' },
        image: 'assets/projects/zs-conf.webp'
      }
    ]
  },
  {
    companyId: 'maria-b',
    companyName: 'Maria.B',
    contractType: 'Contract Based | 07/2026 – Present',
    coreServices: 'Space Planning, Interior Designing, 2D Layout Planning, 3D Modelling & Visualization, Interior Layout & Design Development',
    projects: [
      {
        id: 'mb-classroom',
        title: 'Maria.B Head-Office Classroom Layout & Interior Design',
        category: 'Corporate Training Facility',
        scope: 'Classroom Space Planning & Interior Design',
        desc: 'Complete interior design and modular layout planning for executive workshops and skill-enhancement instructional suites.',
        services: ['Classroom Planning', 'Interior Designing', '3D Modeling', 'Drafting'],
        specs: { scale: 'Training Facility', software: 'AutoCAD, SketchUp, Enscape' },
        image: 'assets/projects/maria-classroom.webp'
      },
      {
        id: 'mb-discussion',
        title: 'Maria.B Office Discussion Area Layout & Interior Design',
        category: 'Collaborative Workspaces',
        scope: 'Informal Discussion Zone Interior & Space Planning',
        desc: 'Acoustic-treated open lounge and huddle space planning designed for rapid team alignment and material reviews.',
        services: ['Space Planning', 'Interior Designing', '3D Modeling', 'Drafting'],
        specs: { scale: 'Discussion Lounge', software: 'AutoCAD, SketchUp, Lumion' },
        image: 'assets/projects/maria-discussion.webp'
      },
      {
        id: 'mb-conference-design',
        title: 'Maria.B Head-Office Conference Room Planning & Design',
        category: 'Boardroom Interior',
        scope: 'Executive Conference Room Architecture & Finishes',
        desc: 'Premium material selections, lighting details, custom table geometry, and full 3D spatial visualization.',
        services: ['Conference Room Design', 'Space Planning', '3D Modeling & Viz'],
        specs: { scale: 'Executive Suite', software: 'AutoCAD, SketchUp, D5 Render' },
        image: 'assets/projects/maria-conference.webp'
      },
      {
        id: 'mb-vendor-meeting',
        title: 'Maria.B Head-Office Vendor Meeting Room Planning & Design',
        category: 'Commercial Meeting Space',
        scope: 'Vendor Reception & Meeting Room Design',
        desc: 'Professional vendor presentation spaces with optimized sample displays, meeting stations, and privacy zoning.',
        services: ['Meeting Room Planning', 'Interior Designing', 'Drafting'],
        specs: { scale: 'Commercial Meeting Room', software: 'AutoCAD, SketchUp' },
        image: 'assets/projects/maria-vendor.webp'
      },
      {
        id: 'mb-25a-elevation',
        title: '25-A House Front Elevation Design',
        category: 'Residential Architecture',
        scope: 'Architectural Facade Treatment & 3D Renderings',
        desc: 'Contemporary residential front elevation incorporating stone textures, cantilever accents, and architectural illumination.',
        services: ['Front Elevation Design', '3D Modeling', 'Photorealistic Rendering'],
        specs: { scale: 'Residential Facade', software: 'SketchUp, Lumion' },
        image: 'assets/projects/25a-elevation.webp'
      },
      {
        id: 'mb-1058-hall',
        title: '1058 Building Conference Hall Design',
        category: 'Commercial Gathering Space',
        scope: 'Auditorium & Conference Hall Interior Architecture',
        desc: 'Large capacity conference hall layout addressing seating tiers, circulation aisles, stage elevation, and presentation acoustics.',
        services: ['Conference Hall Design', '2D Layout Planning', '3D Modeling'],
        specs: { scale: 'Major Conference Hall', software: 'AutoCAD, SketchUp, Enscape' },
        image: 'assets/projects/1058-hall.webp'
      },
      {
        id: 'mb-punchers-tracers',
        title: 'Maria.B Head-Office Punchers & Tracers Layout Planning',
        category: 'Specialized Production Floor',
        scope: 'Technical Production Line Space Planning',
        desc: 'High-efficiency industrial workspace planning for fashion embroidery punchers and pattern tracers, prioritizing task illumination and ergonomic draft tables.',
        services: ['Specialized Space Planning', '2D Layout Planning', 'Drafting'],
        specs: { scale: 'Production Studio', software: 'AutoCAD' },
        image: 'assets/projects/maria-tracers.webp'
      },
      {
        id: 'mb-accounts-office',
        title: 'Maria.B Head-Office Accounts Office Layout Planning',
        category: 'Corporate Administration',
        scope: 'Departmental Space Planning & CAD Drafting',
        desc: 'Financial staff desk arrays, record filing optimization, and private managerial cabin partitions.',
        services: ['Accounts Office Layout', 'Space Planning', 'Drafting'],
        specs: { scale: 'Administrative Wing', software: 'AutoCAD' },
        image: 'assets/projects/maria-accounts.webp'
      }
    ]
  },
  {
    companyId: 'arcade-homes',
    companyName: 'Arcade Homes',
    contractType: 'Space Planning & Architecture Consultant | 01/2024 – 06/2026',
    coreServices: 'Town Planning, Architect Services, 2D Layout Plans, 3D Modelling',
    projects: [
      {
        id: 'ah-3marla',
        title: '3 Marla House Plannings',
        category: 'Compact Residential Planning',
        scope: 'Complete 2D Floor Plans, Elevations & 3D Spatial Models',
        desc: 'Compact residential space planning maximizing usable square footage, vertical volume, natural ventilation, and daylight on 3 Marla plots.',
        services: ['2D Floor Plans', 'Space Planning', '3D Modeling', 'Front Elevation'],
        specs: { scale: '3 Marla (Approx 675 Sq.Ft)', software: 'AutoCAD, SketchUp, Lumion' },
        image: 'assets/projects/arcade-3marla.webp'
      },
      {
        id: 'ah-4marla',
        title: '4 Marla House Plannings',
        category: 'Residential Architecture',
        scope: 'Floor Plans, Room Allocation & Facade Drafting',
        desc: 'Architectural layout planning for 4 Marla residences, balancing open-plan living/dining areas with functional private bedroom suites.',
        services: ['Architectural Layouts', '2D Plans', '3D Modeling'],
        specs: { scale: '4 Marla (Approx 900 Sq.Ft)', software: 'AutoCAD, SketchUp' },
        image: 'assets/projects/arcade-4marla.webp'
      },
      {
        id: 'ah-5marla',
        title: '5 Marla House Plannings',
        category: 'Residential Architecture & Town Planning',
        scope: 'Multi-Storey Residential Plans & Modern Elevation',
        desc: 'Modern 5 Marla residential layout series featuring double-height spaces, parking porches, structural column layouts, and photorealistic 3D elevations.',
        services: ['Town Planning Services', '2D Layout Plans', '3D Modeling & Visualization'],
        specs: { scale: '5 Marla (Approx 1125 Sq.Ft)', software: 'AutoCAD, SketchUp, Lumion' },
        image: 'assets/projects/arcade-5marla.webp'
      }
    ]
  },
  {
    companyId: 'innovative-biscuits',
    companyName: 'Innovative Biscuits Pvt. Ltd',
    contractType: 'Sub-Engineer | 08/2022 – 03/2024',
    coreServices: 'Industrial Planning, 2D Layouts, Drafting and Layout Planning',
    projects: [
      {
        id: 'ib-75acres',
        title: '75 Acres Industrial Master Planning',
        category: 'Large-Scale Industrial Master Plan',
        scope: '75 Acres Comprehensive Master Planning & 2D Layouts',
        desc: 'Extensive industrial site planning covering raw material storage sheds, manufacturing lines, logistics freight transit corridors, administrative wings, and infrastructure utility routing.',
        services: ['Industrial Master Planning', '2D Layout Drafting', 'Circulation Zoning', 'Drafting'],
        specs: { scale: '75 Acres Industrial Compound', software: 'AutoCAD' },
        image: 'assets/projects/innovative-75acres.webp'
      }
    ]
  },
  {
    companyId: 'structural-systems',
    companyName: 'Structural Systems',
    contractType: 'Sub-Engineer | 08/2021 – 08/2022',
    coreServices: 'Drafting, Architectural Plans, Space Planning, Structural Drafting & Planning',
    projects: [
      {
        id: 'ss-bahria-town',
        title: 'Bahria Town Residence Planning',
        category: 'Relational Residential Planning',
        scope: 'Architectural Working Drawings & Space Planning',
        desc: 'Engineering drafting of residential floor plans and structural coordination drawings adhering strictly to Bahria Town building bylaws.',
        services: ['Drafting', 'Architectural Plans', 'Space Planning'],
        specs: { scale: 'Bahria Town Plots', software: 'AutoCAD' },
        image: 'assets/projects/bahria-town.webp'
      },
      {
        id: 'ss-bahria-orchid',
        title: 'Bahria Orchid Residence Planning',
        category: 'Residential Architecture',
        scope: 'Complete Working Drawings & Space Planning',
        desc: 'Space distribution, room layout development, and 2D architectural CAD documentation for residential plots in Bahria Orchid.',
        services: ['Architectural Plans', 'Space Planning', 'CAD Drafting'],
        specs: { scale: 'Bahria Orchid Plots', software: 'AutoCAD' },
        image: 'assets/projects/bahria-orchid.webp'
      },
      {
        id: 'ss-bahria-nasheman',
        title: 'Bahria Nasheman Residence Planning',
        category: 'Residential Architecture',
        scope: 'Layout Planning & CAD Drafting',
        desc: 'Comprehensive architectural drawing sets including floor plans, section details, and room spatial optimization.',
        services: ['Space Planning', 'Drafting', 'Architectural Documentation'],
        specs: { scale: 'Bahria Nasheman Plots', software: 'AutoCAD' },
        image: 'assets/projects/bahria-nasheman.webp'
      }
    ]
  }
];

/* Helper to get flattened project list for direct modal querying */
function getFlatProjectById(id) {
  for (const group of clientGroups) {
    const found = group.projects.find(p => p.id === id);
    if (found) {
      return { ...found, companyName: group.companyName, contractType: group.contractType };
    }
  }
  return null;
}

/* ==========================================================================
   02: Render Projects Grouped by Company (Minimal Grid Blocks)
   ========================================================================== */
function initGroupedProjects() {
  const root = document.getElementById('companyProjectsRoot');
  if (!root) return;

  root.innerHTML = clientGroups.map((group, groupIdx) => `
    <div class="company-showcase-group reveal">
      <div class="company-header-block">
        <div class="company-title-meta">
          <span class="company-order">ORGANIZATION // 0${groupIdx + 1}</span>
          <h3 class="company-heading">${group.companyName}</h3>
          <span class="company-contract-badge">${group.contractType}</span>
        </div>
        <p class="company-service-scope">${group.coreServices}</p>
      </div>

      <!-- Minimal Grid Blocks for All Projects Under This Company -->
      <div class="company-projects-matrix">
        ${group.projects.map((proj, pIdx) => `
          <div class="project-mini-card" onclick="openProjectModal('${proj.id}')" data-cursor="EXPAND">
            <div class="card-top-line">
              <span class="mini-card-num">0${pIdx + 1}</span>
              <span class="mini-card-cat">${proj.category}</span>
            </div>
            
            <h4 class="mini-card-title">${proj.title}</h4>
            <p class="mini-card-scope">${proj.scope}</p>
            
            <div class="mini-card-footer">
              <span class="mini-card-tool">${proj.specs.software.split(',')[0]}</span>
              <span class="mini-card-action">Details ↗</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Modal event wiring
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const backdrop = document.getElementById('modalBackdrop');

  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
  if (backdrop) backdrop.addEventListener('click', closeProjectModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });
}

/* ==========================================================================
   03: Full Project Modal Detail Viewer
   ========================================================================== */
function openProjectModal(projectId) {
  const project = getFlatProjectById(projectId);
  if (!project) return;

  const modal = document.getElementById('projectModal');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div class="modal-header-meta">
      <span>${project.companyName.toUpperCase()}</span>
      <span>${project.category.toUpperCase()}</span>
    </div>
    <h2 class="modal-title">${project.title}</h2>
    <p class="modal-subtitle">${project.contractType}</p>

    <div class="modal-specs-row">
      <div>
        <span class="modal-spec-lbl">SCOPE / TYPOLOGY</span>
        <p class="modal-spec-val">${project.scope}</p>
      </div>
      <div>
        <span class="modal-spec-lbl">PROJECT SCALE</span>
        <p class="modal-spec-val">${project.specs.scale}</p>
      </div>
      <div>
        <span class="modal-spec-lbl">TECHNICAL TOOLS</span>
        <p class="modal-spec-val">${project.specs.software}</p>
      </div>
    </div>

    <div style="margin-bottom: 2.2rem;">
      <h4 style="font-size: 1.15rem; margin-bottom: 0.6rem;">Technical & Spatial Scope</h4>
      <p style="color: var(--text-muted); line-height: 1.8; font-size: 0.95rem;">${project.desc}</p>
    </div>

    <div style="margin-bottom: 2.5rem;">
      <span class="modal-spec-lbl" style="display: block; margin-bottom: 0.8rem;">KEY DELIVERABLES & SERVICES</span>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${project.services.map(s => `<span class="service-tag" style="background: rgba(20,21,23,0.06); padding: 0.4rem 0.8rem; font-size: 0.75rem; font-weight: 600;">${s}</span>`).join('')}
      </div>
    </div>

    <div class="modal-gallery-container">
      <div class="modal-img-frame">
        <div class="technical-mark top-left">PLATE SPEC // ${project.title.toUpperCase()}</div>
        <div class="technical-mark bottom-right">ASSET: ${project.image}</div>
        <span style="font-size: 0.85rem; letter-spacing: 0.1em; color: var(--text-muted); text-align: center; padding: 2rem;">
          [ ARCHITECTURAL DRAWING / 3D RENDER PLACEHOLDER ]<br/>
          <small style="opacity: 0.6;">Replace image at ${project.image}</small>
        </span>
      </div>
    </div>
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ==========================================================================
   04: Technical Archive Database (Drawings & Proof System)
   ========================================================================== */
const archiveItems = [
  { tab: 'drawings', code: 'CAD / DWG-01', title: 'ELAN 47,000 Sq.Ft Condition Survey', specs: 'Existing Condition Survey & Working Drawings' },
  { tab: 'drawings', code: 'CAD / DWG-02', title: 'Maria.B Punchers & Tracers Layout', specs: 'Technical 2D Equipment Placement CAD' },
  { tab: 'drawings', code: 'CAD / DWG-03', title: '3, 4 & 5 Marla Residential Working Plans', specs: 'Arcade Homes Structural & Interior Drawings' },
  { tab: 'renders', code: 'VIZ / 3D-01', title: 'Dolmen Mall Karachi Retail Perspective', specs: 'High-End Lumion / D5 Photorealistic Render' },
  { tab: 'renders', code: 'VIZ / 3D-02', title: '25-A House Exterior Front Elevation', specs: 'Architectural Elevation Illumination Study' },
  { tab: 'renders', code: 'VIZ / 3D-03', title: '1058 Building Conference Hall Spatial Model', specs: 'Maria.B Executive Hall Interior' },
  { tab: 'planning', code: 'PLN / MTR-01', title: '75 Acres Industrial Master Layout', specs: 'Innovative Biscuits Zoning & Circulation' },
  { tab: 'planning', code: 'PLN / MTR-02', title: '15,000 Sq.Ft Pre-Fab Steel Layout', specs: 'Maria.B Mills Industrial Spatial Allocation' },
  { tab: 'supervision', code: 'SITE / SUP-01', title: 'Dua Construction Field Supervision', specs: 'On-Site Layout Verification & Monitoring' }
];

function renderArchive(tab = 'drawings') {
  const gallery = document.getElementById('archiveGallery');
  if (!gallery) return;

  const items = archiveItems.filter(i => i.tab === tab);

  gallery.innerHTML = items.map(item => `
    <div class="archive-card reveal active">
      <div class="archive-visual">
        <div class="archive-drafting-watermark">
          [ AUTOCAD DWG / HIGH-RES MODEL ]<br/>
          TECHNICAL DRAWING PROOF
        </div>
      </div>
      <div class="archive-meta">
        <span class="archive-code">${item.code}</span>
        <h4 class="archive-title">${item.title}</h4>
        <p class="archive-specs">${item.specs}</p>
      </div>
    </div>
  `).join('');
}

function initArchive() {
  renderArchive('drawings');

  const pills = document.querySelectorAll('.archive-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const tab = pill.getAttribute('data-tab');
      renderArchive(tab);
    });
  });
}

/* ==========================================================================
   05: Custom Cursor & Nav Behavior
   ========================================================================== */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  const label = document.getElementById('cursorLabel');

  if (!cursor || !follower) return;
  if (window.matchMedia('(pointer: coarse)').matches) {
    cursor.style.display = 'none';
    follower.style.display = 'none';
    return;
  }

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('[data-cursor]');
    if (target) {
      follower.classList.add('hovered');
      const text = target.getAttribute('data-cursor');
      if (text) label.textContent = text;
    } else {
      follower.classList.remove('hovered');
      label.textContent = 'VIEW';
    }
  });
}

function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

function initMobileMenu() {
  const hamburger = document.getElementById('hamburgerBtn');
  const menu = document.getElementById('mobileMenu');
  const links = document.querySelectorAll('.mobile-link');

  if (!hamburger || !menu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = menu.classList.contains('open');
    if (isOpen) {
      menu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    } else {
      menu.classList.add('open');
      hamburger.classList.add('active');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}