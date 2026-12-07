/**
 * LPU NavKit - Futuristic Mobile-First Campus Super-App
 * Prototype Frontend Engine (Vanilla JavaScript)
 * Note: All room mappings, schedules, and routes are simulated demo records.
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. MOCK DATABASE & DEMO DATA STORE
  // =========================================================================
  function getCampusDefaultPhoto(bldg) {
    if (!bldg) return 'assets/images/campus/lpu-academic-blocks.jpg';
    const c = (bldg.code || bldg.id || '').toLowerCase();
    const n = (bldg.name || bldg.officialLpuTitle || '').toLowerCase();
    if (c.includes('34') || c.includes('33') || c.includes('35') || c.includes('36') || c.includes('37') || c.includes('38') || n.includes('engineering') || n.includes('computer')) {
      return 'assets/images/campus/lpu-academic-blocks.jpg';
    }
    if (c.includes('31') || c.includes('32') || c.includes('30') || n.includes('admin') || n.includes('chancellor')) {
      return 'assets/images/campus/lpu-admission-block.jpg';
    }
    if (c.includes('15') || c.includes('17') || n.includes('mall') || n.includes('café') || n.includes('cafe')) {
      return 'assets/images/campus/lpu-student-plaza.jpg';
    }
    if (n.includes('library') || n.includes('fashion') || n.includes('education') || n.includes('lim')) {
      return 'assets/images/campus/lpu-campus-lawns.jpg';
    }
    if (n.includes('audi') || n.includes('auditorium')) {
      return 'assets/images/campus/lpu-campus-panorama.jpg';
    }
    if (n.includes('hostel')) {
      return 'assets/images/campus/lpu-campus-aerial.jpg';
    }
    if (n.includes('hospital') || n.includes('pharmacy') || n.includes('medical')) {
      return 'assets/images/campus/lpu-admission-block.jpg';
    }
    if (c.includes('01') || n.includes('gate') || n.includes('highway')) {
      return 'assets/images/campus/lpu-main-facade.jpg';
    }
    return 'assets/images/campus/lpu-building-arch.jpg';
  }

  function getUnifiedCampusBlocks() {
    const raw = (typeof LPU_CAMPUS_BUILDINGS !== 'undefined' && Array.isArray(LPU_CAMPUS_BUILDINGS))
      ? LPU_CAMPUS_BUILDINGS
      : [];
    
    return raw.map(b => {
      const floorsNormalized = (b.floors || []).map(f => ({
        floor: f.floor || f.level || 'Ground',
        level: f.level || f.floor || 'Ground',
        info: f.info || f.description || '',
        description: f.description || f.info || ''
      }));

      let broadCat = 'facilities';
      const catLower = (b.category || '').toLowerCase();
      if (catLower.includes('academic') || catLower.includes('engg') || catLower.includes('dept')) broadCat = 'academic';
      else if (catLower.includes('dining') || catLower.includes('retail') || catLower.includes('mall') || catLower.includes('amenities')) broadCat = 'amenities';
      else broadCat = 'facilities';

      return {
        id: b.id,
        code: b.code,
        shortCode: b.shortCode,
        blockNumber: b.blockNumber,
        pinBadge: b.pinBadge,
        name: b.name || b.officialLpuTitle,
        officialLpuTitle: b.officialLpuTitle || b.name,
        category: broadCat,
        originalCategory: b.category,
        tag: b.tag || b.name,
        type: b.category,
        image: b.image || getCampusDefaultPhoto(b),
        floorsCount: floorsNormalized.length || 4,
        description: b.description || `${b.officialLpuTitle} on the LPU Campus.`,
        floors: floorsNormalized,
        coordinates: b.coordinates ? `${b.coordinates[1]}° N, ${b.coordinates[0]}° E` : '31.2536° N, 75.7037° E',
        amenities: b.amenities || ['High-Speed Wi-Fi', 'Air Conditioned', 'Accessible Entry'],
        rawCoordinates: b.coordinates,
        sitePlanPos: b.sitePlanPos
      };
    });
  }

  const DEMO_CAMPUS_DATA = {
    blocks: getUnifiedCampusBlocks(),

    timetable: {
      Thu: [
        {
          code: 'CSE316',
          subject: 'Operating Systems & Concurrency',
          time: '09:00 - 10:50 AM',
          venue: 'Block 34, Room 402',
          faculty: 'Prof. Dr. Vikram S.',
          status: 'ongoing',
          statusText: 'In Progress'
        },
        {
          code: 'INT219',
          subject: 'Front-End Web Architecture',
          time: '11:00 - 11:50 AM',
          venue: 'Block 34, Lab 304',
          faculty: 'Dr. Ananya Ray',
          status: 'upcoming',
          statusText: 'Up Next'
        },
        {
          code: 'CSE320',
          subject: 'Software Engineering Methodologies',
          time: '01:00 - 01:50 PM',
          venue: 'Block 38, Room 205',
          faculty: 'Prof. Rajesh K.',
          status: 'upcoming',
          statusText: 'Upcoming'
        },
        {
          code: 'PEV106',
          subject: 'Verbal & Professional Aptitude',
          time: '02:00 - 02:50 PM',
          venue: 'Block 38, Room 108',
          faculty: 'Trainer Simran K.',
          status: 'upcoming',
          statusText: 'Upcoming'
        }
      ],
      Mon: [
        { code: 'MTH401', subject: 'Discrete Mathematical Structures', time: '09:00 - 09:50 AM', venue: 'Block 38, Room 302', faculty: 'Dr. Sharma', status: 'completed', statusText: 'Completed' },
        { code: 'CSE316', subject: 'Operating Systems Lab', time: '10:00 - 11:50 AM', venue: 'Block 34, Lab 404', faculty: 'Prof. Dr. Vikram S.', status: 'completed', statusText: 'Completed' },
        { code: 'INT219', subject: 'Web Architecture Tutorial', time: '01:00 - 01:50 PM', venue: 'Block 34, Room 301', faculty: 'Dr. Ananya Ray', status: 'completed', statusText: 'Completed' }
      ],
      Tue: [
        { code: 'CSE320', subject: 'Software Architecture Patterns', time: '09:00 - 10:50 AM', venue: 'Block 38, Room 205', faculty: 'Prof. Rajesh K.', status: 'completed', statusText: 'Completed' },
        { code: 'CSE326', subject: 'Database Management Systems', time: '11:00 - 12:50 PM', venue: 'Block 34, Lab 202', faculty: 'Dr. Mehak S.', status: 'completed', statusText: 'Completed' }
      ],
      Wed: [
        { code: 'INT219', subject: 'Modern Web UI/UX Design', time: '10:00 - 11:50 AM', venue: 'Block 34, Lab 304', faculty: 'Dr. Ananya Ray', status: 'completed', statusText: 'Completed' },
        { code: 'CSE316', subject: 'Operating Systems Concurrency', time: '02:00 - 03:50 PM', venue: 'Block 34, Room 402', faculty: 'Prof. Dr. Vikram S.', status: 'completed', statusText: 'Completed' }
      ],
      Fri: [
        { code: 'CSE326', subject: 'Advanced SQL & Query Optimization', time: '09:00 - 10:50 AM', venue: 'Block 34, Room 201', faculty: 'Dr. Mehak S.', status: 'upcoming', statusText: 'Upcoming' },
        { code: 'GEN231', subject: 'Environmental Studies & Sustainability', time: '11:00 - 11:50 AM', venue: 'Block 38, Audi 2', faculty: 'Prof. Paul', status: 'upcoming', statusText: 'Upcoming' },
        { code: 'CSE498', subject: 'Capstone Project Milestone Review', time: '02:00 - 04:00 PM', venue: 'Block 34, 5th Floor Lab', faculty: 'Project Committee', status: 'upcoming', statusText: 'Upcoming' }
      ]
    },

    routes: {
      'Main Gate 1->Block 34, Room 402': {
        time: '6 mins walk',
        dist: '420 m',
        transit: 'Eco-S1 (2 mins)',
        steps: [
          'Head northeast from Main Gate 1 security barrier onto Grand Boulevard.',
          'Pass the Central Flag Mast and keep left towards the Central Lawn.',
          'Turn left at the Block 34 North Entrance turnstile.',
          'Take Elevator 2 or the Central Stairwell to Floor 4.',
          'Arrive at Room 402 (CS Operating Systems Lab) on your right.'
        ]
      },
      'Uni-Mall->Block 34, Room 402': {
        time: '3 mins walk',
        dist: '210 m',
        transit: 'Walk recommended',
        steps: [
          'Exit Uni-Mall through the North Gate facing the Central Academic Spine.',
          'Walk straight along the covered pedestrian walkway towards Block 34.',
          'Enter via Ground Atrium and take Elevator 1 to Floor 4.',
          'Room 402 is situated directly beside the Robotics Research Suite.'
        ]
      },
      'Boys Hostel Block->Block 34, Room 402': {
        time: '8 mins walk',
        dist: '580 m',
        transit: 'Eco-S4 available',
        steps: [
          'Depart Hostel Gate and take the eastern shuttle pathway.',
          'Pass the Sports Ground complex on your right.',
          'Cross the ring road at the designated pedestrian light.',
          'Enter Block 34 and proceed up to 4th Floor Room 402.'
        ]
      },
      'Girls Hostel Block->Block 34, Room 402': {
        time: '7 mins walk',
        dist: '510 m',
        transit: 'Eco-S2 available',
        steps: [
          'Head north along the residential perimeter boulevard.',
          'Connect to the central promenade near Uni-Mall.',
          'Proceed directly into Block 34 Ground Lobby.',
          'Ascend via elevator to Room 402.'
        ]
      },
      'Central Library->Block 34, Room 402': {
        time: '4 mins walk',
        dist: '280 m',
        transit: 'Walk recommended',
        steps: [
          'Exit Central Library main entrance.',
          'Walk straight along the Academic Avenue towards Block 34.',
          'Enter Block 34 South Gate and ascend to Floor 4.'
        ]
      }
    },

    classrooms: [
      {
        code: '34-402',
        name: 'Advanced Operating Systems & Concurrency Lab',
        block: 'Block 34',
        blockName: 'School of Computer Science & Engineering',
        floor: 4,
        floorName: 'Floor 4 (North Wing - Elevator Bay B)',
        roomNumber: '402',
        type: 'Computer Lab',
        capacity: 60,
        status: 'busy',
        statusText: 'Class in Session: CSE316 until 10:50 AM',
        amenities: ['60 Core i9 Workstations', 'Smart Laser Projector', 'Dual 2.5-Ton AC Units', 'Gigabit Mesh LAN'],
        schedule: [
          { time: '09:00 - 10:50 AM', course: 'CSE316 - Operating Systems', prof: 'Prof. Dr. Vikram S.' },
          { time: '01:00 - 02:50 PM', course: 'CSE316 - Operating Systems Lab B2', prof: 'Prof. Dr. Vikram S.' },
          { time: '03:00 - 04:50 PM', course: 'Open Lab / Faculty Consultation', prof: 'Lab Assistant' }
        ]
      },
      {
        code: '34-304',
        name: 'Front-End Web Architecture & UI Design Studio',
        block: 'Block 34',
        blockName: 'School of Computer Science & Engineering',
        floor: 3,
        floorName: 'Floor 3 (East Wing Corridor)',
        roomNumber: '304',
        type: 'Specialized Web Lab',
        capacity: 55,
        status: 'available',
        statusText: 'Available / Next Lecture at 11:00 AM (INT219)',
        amenities: ['Dual-Monitor GPU Rigs', 'Interactive Digital Whiteboard', 'Audio Capture Podium', 'Ergonomic Seating'],
        schedule: [
          { time: '11:00 - 11:50 AM', course: 'INT219 - Front-End Web Architecture', prof: 'Dr. Ananya Ray' },
          { time: '02:00 - 03:50 PM', course: 'INT219 - Hands-On Web Studio Evaluation', prof: 'Dr. Ananya Ray' }
        ]
      },
      {
        code: '34-101',
        name: 'Microprocessors & Embedded Robotics Arena',
        block: 'Block 34',
        blockName: 'School of Computer Science & Engineering',
        floor: 1,
        floorName: 'Floor 1 (West Wing Ground Level)',
        roomNumber: '101',
        type: 'Hardware & Embedded Lab',
        capacity: 45,
        status: 'available',
        statusText: 'Available for Student Practice',
        amenities: ['Digital Storage Oscilloscopes', 'Embedded IoT Testbeds', 'Soldering Stations', 'Component Dispensary'],
        schedule: [
          { time: '10:00 - 11:50 AM', course: 'ECE205 - Microcontrollers & IoT', prof: 'Dr. R. Verma' },
          { time: '02:00 - 04:00 PM', course: 'Robotics Club Hack Hours', prof: 'Club Lead' }
        ]
      },
      {
        code: '34-201',
        name: 'Cloud Computing & Distributed Systems Hub',
        block: 'Block 34',
        blockName: 'School of Computer Science & Engineering',
        floor: 2,
        floorName: 'Floor 2 (Central Corridor)',
        roomNumber: '201',
        type: 'Cloud Lecture & Lab',
        capacity: 70,
        status: 'reserved',
        statusText: 'Reserved: Cloud Hackathon Evaluation Prep',
        amenities: ['Quad High-Definition Displays', 'Ceiling Microphone Array', 'Direct Cloud Console Terminals'],
        schedule: [
          { time: '09:00 - 10:50 AM', course: 'CSE326 - Database Management Systems', prof: 'Dr. Mehak S.' },
          { time: '01:00 - 05:00 PM', course: 'Departmental Hackathon Finalists Review', prof: 'Dean Panel' }
        ]
      },
      {
        code: '34-501',
        name: 'AI Neural Computing & Robotics Sandbox',
        block: 'Block 34',
        blockName: 'School of Computer Science & Engineering',
        floor: 5,
        floorName: 'Floor 5 (High-Performance Wing)',
        roomNumber: '501',
        type: 'AI Research Suite',
        capacity: 35,
        status: 'restricted',
        statusText: 'Restricted Access: AI & ML Research Scholars',
        amenities: ['NVIDIA Tensor Core Cluster Access', 'Autonomous Rover Arena', 'Holographic Projection Table'],
        schedule: [
          { time: '10:00 - 01:00 PM', course: 'Postgrad AI Deep Learning Research Colloquium', prof: 'Dr. K. Patel' },
          { time: '02:00 - 05:00 PM', course: 'Autonomous Systems Testing Session', prof: 'Research Fellows' }
        ]
      },
      {
        code: '38-205',
        name: 'Smart Business Analytics & Software Lecture Hall',
        block: 'Block 38',
        blockName: 'Mittal School of Business & Applied Sciences',
        floor: 2,
        floorName: 'Floor 2 (North Academic Spine)',
        roomNumber: '205',
        type: 'Smart Tiered Classroom',
        capacity: 85,
        status: 'available',
        statusText: 'Upcoming Lecture: CSE320 at 01:00 PM',
        amenities: ['Stepped Amphitheater Seating', 'Dual 4K Laser Projection', 'Acoustic Sound Dampening', 'Power at Every Desk'],
        schedule: [
          { time: '09:00 - 10:50 AM', course: 'CSE320 - Software Architecture Patterns', prof: 'Prof. Rajesh K.' },
          { time: '01:00 - 01:50 PM', course: 'CSE320 - Software Engineering Methodologies', prof: 'Prof. Rajesh K.' }
        ]
      },
      {
        code: '38-108',
        name: 'Professional Aptitude & Corporate Communication Studio',
        block: 'Block 38',
        blockName: 'Mittal School of Business & Applied Sciences',
        floor: 1,
        floorName: 'Floor 1 (East Wing Atrium)',
        roomNumber: '108',
        type: 'Interactive Studio',
        capacity: 60,
        status: 'available',
        statusText: 'Available for Group Discussions & Mock Interviews',
        amenities: ['Modular Pod Seating', 'Mock Boardroom Setup', 'Wireless Handheld Mics', 'Video Presentation Rig'],
        schedule: [
          { time: '02:00 - 02:50 PM', course: 'PEV106 - Verbal & Professional Aptitude', prof: 'Trainer Simran K.' },
          { time: '03:00 - 04:30 PM', course: 'Corporate Placement Mock Rounds', prof: 'Placement Cell' }
        ]
      },
      {
        code: '38-302',
        name: 'Discrete Mathematics & Quantitative Theory Theatre',
        block: 'Block 38',
        blockName: 'Mittal School of Business & Applied Sciences',
        floor: 3,
        floorName: 'Floor 3 (West Corridor)',
        roomNumber: '302',
        type: 'Lecture Theatre',
        capacity: 90,
        status: 'busy',
        statusText: 'Class in Session: MTH401 until 11:45 AM',
        amenities: ['Triple Sliding Magnetic Boards', 'Document Camera Visualizer', 'Surround Sound Audio System'],
        schedule: [
          { time: '09:00 - 11:45 AM', course: 'MTH401 - Discrete Mathematical Structures', prof: 'Dr. Sharma' },
          { time: '02:00 - 03:50 PM', course: 'MTH401 - Tutorial & Problem Solving', prof: 'Dr. Sharma' }
        ]
      },
      {
        code: '38-401',
        name: 'Applied Optics & Photonics Research Suite',
        block: 'Block 38',
        blockName: 'Mittal School of Business & Applied Sciences',
        floor: 4,
        floorName: 'Floor 4 (Science Wing)',
        roomNumber: '401',
        type: 'Applied Science Lab',
        capacity: 40,
        status: 'available',
        statusText: 'Available for Experimental Work',
        amenities: ['Vibration-Isolated Optical Tables', 'Spectrometry Stations', 'Laser Diagnostic Arrays'],
        schedule: [
          { time: '11:00 - 01:00 PM', course: 'PHY201 - Advanced Optics & Spectroscopy', prof: 'Dr. N. Sengupta' },
          { time: '02:00 - 04:00 PM', course: 'Optoelectronic Sensors Lab', prof: 'Dr. N. Sengupta' }
        ]
      },
      {
        code: 'LIB-301',
        name: 'Collaborative Scholar Research Pod A',
        block: 'Central Library',
        blockName: 'University Central Knowledge Repository',
        floor: 3,
        floorName: 'Floor 3 (Quiet Study Zone)',
        roomNumber: '301',
        type: 'Quiet Discussion Pod',
        capacity: 12,
        status: 'available',
        statusText: 'Available / Walk-in Open',
        amenities: ['Acoustic Soundproof Glass', '65-inch 4K Touch Collab Display', 'Dedicated Power Hubs'],
        schedule: [
          { time: '08:00 - 12:00 PM', course: 'Independent Research Pod Booking', prof: 'Open Access' },
          { time: '01:00 - 06:00 PM', course: 'Peer Study & Group Consultation', prof: 'Open Access' }
        ]
      },
      {
        code: 'MALL-204',
        name: 'Student Innovation & Incubation Co-Working Hub',
        block: 'Uni-Mall',
        blockName: 'Central Commercial & Lifestyle Hub',
        floor: 2,
        floorName: 'Floor 2 (Tech Wing)',
        roomNumber: '204',
        type: 'Student Co-Working Lounge',
        capacity: 50,
        status: 'available',
        statusText: 'Open 08:00 AM - 10:00 PM Daily',
        amenities: ['High-Speed WiFi-6 Mesh', 'Ergonomic Standing Desks', 'Charging Barrels', 'Direct Cafe Access'],
        schedule: [
          { time: 'All Day', course: 'Open Student Startup Hub & Co-Working', prof: 'Student Council' }
        ]
      },
      {
        code: 'AUDI-101',
        name: 'Main Stage & Acoustic Rehearsal Room',
        block: 'BRM Audi',
        blockName: 'Baldev Raj Mittal Auditorium',
        floor: 1,
        floorName: 'Ground Floor / Stage Wing',
        roomNumber: '101',
        type: 'Cultural Arena',
        capacity: 120,
        status: 'busy',
        statusText: 'Cultural Fest Rehearsal in Progress',
        amenities: ['Dolby Stage In-Ear Monitoring', 'Professional Acoustic Drapes', 'Green Room Access'],
        schedule: [
          { time: '10:00 - 01:00 PM', course: 'Annual Tech Symposium Stage Briefing', prof: 'Cultural Committee' },
          { time: '02:00 - 06:00 PM', course: 'Band & Theatrical Rehearsals', prof: 'Student Artists' }
        ]
      },
      {
        code: '10-201',
        name: 'Girls Hostel 2 Academic Study Lounge & Reading Room',
        block: 'Block 10',
        blockName: '10 - Girls Hostel 2',
        floor: 2,
        floorName: 'Floor 2 (East Residential Wing)',
        roomNumber: '201',
        type: 'Hostel Study Lounge',
        capacity: 40,
        status: 'available',
        statusText: 'Open 24/7 for Residents',
        amenities: ['High-Speed Wi-Fi', 'Quiet Reading Pods', 'Ergonomic Desk Chairs', 'Power Sockets'],
        schedule: [
          { time: 'All Day', course: 'Resident Study & Reading Hours', prof: 'Hostel Warden' }
        ]
      },
      {
        code: '47-101',
        name: 'Boys Hostel 4 Student Common Room & Collaborative Zone',
        block: 'Block 47',
        blockName: '47 - Boys Hostel 4',
        floor: 1,
        floorName: 'Floor 1 (Ground Level Main Lounge)',
        roomNumber: '101',
        type: 'Common Room',
        capacity: 50,
        status: 'available',
        statusText: 'Open 24/7 for Residents',
        amenities: ['High-Speed Wi-Fi', 'Indoor Games Arena', 'Group Study Tables', 'Discussion Boards'],
        schedule: [
          { time: 'All Day', course: 'Resident Activity & Recreation Hours', prof: 'Hostel Warden' }
        ]
      }
    ]
  };

  // =========================================================================
  // 2. STATE MANAGER
  // =========================================================================
  const state = {
    currentScreen: 'dashboard-screen',
    currentTab: 'tab-campus-navigator',
    previousTab: 'tab-campus-navigator',
    currentUser: {
      regNumber: '12214589',
      name: 'Aarav Sharma',
      role: 'student',
      program: 'B.Tech (CSE - AI & ML)',
      school: 'School of Computer Science & Engg.',
      semester: 'Semester 3',
      residence: 'hosteller',
      hostelDetail: 'Boys Hostel BH-4, Room 312',
      commuterRoute: 'Jalandhar City Route #4',
      email: 'aarav.12214589@lpu.in',
      phone: '+91 98765 43210',
      emergencyContact: '+91 98765 00000 (Father)',
      avatar: 'assets/images/student-avatar.svg',
      campus: 'Phagwara Main Campus',
      verified: true
    },
    preferences: {
      accent: 'cyan',
      oledMode: false,
      highContrast: false,
      navMode: 'hybrid',
      showOnboardingWidget: true,
      showNextClassWidget: true,
      showHelpWidget: true,
      notifShuttle: true,
      notifClasses: true,
      notifAnnouncements: false,
      language: 'en'
    },
    selectedDay: 'Thu',
    currentCategory: 'all',
    desktopExpanded: false,
    unreadNotifications: 3,
    recentClassroomSearches: ['34-402', '38-205', 'Block 34', 'Floor 4', 'LIB-301'],
    activeClassroomQuery: '34-402',
    selectedClassroom: null,
    onboarding: {
      activeDay: 1,
      viewAllDays: true,
      filterCategory: 'all',
      filterPriority: 'all',
      filterStatus: 'all',
      searchQuery: '',
      expandedNotesTaskId: null
    },
    notificationsState: {
      filterStatus: 'all',
      filterCategory: 'all',
      activeSegment: 'stream',
      searchQuery: ''
    }
  };

  // =========================================================================
  // 3. DOM ELEMENT REFERENCES
  // =========================================================================
  const DOM = {
    // Screens
    splashScreen: document.getElementById('splash-screen'),
    loginScreen: document.getElementById('login-screen'),
    dashboardScreen: document.getElementById('dashboard-screen'),

    // Splash Controls
    splashProgress: document.getElementById('splash-progress'),
    splashPercent: document.getElementById('splash-percent'),
    splashStatusText: document.getElementById('splash-status-text'),
    splashSkipBtn: document.getElementById('splash-skip-btn'),

    // Login Form Elements
    loginForm: document.getElementById('login-form'),
    regInput: document.getElementById('reg-number'),
    passwordInput: document.getElementById('password'),
    regError: document.getElementById('reg-error'),
    passError: document.getElementById('pass-error'),
    togglePassBtn: document.getElementById('toggle-password-visibility'),
    quickDemoFillBtn: document.getElementById('btn-quick-demo-fill'),
    loginSubmitBtn: document.getElementById('login-submit-btn'),
    roleButtons: document.querySelectorAll('.seg-btn'),
    forgotPasswordLink: document.getElementById('forgot-password-link'),

    // Dashboard Header & Status
    campusLiveClock: document.getElementById('campus-live-clock'),
    displayUserName: document.getElementById('display-user-name'),
    greetingText: document.getElementById('greeting-text'),
    topbarProfileTrigger: document.getElementById('topbar-profile-trigger'),
    btnNotifications: document.getElementById('btn-notifications'),
    notifCountBadge: document.getElementById('notif-count'),

    // Navigation & Tabs
    bottomNavBtns: document.querySelectorAll('.nav-tab-btn'),
    tabPanes: document.querySelectorAll('.tab-pane'),
    mainScroll: document.getElementById('main-content-scroll'),

    // Integrated Desktop Sidebar & Navigation Elements (MODULE 2)
    desktopSidebarNav: document.getElementById('desktop-sidebar-nav'),
    sidebarNavBtns: document.querySelectorAll('.sidebar-nav-btn'),
    sidebarUserName: document.getElementById('sidebar-user-name'),
    sidebarUserReg: document.getElementById('sidebar-user-reg'),
    sidebarUserProgram: document.getElementById('sidebar-user-program'),
    sidebarUserAvatar: document.getElementById('sidebar-user-avatar'),
    sidebarStudentCard: document.getElementById('sidebar-student-card'),
    sidebarNotifBadge: document.getElementById('desktop-sidebar-notif-badge'),
    sidebarOnbBadge: document.getElementById('desktop-sidebar-onb-badge'),
    btnSidebarBuildingDir: document.getElementById('btn-sidebar-building-dir'),
    btnSidebarSettings: document.getElementById('btn-sidebar-settings'),
    btnSidebarLogout: document.getElementById('btn-sidebar-logout'),
    bottomNavNotifBadge: document.getElementById('bottom-nav-notif-badge'),
    btnBottomNavMore: document.getElementById('btn-bottom-nav-more'),
    modalMoreNav: document.getElementById('modal-more-navigation'),
    btnCloseMoreNav: document.getElementById('btn-close-more-nav'),
    btnCloseMoreNavFooter: document.getElementById('btn-close-more-nav-footer'),

    // Main Dashboard Suite Elements (MODULE 1)
    homeWelcomeHero: document.getElementById('home-welcome-hero'),
    homeWelcomeName: document.getElementById('home-welcome-name'),
    homeWelcomeProgram: document.getElementById('home-welcome-program'),
    homeWelcomeAvatarImg: document.getElementById('home-welcome-avatar-img'),
    homeWelcomeAvatarWrap: document.getElementById('home-welcome-avatar-wrap'),
    homeWelcomeTimeGreeting: document.getElementById('home-welcome-time-greeting'),
    welcomeOnbStatText: document.getElementById('welcome-onb-stat-text'),
    welcomeNotifStatText: document.getElementById('welcome-notif-stat-text'),
    btnWelcomeOnbStat: document.getElementById('btn-welcome-onb-stat'),
    btnWelcomeScheduleStat: document.getElementById('btn-welcome-schedule-stat'),
    btnWelcomeNotifsStat: document.getElementById('btn-welcome-notifs-stat'),
    homeRecentSearchesBar: document.getElementById('home-recent-searches-bar'),
    homeRecentSearchesChips: document.getElementById('home-recent-searches-chips'),
    qaCampusNav: document.getElementById('qa-campus-nav'),
    qaMoreServices: document.getElementById('qa-more-services'),
    homeAnnouncementsGrid: document.getElementById('home-announcements-grid'),
    btnHomeViewAllAnnouncements: document.getElementById('btn-home-view-all-announcements'),
    homeFrequentServicesGrid: document.getElementById('home-frequent-services-grid'),
    btnHomeOpenSupportDir: document.getElementById('btn-home-open-support-dir'),

    // Search Elements (MODULE: GLOBAL SEARCH SYSTEM)
    searchInput: document.getElementById('campus-search-input'),
    searchClearBtn: document.getElementById('search-clear-btn'),
    searchResultsDropdown: document.getElementById('search-results-dropdown'),
    resultsListContainer: document.getElementById('results-list-container'),
    globalSearchContainer: document.getElementById('global-search-container'),
    globalSearchWrapper: document.getElementById('global-search-wrapper'),
    btnExpandFullSearch: document.getElementById('btn-expand-full-search'),
    globalSearchFiltersBar: document.getElementById('global-search-filters-bar'),
    searchFilterPillsContainer: document.getElementById('search-filter-pills-container'),
    globalSearchMetaBar: document.getElementById('global-search-meta-bar'),
    globalSearchCountLabel: document.getElementById('global-search-count-label'),
    globalSearchSortSelect: document.getElementById('global-search-sort-select'),
    globalSearchLoading: document.getElementById('global-search-loading'),
    globalSearchRecentPanel: document.getElementById('global-search-recent-panel'),
    btnClearAllRecentSearches: document.getElementById('btn-clear-all-recent-searches'),
    searchRecentChipsContainer: document.getElementById('search-recent-chips-container'),
    globalSearchSuggestionsPanel: document.getElementById('global-search-suggestions-panel'),
    searchSuggestionsGrid: document.getElementById('search-suggestions-grid'),
    globalSearchEmpty: document.getElementById('global-search-empty'),
    searchEmptyQuery: document.getElementById('search-empty-query'),
    btnSearchResetAll: document.getElementById('btn-search-reset-all'),
    modalGlobalSearch: document.getElementById('modal-global-search'),
    modalSearchInput: document.getElementById('modal-search-input'),
    modalSearchClearBtn: document.getElementById('modal-search-clear-btn'),
    modalSearchFiltersRow: document.getElementById('modal-search-filters-row'),
    modalSearchResultsStream: document.getElementById('modal-search-results-stream'),

    // First 15 Days Onboarding Elements
    qaOnboarding: document.getElementById('qa-onboarding'),
    btnTopbarOnboarding: document.getElementById('btn-topbar-onboarding'),
    topbarOnbText: document.getElementById('topbar-onb-text'),
    homeOnboardingWidget: document.getElementById('home-onboarding-widget'),
    btnHomeOpenOnboarding: document.getElementById('btn-home-open-onboarding'),
    onbBackBtn: document.getElementById('onb-back-btn'),
    btnOpenResetOnb: document.getElementById('btn-open-reset-onb'),
    btnOpenAddTask: document.getElementById('btn-open-add-task'),
    onbUserName: document.getElementById('onb-user-name'),
    onbDaysTrack: document.getElementById('onb-days-track'),
    btnToggleAllDays: document.getElementById('btn-toggle-all-days'),
    onbDailyBadge: document.getElementById('onb-daily-badge'),
    onbDailyThemeTitle: document.getElementById('onb-daily-theme-title'),
    onbDailyStatusTag: document.getElementById('onb-daily-status-tag'),
    onbDailyProgressFill: document.getElementById('onb-daily-progress-fill'),
    onbDailyProgressPct: document.getElementById('onb-daily-progress-pct'),
    onbDailyTasksStat: document.getElementById('onb-daily-tasks-stat'),
    onbDailyTimeStat: document.getElementById('onb-daily-time-stat'),
    onbHeroRadialMeter: document.getElementById('onb-hero-radial-meter'),
    onbHeroPercent: document.getElementById('onb-hero-percent'),
    onbStatCompletedVal: document.getElementById('onb-stat-completed-val'),
    onbStatPendingVal: document.getElementById('onb-stat-pending-val'),
    onbStatHighVal: document.getElementById('onb-stat-high-val'),
    onbStatTimeVal: document.getElementById('onb-stat-time-val'),
    w1PctDisplay: document.getElementById('w1-pct-display'),
    w1BarFill: document.getElementById('w1-bar-fill'),
    w1CountDisplay: document.getElementById('w1-count-display'),
    w2PctDisplay: document.getElementById('w2-pct-display'),
    w2BarFill: document.getElementById('w2-bar-fill'),
    w2CountDisplay: document.getElementById('w2-count-display'),
    w3PctDisplay: document.getElementById('w3-pct-display'),
    w3BarFill: document.getElementById('w3-bar-fill'),
    w3CountDisplay: document.getElementById('w3-count-display'),
    onbSearchInput: document.getElementById('onb-search-input'),
    onbSearchClear: document.getElementById('onb-search-clear'),
    onbTimelineContainer: document.getElementById('onb-timeline-container'),
    modalOnboardingAddTask: document.getElementById('modal-onboarding-add-task'),
    modalOnboardingReset: document.getElementById('modal-onboarding-reset'),
    onbAddTaskForm: document.getElementById('onb-add-task-form'),
    btnActionUncheckAll: document.getElementById('btn-action-uncheck-all'),
    btnActionRestoreDefault: document.getElementById('btn-action-restore-default'),

    // Help Centre Elements (MODULE: HELP CENTRE & STUDENT SUPPORT DIRECTORY)
    qaHelpCentre: document.getElementById('qa-help-centre'),
    homeHelpWidget: document.getElementById('home-help-widget'),
    btnHomeOpenHelp: document.getElementById('btn-home-open-help'),
    helpBackBtn: document.getElementById('help-back-btn'),
    btnHelpNavEmergency: document.getElementById('btn-help-nav-emergency'),
    btnHelpNavFeedback: document.getElementById('btn-help-nav-feedback'),
    helpSearchInput: document.getElementById('help-search-input'),
    helpSearchClear: document.getElementById('help-search-clear'),
    helpPopularTopics: document.getElementById('help-popular-topics'),
    helpFreqContainer: document.getElementById('help-freq-container'),
    helpRecentContainer: document.getElementById('help-recent-container'),
    btnClearRecentServices: document.getElementById('btn-clear-recent-services'),
    helpCategoriesGrid: document.getElementById('help-categories-grid'),
    helpCategoryPills: document.getElementById('help-category-pills'),
    helpServicesGrid: document.getElementById('help-services-grid'),
    helpResultsCount: document.getElementById('help-results-count'),
    btnHelpClearFilters: document.getElementById('btn-help-clear-filters'),
    helpEmergencyContainer: document.getElementById('help-emergency-container'),
    btnHelpLaunchSos: document.getElementById('btn-help-launch-sos'),
    helpFaqAccordion: document.getElementById('help-faq-accordion'),
    helpFeedbackForm: document.getElementById('help-feedback-form'),
    helpRatingStars: document.getElementById('help-rating-stars'),
    helpRatingLabel: document.getElementById('help-rating-label'),
    helpFeedbackCat: document.getElementById('help-feedback-cat'),
    helpFeedbackText: document.getElementById('help-feedback-text'),
    helpCharCounter: document.getElementById('help-char-counter'),
    btnSubmitFeedback: document.getElementById('btn-submit-feedback'),
    helpFeedbackHistory: document.getElementById('help-feedback-history'),
    modalHelpServiceDetail: document.getElementById('modal-help-service-detail'),
    helpModalTitle: document.getElementById('help-modal-title'),
    helpModalCatBadge: document.getElementById('help-modal-cat-badge'),
    helpModalDesc: document.getElementById('help-modal-desc'),
    helpModalLoc: document.getElementById('help-modal-loc'),
    helpModalHours: document.getElementById('help-modal-hours'),
    helpModalPhone: document.getElementById('help-modal-phone'),
    helpModalEmail: document.getElementById('help-modal-email'),
    btnHelpModalNavigate: document.getElementById('btn-help-modal-navigate'),
    btnHelpModalFeedback: document.getElementById('btn-help-modal-feedback'),

    // Quick Actions
    qaFindClass: document.getElementById('qa-find-class'),
    qaShuttlePulse: document.getElementById('qa-shuttle-pulse'),
    qaRouteCalc: document.getElementById('qa-route-calc'),
    qaSosHelp: document.getElementById('qa-sos-help'),

    // Next Class Actions
    btnNavigateClass: document.getElementById('btn-navigate-class'),
    btnViewSyllabus: document.getElementById('btn-view-syllabus'),

    // Map & Explorer
    btnOpenRoutePlanner: document.getElementById('btn-open-route-planner'),
    mapNodes: document.querySelectorAll('.map-node'),
    blocksContainer: document.getElementById('blocks-container'),
    directoryCardsContainer: document.getElementById('directory-cards-container'),
    exploreFilterChips: document.querySelectorAll('#explore-filter-chips .chip'),

    // Shuttle & Timetable
    btnRequestShuttle: document.getElementById('btn-request-shuttle'),
    dayPills: document.querySelectorAll('.day-pill'),
    scheduleTimelineContainer: document.getElementById('schedule-timeline-container'),
    scheduleDateDisplay: document.getElementById('schedule-date-display'),

    // Profile & Settings (MODULE: STUDENT PROFILE & SETTINGS)
    btnTopbarProfileQuick: document.getElementById('btn-topbar-profile-quick'),
    topbarQuickAvatar: document.getElementById('topbar-quick-avatar'),
    profBackBtn: document.getElementById('profile-back-btn'),
    btnHeaderEditProfile: document.getElementById('btn-header-edit-profile'),
    btnHeaderLogout: document.getElementById('btn-header-logout'),
    profileIdCard: document.getElementById('profile-id-card'),
    profCardAvatar: document.getElementById('profile-card-avatar'),
    profCardName: document.getElementById('profile-card-name'),
    profCardReg: document.getElementById('profile-card-reg'),
    profCardProgram: document.getElementById('profile-card-program'),
    profCardSchool: document.getElementById('profile-card-school'),
    profCardSemester: document.getElementById('profile-card-semester'),
    profCardResidence: document.getElementById('profile-card-residence'),
    profCompletionPct: document.getElementById('profile-completion-pct'),
    profCompletionFill: document.getElementById('profile-completion-fill'),
    profCompletionText: document.getElementById('profile-completion-text'),
    btnTriggerEditFromComp: document.getElementById('btn-trigger-edit-from-completion'),
    profStatOnboarding: document.getElementById('prof-stat-onboarding'),
    profStatSearches: document.getElementById('prof-stat-searches'),
    profStatServices: document.getElementById('prof-stat-services'),
    profStatWaypoints: document.getElementById('prof-stat-waypoints'),
    btnToggleEditMode: document.getElementById('btn-toggle-edit-mode'),
    profileEditCard: document.getElementById('profile-edit-card'),
    profileEditForm: document.getElementById('profile-edit-form'),
    profAvatarPicker: document.getElementById('prof-avatar-picker'),
    inputProfName: document.getElementById('input-prof-name'),
    inputProfReg: document.getElementById('input-prof-reg'),
    inputProfProgram: document.getElementById('input-prof-program'),
    inputProfSchool: document.getElementById('input-prof-school'),
    inputProfSemester: document.getElementById('input-prof-semester'),
    profHostelFields: document.getElementById('prof-hostel-fields'),
    inputProfHostelBlock: document.getElementById('input-prof-hostel-block'),
    inputProfHostelRoom: document.getElementById('input-prof-hostel-room'),
    profDayScholarFields: document.getElementById('prof-day-scholar-fields'),
    inputProfBusRoute: document.getElementById('input-prof-bus-route'),
    inputProfEmail: document.getElementById('input-prof-email'),
    inputProfPhone: document.getElementById('input-prof-phone'),
    inputProfEmergency: document.getElementById('input-prof-emergency'),
    btnCancelEditProfile: document.getElementById('btn-cancel-edit-profile'),
    btnSaveProfile: document.getElementById('btn-save-profile'),
    prefAccentBtns: document.querySelectorAll('#pref-accent-picker .accent-btn'),
    prefOledMode: document.getElementById('pref-oled-mode'),
    prefHighContrast: document.getElementById('pref-high-contrast'),
    prefNavModeItems: document.querySelectorAll('#pref-nav-modes .pref-nav-mode-item'),
    prefNotifSchedule: document.getElementById('pref-notif-schedule'),
    prefNotifShuttle: document.getElementById('pref-notif-shuttle'),
    prefNotifOnboarding: document.getElementById('pref-notif-onboarding'),
    prefNotifEmergency: document.getElementById('pref-notif-emergency'),
    prefWidgetOnboarding: document.getElementById('pref-widget-onboarding'),
    prefWidgetClass: document.getElementById('pref-widget-class'),
    prefWidgetHelp: document.getElementById('pref-widget-help'),
    prefLanguageSelect: document.getElementById('pref-language-select'),
    profDemoPassForm: document.getElementById('prof-demo-pass-form'),
    inputCurrPass: document.getElementById('input-curr-pass'),
    inputNewPass: document.getElementById('input-new-pass'),
    inputConfirmPass: document.getElementById('input-confirm-pass'),
    btnDemoChangePass: document.getElementById('btn-demo-change-pass'),
    btnOpenTermsModal: document.getElementById('btn-open-terms-modal'),
    btnOpenAboutModal: document.getElementById('btn-open-about-modal'),
    btnOpenLogoutModal: document.getElementById('btn-open-logout-modal'),
    modalLogoutConfirm: document.getElementById('modal-logout-confirm'),
    btnConfirmLogout: document.getElementById('btn-confirm-logout'),
    modalAboutNavkit: document.getElementById('modal-about-navkit'),
    modalTermsNavkit: document.getElementById('modal-terms-navkit'),

    // Notifications & Campus Announcements Module (MODULE: NOTIFICATIONS & ANNOUNCEMENTS)
    notifBackBtn: document.getElementById('notif-back-btn'),
    btnNotifMarkAllRead: document.getElementById('btn-notif-mark-all-read'),
    btnNotifOpenSettings: document.getElementById('btn-notif-open-settings'),
    btnNotifOpenClearModal: document.getElementById('btn-notif-open-clear-modal'),
    segNotifsStream: document.getElementById('seg-notifs-stream'),
    segAnnouncementsFeed: document.getElementById('seg-announcements-feed'),
    segUnreadPill: document.getElementById('seg-unread-pill'),
    panelNotifsStream: document.getElementById('panel-notifs-stream'),
    panelAnnouncementsFeed: document.getElementById('panel-announcements-feed'),
    notifSearchInput: document.getElementById('notif-search-input'),
    notifSearchClear: document.getElementById('notif-search-clear'),
    notifStatusAll: document.getElementById('notif-status-all'),
    notifStatusUnread: document.getElementById('notif-status-unread'),
    notifStatusRead: document.getElementById('notif-status-read'),
    notifCountAll: document.getElementById('notif-count-all'),
    notifCountUnread: document.getElementById('notif-count-unread'),
    notifCountRead: document.getElementById('notif-count-read'),
    notifCategoryPills: document.getElementById('notif-category-pills'),
    notifOnboardingBanner: document.getElementById('notif-onboarding-banner'),
    notifOnbDayLabel: document.getElementById('notif-onb-day-label'),
    notifOnbTitle: document.getElementById('notif-onb-title'),
    notifOnbSub: document.getElementById('notif-onb-sub'),
    notifOnbBarFill: document.getElementById('notif-onb-bar-fill'),
    notifOnbPctText: document.getElementById('notif-onb-pct-text'),
    btnNotifGoOnboarding: document.getElementById('btn-notif-go-onboarding'),
    notifGroupTodayWrap: document.getElementById('notif-group-today-wrap'),
    notifTodayCountBadge: document.getElementById('notif-today-count-badge'),
    notifListToday: document.getElementById('notif-list-today'),
    notifGroupEarlierWrap: document.getElementById('notif-group-earlier-wrap'),
    notifEarlierCountBadge: document.getElementById('notif-earlier-count-badge'),
    notifListEarlier: document.getElementById('notif-list-earlier'),
    notifEmptyState: document.getElementById('notif-empty-state'),
    btnNotifResetFilters: document.getElementById('btn-notif-reset-filters'),
    announcementsListContainer: document.getElementById('announcements-list-container'),
    modalNotifDetail: document.getElementById('modal-notif-detail'),
    modalNotifCatBadge: document.getElementById('modal-notif-cat-badge'),
    modalNotifPrioBadge: document.getElementById('modal-notif-prio-badge'),
    modalNotifDetailTitle: document.getElementById('modal-notif-detail-title'),
    modalNotifTime: document.getElementById('modal-notif-time'),
    modalNotifSender: document.getElementById('modal-notif-sender'),
    modalNotifBodyText: document.getElementById('modal-notif-body-text'),
    btnNotifToggleRead: document.getElementById('btn-notif-toggle-read'),
    btnNotifDeleteSingle: document.getElementById('btn-notif-delete-single'),
    btnNotifDetailAction: document.getElementById('btn-notif-detail-action'),
    modalAnnouncementDetail: document.getElementById('modal-announcement-detail'),
    modalAnnTitle: document.getElementById('modal-ann-title'),
    modalAnnDept: document.getElementById('modal-ann-dept'),
    modalAnnDate: document.getElementById('modal-ann-date'),
    modalAnnBannerWrap: document.getElementById('modal-ann-banner-wrap'),
    modalAnnBannerImg: document.getElementById('modal-ann-banner-img'),
    modalAnnBodyContent: document.getElementById('modal-ann-body-content'),
    modalClearNotifsConfirm: document.getElementById('modal-clear-notifs-confirm'),
    btnConfirmClearHistory: document.getElementById('btn-confirm-clear-history'),
    modalNotifSettings: document.getElementById('modal-notif-settings'),
    prefNotifAcademicToggle: document.getElementById('pref-notif-academic-toggle'),
    prefNotifOnboardingToggle: document.getElementById('pref-notif-onboarding-toggle'),
    prefNotifAnnouncementsToggle: document.getElementById('pref-notif-announcements-toggle'),
    prefNotifGeneralToggle: document.getElementById('pref-notif-general-toggle'),
    prefNotifPulseToggle: document.getElementById('pref-notif-pulse-toggle'),
    btnResetNotifSettings: document.getElementById('btn-reset-notif-settings'),
    btnSaveNotifSettings: document.getElementById('btn-save-notif-settings'),
    btnLogout: document.getElementById('btn-logout'),
    accentBtns: document.querySelectorAll('.accent-btn'),
    offlineCacheToggle: document.getElementById('offline-cache-toggle'),
    btnAboutApp: document.getElementById('btn-about-app'),

    // Modals
    modalRouteNav: document.getElementById('modal-route-navigator'),
    routeStartSelect: document.getElementById('route-start-select'),
    routeEndSelect: document.getElementById('route-end-select'),
    btnReverseRoute: document.getElementById('btn-reverse-route'),
    routeMetricTime: document.getElementById('route-metric-time'),
    routeMetricDist: document.getElementById('route-metric-dist'),
    routeMetricShuttle: document.getElementById('route-metric-shuttle'),
    routeStepsContainer: document.getElementById('route-steps-container'),
    btnStartLiveNav: document.getElementById('btn-start-live-navigation'),

    modalNotif: document.getElementById('modal-notifications'),
    btnMarkAllRead: document.getElementById('btn-mark-all-read'),

    modalSos: document.getElementById('modal-sos-desk'),
    btnSosCalls: document.querySelectorAll('.btn-sos-call'),

    modalBlockDetail: document.getElementById('modal-block-detail'),
    modalBlockTitle: document.getElementById('modal-block-title'),
    blockModalBadge: document.getElementById('block-modal-badge'),
    blockModalContent: document.getElementById('block-modal-body-content'),
    btnModalRouteHere: document.getElementById('btn-modal-route-here'),

    // Classroom Finder & Decoder Elements
    cfSearchInput: document.getElementById('cf-search-input'),
    cfClearBtn: document.getElementById('cf-clear-btn'),
    cfDecodeBtn: document.getElementById('cf-decode-btn'),
    cfBackBtn: document.getElementById('cf-back-btn'),
    cfQuickResetBtn: document.getElementById('cf-quick-reset-btn'),
    cfSuggestionChips: document.querySelectorAll('#cf-suggestion-chips .cf-chip'),
    cfRecentTagsContainer: document.getElementById('cf-recent-tags-container'),
    cfClearRecentBtn: document.getElementById('cf-clear-recent-btn'),
    cfDecoderCard: document.getElementById('cf-decoder-card'),
    decoderCurrentCode: document.getElementById('decoder-current-code'),
    decodeSegBlock: document.getElementById('decode-seg-block'),
    decodeSegBlockName: document.getElementById('decode-seg-block-name'),
    decodeSegFloor: document.getElementById('decode-seg-floor'),
    decodeSegFloorName: document.getElementById('decode-seg-floor-name'),
    decodeSegRoom: document.getElementById('decode-seg-room'),
    decodeSegRoomName: document.getElementById('decode-seg-room-name'),
    decodeExplanationText: document.getElementById('decode-explanation-text'),
    cfCardsContainer: document.getElementById('cf-cards-container'),
    cfResultsCountText: document.getElementById('cf-results-count-text'),
    cfLoadingState: document.getElementById('cf-loading-state'),
    cfErrorState: document.getElementById('cf-error-state'),
    cfErrorMsg: document.getElementById('cf-error-msg'),
    cfTrySampleBtn: document.getElementById('cf-try-sample-btn'),
    cfEmptyState: document.getElementById('cf-empty-state'),
    modalClassroomDetail: document.getElementById('modal-classroom-detail'),
    cfDetailModalTitle: document.getElementById('cf-detail-modal-title'),
    cfDetailBadge: document.getElementById('cf-detail-badge'),
    cfDetailModalBody: document.getElementById('cf-detail-modal-body'),
    btnCfModalNavigate: document.getElementById('btn-cf-modal-navigate'),
    btnExploreOpenCf: document.getElementById('btn-explore-open-cf'),

    // Toast Container & Desktop Frame
    toastContainer: document.getElementById('toast-container'),
    toggleDeviceFrameBtn: document.getElementById('toggle-device-frame-btn'),
    frameToggleLabel: document.getElementById('frame-toggle-label')
  };

  let activeSelectedBlock = null;

  // =========================================================================
  // 4. TOAST NOTIFICATION SYSTEM
  // =========================================================================
  function escapeHtml(str) {
    if (typeof str !== 'string') return String(str || '');
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showToast(message, type = 'info', duration = 3200) {
    if (!DOM.toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconSvg = '';
    if (type === 'success') {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    } else if (type === 'error') {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>';
    } else {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f2fe" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
    }

    toast.innerHTML = `
      ${iconSvg}
      <span style="flex:1;">${message}</span>
    `;

    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, duration);
  }

  function showToastWithAction(message, actionLabel, onAction, type = 'success', duration = 4500) {
    if (!DOM.toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>';

    toast.innerHTML = `
      ${iconSvg}
      <span style="flex:1; font-size:0.8rem;">${message}</span>
      <button type="button" class="btn-toast-action" style="background:rgba(255,255,255,0.18); border:1px solid rgba(255,255,255,0.3); border-radius:4px; padding:3px 8px; color:#fff; font-weight:700; font-size:0.72rem; cursor:pointer; margin-left:6px;">${actionLabel}</button>
    `;

    const actionBtn = toast.querySelector('.btn-toast-action');
    if (actionBtn) {
      actionBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toast.remove();
        if (typeof onAction === 'function') onAction();
      });
    }

    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, duration);
  }

  // =========================================================================
  // 5. SCREEN SWITCHER & NAVIGATION
  // =========================================================================
  function switchScreen(screenId) {
    const screens = [DOM.splashScreen, DOM.loginScreen, DOM.dashboardScreen];
    screens.forEach(screen => {
      if (!screen) return;
      if (screen.id === screenId) {
        screen.classList.add('active');
        screen.style.display = 'flex';
      } else {
        screen.classList.remove('active');
        screen.style.display = 'none';
      }
    });
    state.currentScreen = screenId;
    if (screenId === 'dashboard-screen' && typeof OnboardingModule !== 'undefined') {
      OnboardingModule.renderAll();
    }
  }

  function switchTab(tabId) {
    if (state.currentTab !== tabId && state.currentTab !== 'tab-classroom-finder' && state.currentTab !== 'tab-onboarding' && state.currentTab !== 'tab-help-centre' && state.currentTab !== 'tab-profile' && state.currentTab !== 'tab-notifications') {
      state.previousTab = state.currentTab;
    }

    DOM.tabPanes.forEach(pane => {
      if (pane.id === tabId) {
        pane.classList.add('active');
      } else {
        pane.classList.remove('active');
      }
    });

    // Ensure map resizes smoothly and body class tracks Campus Navigator tab
    const isNavTab = (tabId === 'tab-campus-navigator');
    document.body.classList.toggle('cn-tab-active', isNavTab);
    if (isNavTab && typeof CampusNavigatorModule !== 'undefined' && CampusNavigatorModule.map) {
      const resizeAndCenter = () => {
        if (!CampusNavigatorModule.map) return;
        CampusNavigatorModule.map.resize();
        if (!CampusNavigatorModule._hasUserInteractedWithMap) {
          CampusNavigatorModule.map.jumpTo({
            center: [75.7042, 31.2534],
            zoom: 15.05,
            pitch: 15,
            bearing: 0
          });
        }
      };
      setTimeout(resizeAndCenter, 50);
      setTimeout(resizeAndCenter, 220);
      setTimeout(() => { if (CampusNavigatorModule.map) CampusNavigatorModule.map.resize(); }, 500);
    }

    DOM.bottomNavBtns.forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (DOM.sidebarNavBtns) {
      DOM.sidebarNavBtns.forEach(btn => {
        if (btn.getAttribute('data-tab') === tabId) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }

    if (tabId === 'tab-home' && typeof IntegratedAppModule !== 'undefined' && typeof IntegratedAppModule.renderDashboardSuite === 'function') {
      CampusNavigatorModule,
    IntegratedAppModule.renderDashboardSuite();
    }

    if (tabId === 'tab-campus-navigator' && typeof CampusNavigatorModule !== 'undefined') {
      CampusNavigatorModule.renderBuildings();
      if (!CampusNavigatorModule.activeRouteGeoJson) {
        CampusNavigatorModule.calculateRoute(false);
      }
      if (CampusNavigatorModule.map) {
        setTimeout(() => CampusNavigatorModule.map.resize(), 120);
      }
    }

    state.currentTab = tabId;
    if (DOM.mainScroll) {
      DOM.mainScroll.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Auto-initialize classroom finder view if needed
    if (tabId === 'tab-classroom-finder') {
      if (DOM.cfSearchInput && (!DOM.cfSearchInput.value || DOM.cfSearchInput.value.trim() === '')) {
        runClassroomSearch('34-402', true);
      }
    }

    // Auto-render onboarding assistant view if needed
    if (tabId === 'tab-onboarding' && typeof OnboardingModule !== 'undefined') {
      OnboardingModule.renderAll();
    }

    // Auto-render help centre view if needed
    if (tabId === 'tab-help-centre' && typeof HelpCentreModule !== 'undefined') {
      HelpCentreModule.renderAll();
    }

    // Auto-render profile & settings view if needed
    if (tabId === 'tab-profile' && typeof ProfileModule !== 'undefined') {
      ProfileModule.renderAll();
    }

    // Auto-render notifications & announcements view if needed
    if (tabId === 'tab-notifications' && typeof NotificationModule !== 'undefined') {
      NotificationModule.renderAll();
    }
  }

  // =========================================================================
  // 6. SPLASH SCREEN PROGRESS SIMULATOR
  // =========================================================================
  function initSplashScreen() {
    let progress = 0;
    const stages = [
      { at: 15, text: 'Synchronizing Campus Satellite Grid...' },
      { at: 40, text: 'Connecting to Phagwara Node-26...' },
      { at: 70, text: 'Indexing Indoor Corridors & Block Beacons...' },
      { at: 92, text: 'Calibrating Spatial Vector Blueprints...' },
      { at: 100, text: 'Spatial Grid Ready • Launching...' }
    ];

    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 6;
      if (progress > 100) progress = 100;

      if (DOM.splashProgress) DOM.splashProgress.style.width = `${progress}%`;
      if (DOM.splashPercent) DOM.splashPercent.textContent = `${progress}%`;

      const currentStage = stages.find(s => progress <= s.at) || stages[stages.length - 1];
      if (DOM.splashStatusText && currentStage) {
        DOM.splashStatusText.textContent = currentStage.text;
      }

      if (progress >= 100) {
        clearInterval(interval);
        if (state.currentScreen === 'splash-screen') {
          setTimeout(() => {
            switchScreen('login-screen');
            showToast('Welcome to LPU NavKit! Please sign in or use Quick Demo.', 'info');
          }, 500);
        }
      }
    }, 120);

    // Skip Button Event
    if (DOM.splashSkipBtn) {
      DOM.splashSkipBtn.addEventListener('click', () => {
        clearInterval(interval);
        switchScreen('login-screen');
        showToast('Telemetry initialization bypassed.', 'info');
      });
    }
  }

  // =========================================================================
  // 7. LOGIN SCREEN CONTROLLER & VALIDATION
  // =========================================================================
  function initLogin() {
    // Quick Demo Autofill button
    if (DOM.quickDemoFillBtn) {
      DOM.quickDemoFillBtn.addEventListener('click', () => {
        if (DOM.regInput) DOM.regInput.value = '12214589';
        if (DOM.passwordInput) DOM.passwordInput.value = 'pass123';
        if (DOM.regError) DOM.regError.textContent = '';
        if (DOM.passError) DOM.passError.textContent = '';
        showToast('Demo Credentials populated (Reg: 12214589)', 'success');
      });
    }

    // Role switcher
    DOM.roleButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        DOM.roleButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const role = btn.getAttribute('data-role');
        state.currentUser.role = role;
        if (role === 'faculty') {
          if (DOM.regInput) DOM.regInput.placeholder = 'e.g. 24890 (Employee ID)';
          showToast('Switched to Faculty Portal access mode.', 'info');
        } else {
          if (DOM.regInput) DOM.regInput.placeholder = 'e.g. 12214589';
        }
      });
    });

    // Password visibility toggle
    if (DOM.togglePassBtn && DOM.passwordInput) {
      DOM.togglePassBtn.addEventListener('click', () => {
        const isPassword = DOM.passwordInput.type === 'password';
        DOM.passwordInput.type = isPassword ? 'text' : 'password';
        DOM.togglePassBtn.innerHTML = isPassword
          ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>'
          : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
      });
    }

    // Forgot password hint
    if (DOM.forgotPasswordLink) {
      DOM.forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Demo Environment: Use Reg: 12214589 and Pass: pass123', 'info');
      });
    }

    // Login Form Submit
    if (DOM.loginForm) {
      DOM.loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        const regVal = DOM.regInput ? DOM.regInput.value.trim() : '';
        const passVal = DOM.passwordInput ? DOM.passwordInput.value.trim() : '';

        // Validation
        if (!regVal) {
          if (DOM.regError) DOM.regError.textContent = 'Please enter your Registration Number';
          isValid = false;
        } else if (regVal.length < 5) {
          if (DOM.regError) DOM.regError.textContent = 'Registration Number must be at least 5 characters';
          isValid = false;
        } else {
          if (DOM.regError) DOM.regError.textContent = '';
        }

        if (!passVal) {
          if (DOM.passError) DOM.passError.textContent = 'Please enter your password';
          isValid = false;
        } else if (passVal.length < 4) {
          if (DOM.passError) DOM.passError.textContent = 'Password must be at least 4 characters';
          isValid = false;
        } else {
          if (DOM.passError) DOM.passError.textContent = '';
        }

        if (!isValid) return;

        // Visual loading state
        const btnText = DOM.loginSubmitBtn.querySelector('.btn-text');
        const btnIcon = DOM.loginSubmitBtn.querySelector('.btn-icon');
        const btnSpinner = DOM.loginSubmitBtn.querySelector('.btn-spinner');

        if (btnText) btnText.textContent = 'Verifying Matrix Credentials...';
        if (btnIcon) btnIcon.classList.add('hidden');
        if (btnSpinner) btnSpinner.classList.remove('hidden');
        DOM.loginSubmitBtn.disabled = true;

        setTimeout(() => {
          // Reset button
          if (btnText) btnText.textContent = 'Authenticate & Enter';
          if (btnIcon) btnIcon.classList.remove('hidden');
          if (btnSpinner) btnSpinner.classList.add('hidden');
          DOM.loginSubmitBtn.disabled = false;

          // Transition to Dashboard
          state.currentUser.regNumber = regVal;
          if (DOM.displayUserName) {
            DOM.displayUserName.textContent = state.currentUser.role === 'faculty' ? 'Prof. Vikram S.' : 'Aarav Sharma';
          }
          switchScreen('dashboard-screen');
          showToast(`Welcome, ${state.currentUser.role === 'faculty' ? 'Prof. Vikram' : 'Aarav'}! Campus Grid Synchronized.`, 'success');
        }, 700);
      });
    }
  }

  // =========================================================================
  // 8. LIVE CLOCK & GREETINGS CONTROLLER
  // =========================================================================
  function updateLiveClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;

    const timeString = `${hours}:${minutes} ${ampm}`;
    if (DOM.campusLiveClock) {
      DOM.campusLiveClock.textContent = timeString;
    }

    // Dynamic greeting based on time of day
    const hour24 = now.getHours();
    let greeting = 'Good Morning,';
    if (hour24 >= 12 && hour24 < 17) {
      greeting = 'Good Afternoon,';
    } else if (hour24 >= 17) {
      greeting = 'Good Evening,';
    }
    if (DOM.greetingText) {
      DOM.greetingText.textContent = greeting;
    }
  }

  // =========================================================================
  // 9. GLOBAL SEARCH SYSTEM MODULE
  // =========================================================================
  const GlobalSearchModule = {
    STORAGE_KEY: 'lpu_navkit_search_history_v1',
    recentSearches: [],
    activeCategory: 'all',
    sortBy: 'relevance',
    activeQuery: '',
    debounceTimer: null,
    searchIndex: [],

    init: function() {
      this.loadRecentSearches();
      this.buildIndex();
      this.bindEvents();
    },

    loadRecentSearches: function() {
      try {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved) {
          this.recentSearches = JSON.parse(saved);
        } else {
          this.recentSearches = ['34-402', 'Block 34', 'Central Library', 'Wi-Fi Setup'];
        }
      } catch (e) {
        console.warn('Could not parse search history:', e);
        this.recentSearches = ['34-402', 'Block 34', 'Central Library', 'Wi-Fi Setup'];
      }
      this.renderRecentSearches();
    },

    saveRecentSearch: function(query) {
      if (!query || query.trim().length < 2) return;
      const clean = query.trim();
      this.recentSearches = [clean, ...this.recentSearches.filter(q => q.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.recentSearches));
      } catch (e) {
        console.warn('Could not persist search history:', e);
      }
      this.renderRecentSearches();
    },

    removeRecentSearch: function(query) {
      this.recentSearches = this.recentSearches.filter(q => q !== query);
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.recentSearches));
      } catch (e) {}
      this.renderRecentSearches();
      showToast(`Removed "${query}" from search history.`, 'info');
    },

    clearAllRecentSearches: function() {
      this.recentSearches = [];
      try {
        localStorage.removeItem(this.STORAGE_KEY);
      } catch (e) {}
      this.renderRecentSearches();
      showToast('Search history cleared.', 'info');
    },

    renderRecentSearches: function() {
      if (typeof IntegratedAppModule !== 'undefined' && typeof IntegratedAppModule.renderRecentSearchesBar === 'function') {
        IntegratedAppModule.renderRecentSearchesBar();
      }
      const container = DOM.searchRecentChipsContainer;
      if (!container) return;

      if (this.recentSearches.length === 0) {
        container.innerHTML = '<span style="font-size:0.7rem; color:var(--text-dim); padding:4px 0;">No recent searches in local session.</span>';
        return;
      }

      container.innerHTML = this.recentSearches.map(q => `
        <span class="search-recent-chip" data-search-recent="${q}">
          <span class="recent-text">${q}</span>
          <button type="button" class="btn-remove-recent-chip" data-remove-recent="${q}" title="Remove search">✕</button>
        </span>
      `).join('');
    },

    buildIndex: function() {
      const index = [];

      // 1. CLASSROOMS (Feature 2)
      if (typeof DEMO_CAMPUS_DATA !== 'undefined' && Array.isArray(DEMO_CAMPUS_DATA.sampleRooms)) {
        DEMO_CAMPUS_DATA.sampleRooms.forEach(r => {
          index.push({
            id: `room-${r.code}`,
            title: `Block ${r.block}, Room ${r.floor}${r.room || '02'} (${r.code})`,
            subTitle: `${r.name} • Floor ${r.floor}, ${r.wing || 'Wing B'} (${r.type})`,
            category: 'classroom',
            categoryLabel: 'Classrooms',
            catClass: 'cat-classroom',
            icon: '🚪',
            targetModule: 'classroom',
            targetParam: r.code,
            actionLabel: `Decode Room ${r.code}`,
            keywords: `${r.code} room ${r.code} block ${r.block} ${r.name} ${r.type}`.toLowerCase()
          });
        });
      }

      // Default sample classrooms fallback
      const defaultRooms = [
        { code: '34-402', block: '34', floor: 4, name: 'CSE316 Operating Systems Lab' },
        { code: '34-304', block: '34', floor: 3, name: 'INT219 Front-End Web Architecture' },
        { code: '38-205', block: '38', floor: 2, name: 'Software Engineering Lecture Hall' },
        { code: '36-101', block: '36', floor: 1, name: 'Digital Electronics Laboratory' },
        { code: 'LIB-301', block: '25', floor: 3, name: 'Central Library Silent Digital Bay' }
      ];
      defaultRooms.forEach(r => {
        if (!index.some(i => i.targetParam === r.code)) {
          index.push({
            id: `room-${r.code}`,
            title: `Block ${r.block}, Room ${r.code.split('-')[1] || '402'} (${r.code})`,
            subTitle: `${r.name} • Floor ${r.floor}, Block ${r.block}`,
            category: 'classroom',
            categoryLabel: 'Classrooms',
            catClass: 'cat-classroom',
            icon: '🚪',
            targetModule: 'classroom',
            targetParam: r.code,
            actionLabel: `Decode Room ${r.code}`,
            keywords: `${r.code} room ${r.code} block ${r.block} ${r.name}`.toLowerCase()
          });
        }
      });

      // 2. BUILDINGS (Feature 2) - All 51 Official Campus Buildings + Landmarks
      const bldgsList = (typeof LPU_CAMPUS_BUILDINGS !== 'undefined' && Array.isArray(LPU_CAMPUS_BUILDINGS) && LPU_CAMPUS_BUILDINGS.length > 0)
        ? LPU_CAMPUS_BUILDINGS
        : ((typeof DEMO_CAMPUS_DATA !== 'undefined' && Array.isArray(DEMO_CAMPUS_DATA.blocks)) ? DEMO_CAMPUS_DATA.blocks : []);

      bldgsList.forEach(b => {
        const blkNum = b.blockNumber !== undefined ? b.blockNumber : (b.shortCode || (b.code ? b.code.replace(/\D/g, '') : ''));
        const blkCode = b.code || (blkNum ? `Block ${blkNum}` : b.id);
        const bName = b.officialLpuTitle || b.name || '';
        const bTag = b.tag || '';
        const bDesc = b.description || '';
        const bCat = b.originalCategory || b.category || 'Academic Block';
        const bShort = b.shortCode || (blkNum ? String(blkNum).padStart(2, '0') : '');

        let aliases = [];
        if (blkNum) {
          aliases.push(`block ${blkNum}`);
          aliases.push(`block ${bShort}`);
          aliases.push(`block-${blkNum}`);
          aliases.push(String(blkNum));
        }
        if (bTag) aliases.push(bTag.toLowerCase());
        if (b.pinBadge) aliases.push(`pin ${b.pinBadge}`);
        if (b.id) aliases.push(b.id.toLowerCase());

        index.push({
          id: `block-${b.id || blkNum}`,
          title: `${bName} (${blkCode})`,
          subTitle: `${bCat} • ${bTag || 'Campus Building'}`,
          category: 'building',
          categoryLabel: 'Buildings',
          catClass: 'cat-building',
          icon: '🏛️',
          targetModule: 'building',
          targetParam: b.id || blkCode,
          actionLabel: 'Locate on Map',
          blockNumber: blkNum,
          code: blkCode,
          shortCode: bShort,
          officialName: bName,
          keywords: `${bName} ${blkCode} ${aliases.join(' ')} ${bDesc} ${bCat}`.toLowerCase()
        });
      });

      // 3. CAMPUS FACILITIES (Feature 2)
      if (typeof DEMO_CAMPUS_DATA !== 'undefined' && Array.isArray(DEMO_CAMPUS_DATA.directory)) {
        DEMO_CAMPUS_DATA.directory.forEach(d => {
          index.push({
            id: `fac-${d.id}`,
            title: d.name,
            subTitle: `${d.category || 'Facility'} • ${d.block || 'Campus Hub'}`,
            category: 'facility',
            categoryLabel: 'Facilities',
            catClass: 'cat-facility',
            icon: '📍',
            targetModule: 'facility',
            targetParam: d.name,
            actionLabel: 'Map Route',
            keywords: `${d.name} ${d.category} ${d.block} ${d.desc || ''}`.toLowerCase()
          });
        });
      }

      // Add landmarks
      const landmarks = [
        { name: 'Central Library', sub: 'Blocks 25-28 • 24/7 Digital Hub, Silent Reading Bays', cat: 'facility', icon: '📚' },
        { name: 'Baldev Raj Mittal Unipolis', sub: 'Grand Cultural Amphitheatre & Convention Arena', cat: 'facility', icon: '🏛️' },
        { name: 'Uni-Hospital 24/7 Emergency', sub: 'Central Healthcare, Diagnostics, First Aid & Pharmacy', cat: 'facility', icon: '🩺' },
        { name: 'Main Gate 1 Security Plaza', sub: 'Primary Campus Entrance, Visitor Pass & Transit Stop', cat: 'facility', icon: '🚪' },
        { name: 'Uni-Mall Food Court', sub: 'Central Retail Plaza, Multi-Cuisine Dining & Courier Bays', cat: 'facility', icon: '🍽️' },
        { name: 'Shuttle S-1 Station', sub: 'Gate 1 ⇄ Uni-Mall ⇄ Block 34 Transit Loop', cat: 'facility', icon: '🚌' }
      ];
      landmarks.forEach(l => {
        if (!index.some(i => i.title.toLowerCase() === l.name.toLowerCase())) {
          index.push({
            id: `landmark-${l.name.replace(/\s+/g, '-').toLowerCase()}`,
            title: l.name,
            subTitle: l.sub,
            category: 'facility',
            categoryLabel: 'Facilities',
            catClass: 'cat-facility',
            icon: l.icon,
            targetModule: 'facility',
            targetParam: l.name,
            actionLabel: 'Route Here',
            keywords: `${l.name} ${l.sub}`.toLowerCase()
          });
        }
      });

      // 4. ONBOARDING TASKS (Feature 2)
      if (typeof OnboardingModule !== 'undefined' && Array.isArray(OnboardingModule.tasks)) {
        OnboardingModule.tasks.forEach(t => {
          index.push({
            id: `task-${t.id}`,
            title: t.title,
            subTitle: `First 15 Days • Day ${t.day} • ${t.category} (${t.priority} Priority)`,
            category: 'task',
            categoryLabel: 'Onboarding',
            catClass: 'cat-task',
            icon: '🚀',
            targetModule: 'task',
            targetParam: t.id,
            actionLabel: `Open Day ${t.day} Task`,
            keywords: `${t.title} ${t.desc || ''} day ${t.day} ${t.category} onboarding orientation`.toLowerCase(),
            metadata: { day: t.day, taskId: t.id }
          });
        });
      }

      // 5. STUDENT SUPPORT SERVICES (Feature 2)
      if (typeof SUPPORT_SERVICES !== 'undefined' && Array.isArray(SUPPORT_SERVICES)) {
        SUPPORT_SERVICES.forEach(s => {
          index.push({
            id: `support-${s.id}`,
            title: s.name,
            subTitle: `${s.desc} • ${s.building || 'Campus Support'}`,
            category: 'support',
            categoryLabel: 'Support Services',
            catClass: 'cat-support',
            icon: '🤝',
            targetModule: 'support',
            targetParam: s.id,
            actionLabel: 'View Service Desk',
            keywords: `${s.name} ${s.desc} ${s.building || ''} ${(s.tags || []).join(' ')}`.toLowerCase(),
            metadata: { service: s }
          });
        });
      }

      // 6. CAMPUS ANNOUNCEMENTS (Feature 2)
      if (typeof CAMPUS_ANNOUNCEMENTS !== 'undefined' && Array.isArray(CAMPUS_ANNOUNCEMENTS)) {
        CAMPUS_ANNOUNCEMENTS.forEach(a => {
          index.push({
            id: `ann-${a.id}`,
            title: a.title,
            subTitle: `${a.department} • ${a.category} (${a.priority})`,
            category: 'announcement',
            categoryLabel: 'Announcements',
            catClass: 'cat-announcement',
            icon: '📢',
            targetModule: 'announcement',
            targetParam: a.id,
            actionLabel: 'Read Broadcast',
            keywords: `${a.title} ${a.excerpt} ${a.department} ${a.category}`.toLowerCase(),
            metadata: { annId: a.id }
          });
        });
      }

      // 7. FREQUENTLY ASKED QUESTIONS (Feature 2)
      if (typeof SUPPORT_FAQS !== 'undefined' && Array.isArray(SUPPORT_FAQS)) {
        SUPPORT_FAQS.forEach(f => {
          index.push({
            id: `faq-${f.id}`,
            title: f.question,
            subTitle: `${f.answer.substring(0, 85)}... • FAQ Guidance`,
            category: 'faq',
            categoryLabel: 'FAQs',
            catClass: 'cat-faq',
            icon: '❓',
            targetModule: 'faq',
            targetParam: f.id,
            actionLabel: 'View Answer',
            keywords: `${f.question} ${f.answer} faq help question`.toLowerCase(),
            metadata: { faqId: f.id }
          });
        });
      }

      this.searchIndex = index;
    },

    levenshtein: function(a, b) {
      if (a.length === 0) return b.length;
      if (b.length === 0) return a.length;
      const matrix = [];
      for (let i = 0; i <= b.length; i++) matrix[i] = [i];
      for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

      for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
          if (b.charAt(i - 1) === a.charAt(j - 1)) {
            matrix[i][j] = matrix[i - 1][j - 1];
          } else {
            matrix[i][j] = Math.min(
              matrix[i - 1][j - 1] + 1,
              matrix[i][j - 1] + 1,
              matrix[i - 1][j] + 1
            );
          }
        }
      }
      return matrix[b.length][a.length];
    },

    handleSearch: function(rawQuery) {
      if (!rawQuery) return [];
      const clean = String(rawQuery).trim();
      this.activeQuery = clean;
      if (DOM.searchInput) {
        DOM.searchInput.value = clean;
        if (DOM.searchClearBtn) DOM.searchClearBtn.classList.remove('hidden');
      }
      const res = this.search(clean, this.activeCategory, this.sortBy);
      this.renderResults(res, clean);
      return res;
    },

    search: function(rawQuery, category, sortBy) {
      const q = (rawQuery || '').trim().toLowerCase();
      if (!q) return [];

      const catFilter = category || this.activeCategory || 'all';
      const sort = sortBy || this.sortBy || 'relevance';

      // Dynamic room pattern matching: e.g. "34-402" or "34 402" or "34402"
      const normalizedQuery = q.replace(/\s+/g, '-').replace(/^room-?/i, '');
      const roomMatch = normalizedQuery.match(/^(\d{1,2})-(\d{3})$/);
      let dynamicRoomItem = null;
      if (roomMatch) {
        const blk = roomMatch[1];
        const rm = roomMatch[2];
        const code = `${blk}-${rm}`;
        if (!this.searchIndex.some(i => i.targetParam === code)) {
          dynamicRoomItem = {
            id: `dynamic-room-${code}`,
            title: `Block ${blk}, Room ${rm} (${code})`,
            subTitle: `Dynamic Room Decoder • Block ${blk}, Floor ${rm.charAt(0)}`,
            category: 'classroom',
            categoryLabel: 'Classrooms',
            catClass: 'cat-classroom',
            icon: '🚪',
            targetModule: 'classroom',
            targetParam: code,
            actionLabel: `Decode Room ${code}`,
            score: 150
          };
        }
      }

      const qTokens = q.split(/\s+/).filter(t => t.length > 0);

      const results = [];
      if (dynamicRoomItem && (catFilter === 'all' || catFilter === 'classroom')) {
        results.push(dynamicRoomItem);
      }

      this.searchIndex.forEach(item => {
        if (catFilter !== 'all' && item.category !== catFilter) {
          return;
        }

        const titleLower = item.title.toLowerCase();
        const subLower = item.subTitle.toLowerCase();
        const keywordsLower = item.keywords || '';

        let score = 0;

        // 1. Exact title match
        if (titleLower === q) {
          score += 100;
        } else if (titleLower.startsWith(q)) {
          score += 65;
        } else if (titleLower.includes(q)) {
          score += 45;
        }

        // 2. Subtitle / keywords match
        if (subLower.includes(q)) score += 25;
        if (keywordsLower.includes(q)) score += 20;

        // 3. Token-based overlap
        let tokenMatches = 0;
        qTokens.forEach(token => {
          if (titleLower.includes(token) || subLower.includes(token) || keywordsLower.includes(token)) {
            tokenMatches++;
            score += 15;
          } else if (token.length >= 4) {
            // Basic Typo-Tolerant matching (Levenshtein distance <= 2)
            const titleWords = titleLower.split(/\s+/);
            const hasFuzzy = titleWords.some(w => Math.abs(w.length - token.length) <= 2 && this.levenshtein(w, token) <= 2);
            if (hasFuzzy) {
              tokenMatches++;
              score += 12;
            }
          }
        });

        // High-precision boost for official building matches (Block number, shortcode, or building name)
        if (item.category === 'building') {
          const qTrimmed = q.replace(/^block\s*/i, '').trim();
          if (item.blockNumber && (String(item.blockNumber) === qTrimmed || item.shortCode === qTrimmed)) {
            score += 200;
          }
          if (item.code && item.code.toLowerCase() === q) {
            score += 180;
          }
          if (item.officialName && item.officialName.toLowerCase().includes(q)) {
            score += 100;
          }
        }

        if (score > 0 || (qTokens.length > 1 && tokenMatches === qTokens.length)) {
          results.push(Object.assign({}, item, { score }));
        }
      });

      // Sorting (Feature 5)
      if (sort === 'alpha') {
        results.sort((a, b) => a.title.localeCompare(b.title));
      } else {
        results.sort((a, b) => (b.score || 0) - (a.score || 0));
      }

      return results;
    },

    highlightMatch: function(text, query) {
      if (!query || query.trim().length === 0) return text;
      const cleanQ = query.trim().replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      const regex = new RegExp(`(${cleanQ})`, 'gi');
      return text.replace(regex, '<mark>$1</mark>');
    },

    renderResults: function(results, query) {
      const dropdown = DOM.searchResultsDropdown;
      const listContainer = DOM.resultsListContainer;
      if (!dropdown || !listContainer) return;

      if (!query || query.trim().length === 0) {
        // Show Recent Searches & Quick Suggestions
        if (DOM.globalSearchFiltersBar) DOM.globalSearchFiltersBar.classList.add('hidden');
        if (DOM.globalSearchMetaBar) DOM.globalSearchMetaBar.classList.add('hidden');
        if (DOM.globalSearchEmpty) DOM.globalSearchEmpty.classList.add('hidden');
        if (DOM.globalSearchLoading) DOM.globalSearchLoading.classList.add('hidden');
        listContainer.innerHTML = '';

        if (DOM.globalSearchRecentPanel) DOM.globalSearchRecentPanel.classList.remove('hidden');
        if (DOM.globalSearchSuggestionsPanel) DOM.globalSearchSuggestionsPanel.classList.remove('hidden');
        this.renderRecentSearches();
        dropdown.classList.remove('hidden');
        return;
      }

      // Hide Recent & Suggestions
      if (DOM.globalSearchRecentPanel) DOM.globalSearchRecentPanel.classList.add('hidden');
      if (DOM.globalSearchSuggestionsPanel) DOM.globalSearchSuggestionsPanel.classList.add('hidden');
      if (DOM.globalSearchLoading) DOM.globalSearchLoading.classList.add('hidden');

      // Update Filter Bar & Meta Bar
      if (DOM.globalSearchFiltersBar) DOM.globalSearchFiltersBar.classList.remove('hidden');
      if (DOM.globalSearchMetaBar) DOM.globalSearchMetaBar.classList.remove('hidden');
      if (DOM.globalSearchCountLabel) {
        DOM.globalSearchCountLabel.textContent = `Found ${results.length} match${results.length !== 1 ? 'es' : ''} for "${query}"`;
      }

      // Update Category Pill Count for 'all'
      const allPill = DOM.searchFilterPillsContainer ? DOM.searchFilterPillsContainer.querySelector('[data-search-cat="all"]') : null;
      if (allPill) allPill.textContent = `All (${results.length})`;

      if (results.length === 0) {
        listContainer.innerHTML = '';
        if (DOM.globalSearchEmpty) {
          DOM.globalSearchEmpty.classList.remove('hidden');
          if (DOM.searchEmptyQuery) DOM.searchEmptyQuery.textContent = query;
        }
        dropdown.classList.remove('hidden');
        return;
      }

      if (DOM.globalSearchEmpty) DOM.globalSearchEmpty.classList.add('hidden');

      // Render Result Cards
      listContainer.innerHTML = results.map(item => {
        const highlightedTitle = this.highlightMatch(item.title, query);
        return `
          <li class="global-search-result-card" data-search-id="${item.id}" data-target-mod="${item.targetModule}">
            <div class="result-card-left">
              <div class="result-card-icon-wrap">${item.icon}</div>
              <div class="result-card-text">
                <div class="result-card-badges-row">
                  <span class="result-card-cat-badge ${item.catClass}">${item.categoryLabel}</span>
                </div>
                <h4 class="result-card-title">${highlightedTitle}</h4>
                <p class="result-card-sub">${item.subTitle}</p>
              </div>
            </div>
            <button type="button" class="result-card-btn-action" data-nav-action="${item.id}">
              <span>${item.actionLabel}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </li>
        `;
      }).join('');

      dropdown.classList.remove('hidden');
    },

    executeNavigation: function(item) {
      if (!item) return;

      // Save to search history
      this.saveRecentSearch(item.title);

      // Hide dropdowns & modal
      if (DOM.searchResultsDropdown) DOM.searchResultsDropdown.classList.add('hidden');
      if (DOM.modalGlobalSearch) DOM.modalGlobalSearch.classList.add('hidden');

      const mod = item.targetModule;

      if (mod === 'classroom') {
        switchTab('tab-classroom-finder');
        runClassroomSearch(item.targetParam || '34-402', true);
        showToast(`Decoding classroom vector ${item.targetParam}...`, 'success');
      } else if (mod === 'building') {
        switchTab('tab-campus-navigator');
        const bldgId = item.targetParam;
        if (typeof CampusNavigatorModule !== 'undefined' && typeof CampusNavigatorModule.selectBuilding === 'function') {
          CampusNavigatorModule.selectBuilding(bldgId, true);
        } else {
          const matched = DEMO_CAMPUS_DATA.blocks.find(b => (b.code && b.code.toLowerCase() === (item.targetParam || '').toLowerCase()) || b.id === item.targetParam);
          if (matched) openBlockDetailModal(matched);
          else openRouteNavigator('01 - LIM', item.title);
        }
        showToast(`Locating ${item.title} on spatial map...`, 'info');
      } else if (mod === 'facility') {
        switchTab('tab-campus-navigator');
        openRouteNavigator('Main Gate 1', item.targetParam || item.title);
        showToast(`Mapped route to ${item.title}...`, 'info');
      } else if (mod === 'task') {
        switchTab('tab-onboarding');
        if (item.metadata && item.metadata.day && typeof OnboardingModule !== 'undefined') {
          OnboardingModule.selectDay(item.metadata.day);
        }
        showToast(`Opening Checklist Task: ${item.title}`, 'success');
      } else if (mod === 'support') {
        switchTab('tab-help-centre');
        if (item.metadata && item.metadata.service && typeof HelpCentreModule !== 'undefined') {
          HelpCentreModule.openServiceModal(item.metadata.service);
        }
        showToast(`Connecting to ${item.title}...`, 'info');
      } else if (mod === 'announcement') {
        switchTab('tab-notifications');
        if (item.metadata && item.metadata.annId && typeof NotificationModule !== 'undefined') {
          NotificationModule.openAnnouncementModal(item.metadata.annId);
        }
        showToast(`Opening Campus Broadcast: ${item.title}`, 'info');
      } else if (mod === 'faq') {
        switchTab('tab-help-centre');
        if (item.metadata && item.metadata.faqId && typeof HelpCentreModule !== 'undefined') {
          HelpCentreModule.toggleFaq(item.metadata.faqId);
          const faqEl = document.getElementById('help-faq-accordion');
          if (faqEl) faqEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        showToast(`Viewing FAQ: ${item.title}`, 'info');
      }
    },

    bindEvents: function() {
      const self = this;

      if (!DOM.searchInput) return;

      // Input Focus: show suggestions & recent searches
      DOM.searchInput.addEventListener('focus', () => {
        if (!DOM.searchInput.value || DOM.searchInput.value.trim().length === 0) {
          self.renderResults([], '');
        } else {
          const res = self.search(DOM.searchInput.value, self.activeCategory, self.sortBy);
          self.renderResults(res, DOM.searchInput.value);
        }
      });

      // Input typing with debounce
      DOM.searchInput.addEventListener('input', () => {
        const query = DOM.searchInput.value.trim();
        self.activeQuery = query;

        if (DOM.searchClearBtn) {
          if (query.length > 0) DOM.searchClearBtn.classList.remove('hidden');
          else DOM.searchClearBtn.classList.add('hidden');
        }

        if (query.length === 0) {
          self.renderResults([], '');
          return;
        }

        // Show loading indicator
        if (DOM.globalSearchLoading) DOM.globalSearchLoading.classList.remove('hidden');

        clearTimeout(self.debounceTimer);
        self.debounceTimer = setTimeout(() => {
          const res = self.search(query, self.activeCategory, self.sortBy);
          self.renderResults(res, query);
        }, 160);
      });

      // Clear button
      if (DOM.searchClearBtn) {
        DOM.searchClearBtn.addEventListener('click', () => {
          DOM.searchInput.value = '';
          self.activeQuery = '';
          DOM.searchClearBtn.classList.add('hidden');
          self.renderResults([], '');
          DOM.searchInput.focus();
        });
      }

      // Enter key submits top result or opens full modal
      DOM.searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const query = DOM.searchInput.value.trim();
          if (query.length > 0) {
            const results = self.search(query, self.activeCategory, self.sortBy);
            if (results.length > 0) {
              self.executeNavigation(results[0]);
            }
          }
        }
      });

      // Expand Full Search Modal button
      if (DOM.btnExpandFullSearch && DOM.modalGlobalSearch) {
        DOM.btnExpandFullSearch.addEventListener('click', () => {
          DOM.modalGlobalSearch.classList.remove('hidden');
          if (DOM.modalSearchInput) {
            DOM.modalSearchInput.value = DOM.searchInput.value || '';
            DOM.modalSearchInput.focus();
            const res = self.search(DOM.modalSearchInput.value, self.activeCategory, self.sortBy);
            self.renderModalSearchResults(res, DOM.modalSearchInput.value);
          }
        });
      }

      // Modal Search Input
      if (DOM.modalSearchInput) {
        DOM.modalSearchInput.addEventListener('input', (e) => {
          const query = e.target.value.trim();
          if (DOM.modalSearchClearBtn) {
            if (query.length > 0) DOM.modalSearchClearBtn.classList.remove('hidden');
            else DOM.modalSearchClearBtn.classList.add('hidden');
          }
          const res = self.search(query, self.activeCategory, self.sortBy);
          self.renderModalSearchResults(res, query);
        });

        if (DOM.modalSearchClearBtn) {
          DOM.modalSearchClearBtn.addEventListener('click', () => {
            DOM.modalSearchInput.value = '';
            DOM.modalSearchClearBtn.classList.add('hidden');
            self.renderModalSearchResults([], '');
          });
        }
      }

      // Sort Select
      if (DOM.globalSearchSortSelect) {
        DOM.globalSearchSortSelect.addEventListener('change', (e) => {
          self.sortBy = e.target.value;
          if (self.activeQuery) {
            const res = self.search(self.activeQuery, self.activeCategory, self.sortBy);
            self.renderResults(res, self.activeQuery);
          }
        });
      }

      // Category Filter Pills
      if (DOM.searchFilterPillsContainer) {
        DOM.searchFilterPillsContainer.querySelectorAll('.search-cat-pill').forEach(pill => {
          pill.addEventListener('click', () => {
            DOM.searchFilterPillsContainer.querySelectorAll('.search-cat-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            self.activeCategory = pill.getAttribute('data-search-cat') || 'all';
            if (self.activeQuery) {
              const res = self.search(self.activeQuery, self.activeCategory, self.sortBy);
              self.renderResults(res, self.activeQuery);
            }
          });
        });
      }

      // Reset All Filters button in Empty State
      if (DOM.btnSearchResetAll) {
        DOM.btnSearchResetAll.addEventListener('click', () => {
          self.activeCategory = 'all';
          self.sortBy = 'relevance';
          if (DOM.searchFilterPillsContainer) {
            DOM.searchFilterPillsContainer.querySelectorAll('.search-cat-pill').forEach(p => p.classList.remove('active'));
            const first = DOM.searchFilterPillsContainer.querySelector('[data-search-cat="all"]');
            if (first) first.classList.add('active');
          }
          if (DOM.globalSearchSortSelect) DOM.globalSearchSortSelect.value = 'relevance';
          if (DOM.searchInput) {
            DOM.searchInput.value = '';
            self.activeQuery = '';
          }
          self.renderResults([], '');
        });
      }

      // Clear All Recent Searches
      if (DOM.btnClearAllRecentSearches) {
        DOM.btnClearAllRecentSearches.addEventListener('click', (e) => {
          e.stopPropagation();
          self.clearAllRecentSearches();
        });
      }

      // Click delegation on Recent Chips Container
      if (DOM.searchRecentChipsContainer) {
        DOM.searchRecentChipsContainer.addEventListener('click', (e) => {
          const removeBtn = e.target.closest('[data-remove-recent]');
          if (removeBtn) {
            e.stopPropagation();
            const q = removeBtn.getAttribute('data-remove-recent');
            self.removeRecentSearch(q);
            return;
          }

          const chip = e.target.closest('[data-search-recent]');
          if (chip) {
            const q = chip.getAttribute('data-search-recent');
            DOM.searchInput.value = q;
            self.activeQuery = q;
            if (DOM.searchClearBtn) DOM.searchClearBtn.classList.remove('hidden');
            const res = self.search(q, self.activeCategory, self.sortBy);
            self.renderResults(res, q);
          }
        });
      }

      // Click delegation on Quick Suggestions Grid
      if (DOM.searchSuggestionsGrid) {
        DOM.searchSuggestionsGrid.addEventListener('click', (e) => {
          const suggBtn = e.target.closest('[data-search-query]');
          if (suggBtn) {
            const q = suggBtn.getAttribute('data-search-query');
            DOM.searchInput.value = q;
            self.activeQuery = q;
            if (DOM.searchClearBtn) DOM.searchClearBtn.classList.remove('hidden');
            const res = self.search(q, self.activeCategory, self.sortBy);
            self.renderResults(res, q);
          }
        });
      }

      // Click delegation on Results List (cards)
      if (DOM.resultsListContainer) {
        DOM.resultsListContainer.addEventListener('click', (e) => {
          const card = e.target.closest('.global-search-result-card');
          if (card) {
            const id = card.getAttribute('data-search-id');
            const matched = self.searchIndex.find(i => i.id === id) || { targetModule: card.getAttribute('data-target-mod'), targetParam: '34-402', title: 'Classroom' };
            self.executeNavigation(matched);
          }
        });
      }

      // Close search dropdown on click outside
      document.addEventListener('click', (e) => {
        if (DOM.globalSearchContainer && !DOM.globalSearchContainer.contains(e.target)) {
          if (DOM.searchResultsDropdown) {
            DOM.searchResultsDropdown.classList.add('hidden');
          }
        }
      });
    },

    renderModalSearchResults: function(results, query) {
      const container = DOM.modalSearchResultsStream;
      if (!container) return;

      if (!query || query.trim().length === 0) {
        container.innerHTML = `
          <div style="padding: 30px 10px; text-align: center; color: var(--text-dim);">
            <div style="font-size: 2rem; margin-bottom: 8px;">🔍</div>
            <p style="font-size: 0.85rem; color: #cbd5e1; margin-bottom: 4px;">Type a query to search across all 8 modules</p>
            <p style="font-size: 0.72rem; color: #64748b;">Classrooms • Buildings • Facilities • Onboarding Tasks • Support Desks • Announcements • FAQs</p>
          </div>
        `;
        return;
      }

      if (results.length === 0) {
        container.innerHTML = `
          <div style="padding: 30px 10px; text-align: center;">
            <div style="font-size: 2rem; margin-bottom: 8px;">📭</div>
            <p style="font-size: 0.88rem; color: #e2e8f0;">No campus records matched "${query}"</p>
          </div>
        `;
        return;
      }

      const self = this;
      container.innerHTML = results.map(item => `
        <div class="global-search-result-card" data-modal-item-id="${item.id}" style="background: rgba(15,23,42,0.85); border-radius: 10px; margin-bottom: 6px;">
          <div class="result-card-left">
            <div class="result-card-icon-wrap">${item.icon}</div>
            <div class="result-card-text">
              <span class="result-card-cat-badge ${item.catClass}" style="align-self: flex-start;">${item.categoryLabel}</span>
              <h4 class="result-card-title">${item.title}</h4>
              <p class="result-card-sub">${item.subTitle}</p>
            </div>
          </div>
          <button type="button" class="result-card-btn-action" data-modal-nav="${item.id}">
            <span>${item.actionLabel}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      `).join('');

      container.querySelectorAll('[data-modal-item-id]').forEach(card => {
        card.addEventListener('click', () => {
          const id = card.getAttribute('data-modal-item-id');
          const matched = self.searchIndex.find(i => i.id === id);
          if (matched) self.executeNavigation(matched);
        });
      });
    }
  };

  function initSearch() {
    GlobalSearchModule.init();
  }
  // =========================================================================
  // 10. TIMETABLE & SCHEDULE RENDERER
  // =========================================================================
  function renderSchedule(day) {
    if (!DOM.scheduleTimelineContainer) return;

    const classes = DEMO_CAMPUS_DATA.timetable[day] || [];
    DOM.scheduleTimelineContainer.innerHTML = '';

    if (classes.length === 0) {
      DOM.scheduleTimelineContainer.innerHTML = `
        <div class="glass-card" style="text-align: center; padding: 24px;">
          <p style="color: var(--text-muted); font-size: 0.9rem;">No scheduled lectures for this day.</p>
        </div>
      `;
      return;
    }

    classes.forEach(item => {
      const div = document.createElement('div');
      div.className = 'timeline-item';
      div.innerHTML = `
        <div class="timeline-time-badge">${item.time.split(' - ')[0]}</div>
        <div class="timeline-node-dot"></div>
        <div class="glass-card timeline-card ${item.status === 'ongoing' ? 'now' : ''}">
          <div class="timeline-card-header">
            <span class="timeline-code">${item.code}</span>
            <span class="timeline-status ${item.status}">${item.statusText}</span>
          </div>
          <h4 class="timeline-subject">${item.subject}</h4>
          <div class="timeline-meta">
            <span>📍 ${item.venue}</span>
            <span>👤 ${item.faculty}</span>
          </div>
        </div>
      `;

      // Clicking class opens route directions
      div.querySelector('.timeline-card').addEventListener('click', () => {
        openRouteNavigator('Uni-Mall', item.venue);
      });

      DOM.scheduleTimelineContainer.appendChild(div);
    });
  }

  // =========================================================================
  // 11. EXPLORE & DIRECTORY RENDERER
  // =========================================================================
  function renderDirectory(category = 'all') {
    if (!DOM.directoryCardsContainer) return;

    const filtered = DEMO_CAMPUS_DATA.blocks.filter(b => category === 'all' || b.category === category || b.originalCategory === category);
    DOM.directoryCardsContainer.innerHTML = '';

    filtered.forEach(block => {
      const card = document.createElement('div');
      card.className = 'glass-card dir-card';
      
      const floorsSample = (block.floors || []).slice(0, 3).map(f => `
        <div class="dir-floor-row">
          <span class="floor-num">${f.floor || f.level}:</span>
          <span class="floor-content">${f.info || f.description}</span>
        </div>
      `).join('');

      card.innerHTML = `
        <div class="dir-card-photo" style="background-image: url('${block.image || 'assets/images/campus/lpu-main-facade.jpg'}');">
          <div class="dir-photo-overlay"></div>
          <span class="block-tag ${block.id}">${block.tag}</span>
          <span class="dir-photo-code">${block.code}</span>
        </div>
        <div class="dir-card-body">
          <div class="dir-card-header">
            <div class="dir-title-box">
              <h3 class="dir-name">${block.name}</h3>
            </div>
          </div>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px; line-height: 1.4;">${block.description}</p>
          <div class="dir-floors-list">
            ${floorsSample}
          </div>
          <div class="dir-actions">
            <button type="button" class="btn btn-primary-outline btn-sm btn-open-detail" style="flex:1;">Full Floor Plan</button>
            <button type="button" class="btn btn-glass btn-sm btn-dir-route">Directions</button>
          </div>
        </div>
      `;

      card.querySelector('.btn-open-detail').addEventListener('click', () => {
        openBlockDetailModal(block);
      });

      card.querySelector('.btn-dir-route').addEventListener('click', () => {
        if (typeof CampusNavigatorModule !== 'undefined' && typeof CampusNavigatorModule.selectBuilding === 'function') {
          switchTab('tab-campus-navigator');
          CampusNavigatorModule.selectBuilding(block.id, true);
        } else {
          openRouteNavigator('01 - LIM', block.name || block.code);
        }
      });

      DOM.directoryCardsContainer.appendChild(card);
    });
  }

  // =========================================================================
  // 12. ROUTE NAVIGATOR MODAL CONTROLLER
  // =========================================================================
  function openRouteNavigator(origin = 'Main Gate 1', destination = 'Block 34, Room 402') {
    if (!DOM.modalRouteNav) return;

    if (DOM.routeStartSelect) {
      // Find matching option
      for (let opt of DOM.routeStartSelect.options) {
        if (opt.value.toLowerCase().includes(origin.toLowerCase())) {
          DOM.routeStartSelect.value = opt.value;
          break;
        }
      }
    }

    if (DOM.routeEndSelect) {
      let matched = false;
      for (let opt of DOM.routeEndSelect.options) {
        if (opt.value.toLowerCase().includes(destination.toLowerCase()) || destination.toLowerCase().includes(opt.value.toLowerCase())) {
          DOM.routeEndSelect.value = opt.value;
          matched = true;
          break;
        }
      }
      if (!matched && DOM.routeEndSelect.options.length > 0) {
        DOM.routeEndSelect.options[0].selected = true;
      }
    }

    calculateSimulatedRoute();
    DOM.modalRouteNav.classList.remove('hidden');
  }

  function calculateSimulatedRoute() {
    const origin = DOM.routeStartSelect ? DOM.routeStartSelect.value : 'Main Gate 1';
    const dest = DOM.routeEndSelect ? DOM.routeEndSelect.value : 'Block 34, Room 402';

    const routeKey = `${origin}->${dest}`;
    const defaultRoute = DEMO_CAMPUS_DATA.routes[routeKey] || {
      time: '5 mins walk',
      dist: '340 m',
      transit: 'Eco-S1 (Available)',
      steps: [
        `Start at ${origin} and proceed towards the Central Academic Axis.`,
        `Pass through the landscaped boulevard towards the destination quadrant.`,
        `Follow internal wayfinding beacons directly toward ${dest}.`,
        `Arrive safely at ${dest}.`
      ]
    };

    if (DOM.routeMetricTime) DOM.routeMetricTime.textContent = defaultRoute.time;
    if (DOM.routeMetricDist) DOM.routeMetricDist.textContent = defaultRoute.dist;
    if (DOM.routeMetricShuttle) DOM.routeMetricShuttle.textContent = defaultRoute.transit;

    if (DOM.routeStepsContainer) {
      DOM.routeStepsContainer.innerHTML = '';
      defaultRoute.steps.forEach((step, idx) => {
        const li = document.createElement('li');
        li.className = 'step-item';
        li.innerHTML = `
          <span class="step-num">${idx + 1}</span>
          <span style="flex:1; line-height: 1.4;">${step}</span>
        `;
        DOM.routeStepsContainer.appendChild(li);
      });
    }
  }

  // =========================================================================
  // 13. BLOCK DETAIL MODAL CONTROLLER
  // =========================================================================
  function openBlockDetailModal(block) {
    if (!DOM.modalBlockDetail || !block) return;
    activeSelectedBlock = block;

    if (DOM.modalBlockTitle) DOM.modalBlockTitle.textContent = `${block.code} - ${block.officialLpuTitle || block.name}`;
    if (DOM.blockModalBadge) DOM.blockModalBadge.textContent = (block.tag || block.category || 'CAMPUS').toUpperCase();

    if (DOM.blockModalContent) {
      const floorsListHtml = (block.floors || []).map(f => `
        <div style="display:flex; gap: 12px; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 0.8rem;">
          <strong style="width: 70px; color: var(--neon-cyan); flex-shrink: 0;">${f.floor || f.level}</strong>
          <span style="color: var(--text-secondary);">${f.info || f.description}</span>
        </div>
      `).join('');

      const amenitiesHtml = (block.amenities || ['High-speed Wi-Fi', 'Air Conditioned', 'Accessible Entry']).map(a => `
        <span class="meta-tag" style="padding: 4px 8px; font-size: 0.72rem;">✓ ${a}</span>
      `).join('');

      DOM.blockModalContent.innerHTML = `
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">${block.description}</p>
        <h4 style="font-size: 0.82rem; color: var(--text-primary); margin-bottom: 8px; text-transform: uppercase; font-family: var(--font-mono);">
          Vertical Floor Plan Directory
        </h4>
        <div style="background: rgba(0,0,0,0.3); border-radius: 8px; padding: 12px; margin-bottom: 16px;">
          ${floorsListHtml}
        </div>
        <h4 style="font-size: 0.82rem; color: var(--text-primary); margin-bottom: 8px; text-transform: uppercase; font-family: var(--font-mono);">
          Installed Amenities & Infrastructure
        </h4>
        <div style="display:flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
          ${amenitiesHtml}
        </div>
      `;
    }

    DOM.modalBlockDetail.classList.remove('hidden');
  }

  // =========================================================================
  // 14. CLASSROOM FINDER & ROOM CODE DECODER CONTROLLER
  // =========================================================================
  function getOrdinalSuffix(numStr) {
    const n = parseInt(numStr, 10);
    if (isNaN(n)) return '';
    const j = n % 10, k = n % 100;
    if (j === 1 && k !== 11) return 'st';
    if (j === 2 && k !== 12) return 'nd';
    if (j === 3 && k !== 13) return 'rd';
    return 'th';
  }

  function decodeRoomCode(rawCode) {
    if (!rawCode) return null;
    const clean = rawCode.trim().toUpperCase();

    // 0. Direct Block Number / Name query: "BLOCK 10", "10", "BLOCK 47", "47", "BLOCK-10", "B10"
    const blockOnlyMatch = clean.match(/^(?:BLOCK[-_ ]?|B)?(\d{1,2})$/);
    if (blockOnlyMatch) {
      const bNum = blockOnlyMatch[1];
      const numInt = parseInt(bNum, 10);
      let officialBldg = null;
      if (typeof getBuildingByBlock === 'function') {
        officialBldg = getBuildingByBlock(numInt);
      } else if (typeof LPU_CAMPUS_BUILDINGS !== 'undefined') {
        officialBldg = LPU_CAMPUS_BUILDINGS.find(b => b.blockNumber === numInt || b.shortCode === bNum);
      }
      const bName = officialBldg ? officialBldg.officialLpuTitle : `Block ${bNum}`;
      return {
        isValid: true,
        originalCode: `Block ${bNum}`,
        blockNumber: bNum,
        blockName: bName,
        floorNumber: 'All',
        floorName: 'Ground to Top Floor',
        roomNumber: 'All',
        roomName: 'All Facility Wings & Rooms',
        explanation: `Block ${bNum} resolves to ${bName}. All wings and facilities are active.`,
        classroom: null
      };
    }

    // 1. Direct match in sample classrooms registry
    const directMatch = DEMO_CAMPUS_DATA.classrooms.find(c => c.code.toUpperCase() === clean);
    if (directMatch) {
      const blockNum = directMatch.block.replace(/\D/g, '') || directMatch.block;
      return {
        isValid: true,
        originalCode: directMatch.code,
        blockNumber: blockNum,
        blockName: directMatch.blockName,
        floorNumber: String(directMatch.floor),
        floorName: directMatch.floorName,
        roomNumber: directMatch.roomNumber,
        roomName: directMatch.name,
        explanation: `In standard university convention, classroom code ${directMatch.code} decodes to ${directMatch.block}, on the ${directMatch.floorName}, numbered as Room ${directMatch.roomNumber}.`,
        classroom: directMatch
      };
    }

    // 2. Standard Pattern: [Block Number]-[Floor][Room], e.g. 10-201, 47-101, 34-402, 38-205, 34402, 14-301
    const stdMatch = clean.match(/^(\d+)[-_ ]?(\d)(\d{2})$/);
    if (stdMatch) {
      const blockNum = stdMatch[1];
      const floorDigit = stdMatch[2];
      const roomSuffix = stdMatch[3];
      const fullRoomNum = floorDigit + roomSuffix;

      const numInt = parseInt(blockNum, 10);
      let officialBldg = null;
      if (typeof getBuildingByBlock === 'function') {
        officialBldg = getBuildingByBlock(numInt);
      } else if (typeof LPU_CAMPUS_BUILDINGS !== 'undefined') {
        officialBldg = LPU_CAMPUS_BUILDINGS.find(b => b.blockNumber === numInt || b.shortCode === blockNum);
      }

      const blockName = officialBldg ? `${officialBldg.officialLpuTitle}` : `Block ${blockNum}`;

      return {
        isValid: true,
        originalCode: `${blockNum}-${fullRoomNum}`,
        blockNumber: blockNum,
        blockName: blockName,
        floorNumber: floorDigit,
        floorName: `Floor ${floorDigit} (${floorDigit}${getOrdinalSuffix(floorDigit)} Level)`,
        roomNumber: fullRoomNum,
        roomName: `Room ${fullRoomNum} (${roomSuffix} on Floor ${floorDigit})`,
        explanation: `In standard university convention, '${blockNum}-${fullRoomNum}' decodes to ${blockName}, on the ${floorDigit}${getOrdinalSuffix(floorDigit)} Floor, designated as Room ${roomSuffix}.`,
        classroom: null
      };
    }

    // 3. Prefix Pattern: [LETTERS]-[Floor][Room], e.g. LIB-301, MALL-204, AUDI-101
    const pfxMatch = clean.match(/^([A-Z]+)[-_ ]?(\d)(\d{2})$/);
    if (pfxMatch) {
      const pfx = pfxMatch[1];
      const floorDigit = pfxMatch[2];
      const fullRoomNum = floorDigit + pfxMatch[3];
      let bName = `${pfx} Complex`;
      if (pfx === 'LIB') bName = 'Central Library (Knowledge Hub)';
      if (pfx === 'MALL') bName = 'Uni-Mall (Commercial & Dining Hub)';
      if (pfx === 'AUDI') bName = 'Baldev Raj Mittal Auditorium';

      return {
        isValid: true,
        originalCode: `${pfx}-${fullRoomNum}`,
        blockNumber: pfx,
        blockName: bName,
        floorNumber: floorDigit,
        floorName: `Floor ${floorDigit} (${floorDigit}${getOrdinalSuffix(floorDigit)} Level)`,
        roomNumber: fullRoomNum,
        roomName: `Unit ${fullRoomNum}`,
        explanation: `Prefix code '${pfx}-${fullRoomNum}' refers to ${bName}, Floor ${floorDigit}, Unit ${fullRoomNum}.`,
        classroom: null
      };
    }

    // 4. Fallback: Block & Floor only e.g. "34-4" or "10-2"
    const partialMatch = clean.match(/^(\d+)[-_ ]?(\d)$/);
    if (partialMatch) {
      const bNum = partialMatch[1];
      const fNum = partialMatch[2];
      const numInt = parseInt(bNum, 10);
      let officialBldg = null;
      if (typeof getBuildingByBlock === 'function') {
        officialBldg = getBuildingByBlock(numInt);
      } else if (typeof LPU_CAMPUS_BUILDINGS !== 'undefined') {
        officialBldg = LPU_CAMPUS_BUILDINGS.find(b => b.blockNumber === numInt || b.shortCode === bNum);
      }
      const blockName = officialBldg ? `${officialBldg.officialLpuTitle}` : `Block ${bNum}`;
      return {
        isValid: true,
        originalCode: `${bNum}-F${fNum}`,
        blockNumber: bNum,
        blockName: blockName,
        floorNumber: fNum,
        floorName: `Floor ${fNum}`,
        roomNumber: 'All',
        roomName: `Entire ${fNum}${getOrdinalSuffix(fNum)} Floor Wing`,
        explanation: `Code indicates ${blockName}, Level ${fNum}. Displaying all active rooms on this floor.`,
        classroom: null
      };
    }

    // 5. Invalid / unparseable code
    return {
      isValid: false,
      originalCode: rawCode,
      explanation: `Code '${rawCode}' does not match standard university classroom format. Use standard pattern [Block]-[Floor][Room] (e.g. 34-402, 38-205).`
    };
  }

  function updateDecoderVisuals(decoded) {
    if (!DOM.cfDecoderCard) return;

    if (!decoded || !decoded.isValid) {
      if (DOM.decoderCurrentCode) DOM.decoderCurrentCode.textContent = decoded ? decoded.originalCode : '???';
      if (DOM.decodeSegBlock) DOM.decodeSegBlock.textContent = '--';
      if (DOM.decodeSegBlockName) DOM.decodeSegBlockName.textContent = 'Unmapped Block';
      if (DOM.decodeSegFloor) DOM.decodeSegFloor.textContent = '--';
      if (DOM.decodeSegFloorName) DOM.decodeSegFloorName.textContent = 'Unknown Floor';
      if (DOM.decodeSegRoom) DOM.decodeSegRoom.textContent = '--';
      if (DOM.decodeSegRoomName) DOM.decodeSegRoomName.textContent = 'Unknown Room';
      if (DOM.decodeExplanationText) {
        DOM.decodeExplanationText.innerHTML = `<strong>Decoder Notice:</strong> ${decoded ? decoded.explanation : 'Enter a classroom code to view the structural breakdown.'}`;
      }
      return;
    }

    if (DOM.decoderCurrentCode) DOM.decoderCurrentCode.textContent = decoded.originalCode;
    if (DOM.decodeSegBlock) DOM.decodeSegBlock.textContent = decoded.blockNumber;
    if (DOM.decodeSegBlockName) DOM.decodeSegBlockName.textContent = decoded.blockName;
    if (DOM.decodeSegFloor) DOM.decodeSegFloor.textContent = decoded.floorNumber;
    if (DOM.decodeSegFloorName) DOM.decodeSegFloorName.textContent = decoded.floorName;
    if (DOM.decodeSegRoom) DOM.decodeSegRoom.textContent = decoded.roomNumber;
    if (DOM.decodeSegRoomName) DOM.decodeSegRoomName.textContent = decoded.roomName;
    if (DOM.decodeExplanationText) {
      DOM.decodeExplanationText.innerHTML = `<strong>University Room Code Pattern:</strong> ${decoded.explanation}`;
    }
  }

  function renderRecentClassroomSearches() {
    if (!DOM.cfRecentTagsContainer) return;
    DOM.cfRecentTagsContainer.innerHTML = '';

    if (!state.recentClassroomSearches || state.recentClassroomSearches.length === 0) {
      DOM.cfRecentTagsContainer.innerHTML = '<span style="font-size:0.75rem; color:var(--text-dim);">No recent searches. Try clicking a suggestion above.</span>';
      return;
    }

    state.recentClassroomSearches.forEach(query => {
      const tag = document.createElement('span');
      tag.className = 'cf-recent-tag';
      tag.innerHTML = `
        <span>${query}</span>
        <span class="cf-tag-del" title="Remove query">✕</span>
      `;

      tag.addEventListener('click', (e) => {
        if (e.target.classList.contains('cf-tag-del')) {
          e.stopPropagation();
          state.recentClassroomSearches = state.recentClassroomSearches.filter(q => q !== query);
          renderRecentClassroomSearches();
          return;
        }
        if (DOM.cfSearchInput) DOM.cfSearchInput.value = query;
        runClassroomSearch(query);
      });

      DOM.cfRecentTagsContainer.appendChild(tag);
    });
  }

  function addRecentClassroomSearch(query) {
    if (!query || query.trim() === '') return;
    const clean = query.trim();
    state.recentClassroomSearches = [clean, ...state.recentClassroomSearches.filter(q => q.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    renderRecentClassroomSearches();
  }

  function runClassroomSearch(query, isInitial = false) {
    const raw = query !== undefined ? query : (DOM.cfSearchInput ? DOM.cfSearchInput.value : '');
    const clean = raw.trim();

    if (DOM.cfSearchInput && DOM.cfSearchInput.value !== clean) {
      DOM.cfSearchInput.value = clean;
    }

    if (DOM.cfClearBtn) {
      if (clean.length > 0) {
        DOM.cfClearBtn.classList.remove('hidden');
      } else {
        DOM.cfClearBtn.classList.add('hidden');
      }
    }

    // Update active suggestion chips styling
    if (DOM.cfSuggestionChips) {
      DOM.cfSuggestionChips.forEach(chip => {
        if (chip.getAttribute('data-query').toLowerCase() === clean.toLowerCase()) {
          chip.classList.add('active');
        } else {
          chip.classList.remove('active');
        }
      });
    }

    // Decode code
    const decodeResult = decodeRoomCode(clean || '34-402');
    updateDecoderVisuals(decodeResult);

    if (!clean) {
      // Empty query: render all demo classrooms
      renderClassroomCards(DEMO_CAMPUS_DATA.classrooms);
      if (DOM.cfResultsCountText) DOM.cfResultsCountText.textContent = `Showing all ${DEMO_CAMPUS_DATA.classrooms.length} simulated classrooms`;
      if (DOM.cfErrorState) DOM.cfErrorState.classList.add('hidden');
      if (DOM.cfEmptyState) DOM.cfEmptyState.classList.add('hidden');
      return;
    }

    // Add to recent searches if not initial auto-load
    if (!isInitial) {
      addRecentClassroomSearch(clean);
    }

    // Show simulated search loading state
    if (DOM.cfLoadingState) DOM.cfLoadingState.classList.remove('hidden');
    if (DOM.cfCardsContainer) DOM.cfCardsContainer.innerHTML = '';
    if (DOM.cfErrorState) DOM.cfErrorState.classList.add('hidden');
    if (DOM.cfEmptyState) DOM.cfEmptyState.classList.add('hidden');

    setTimeout(() => {
      if (DOM.cfLoadingState) DOM.cfLoadingState.classList.add('hidden');

      const q = clean.toLowerCase();
      // Search matching logic across code, block, floor, room number, and amenities
      const matches = DEMO_CAMPUS_DATA.classrooms.filter(item => {
        const codeMatch = item.code.toLowerCase().includes(q) || q.includes(item.code.toLowerCase());
        const blockMatch = item.block.toLowerCase().includes(q) || item.blockName.toLowerCase().includes(q) || q.includes(item.block.toLowerCase());
        const floorMatch = `floor ${item.floor}`.includes(q) || `${item.floor}th floor`.includes(q) || item.floorName.toLowerCase().includes(q);
        const roomMatch = item.roomNumber.toLowerCase().includes(q);
        const typeMatch = item.type.toLowerCase().includes(q) || item.name.toLowerCase().includes(q);
        const amenityMatch = item.amenities.some(a => a.toLowerCase().includes(q));

        return codeMatch || blockMatch || floorMatch || roomMatch || typeMatch || amenityMatch;
      });

      if (matches.length > 0) {
        if (DOM.cfResultsCountText) DOM.cfResultsCountText.textContent = `Found ${matches.length} matching classroom${matches.length > 1 ? 's' : ''}`;
        renderClassroomCards(matches);
      } else {
        // If code looked like an invalid room code format
        if (!decodeResult.isValid) {
          if (DOM.cfErrorState) {
            DOM.cfErrorState.classList.remove('hidden');
            if (DOM.cfErrorMsg) {
              DOM.cfErrorMsg.textContent = decodeResult.explanation;
            }
          }
          if (DOM.cfResultsCountText) DOM.cfResultsCountText.textContent = `0 results found`;
        } else {
          // Valid code pattern: provide verified building / classroom record
          const synthCard = {
            code: decodeResult.originalCode,
            name: `${decodeResult.blockName} • ${decodeResult.roomName || 'Facility Wing'}`,
            block: decodeResult.blockName,
            blockName: decodeResult.blockName,
            floor: decodeResult.floorNumber,
            floorName: decodeResult.floorName,
            roomNumber: decodeResult.roomNumber || 'All',
            type: 'Campus Facility',
            capacity: 50,
            status: 'available',
            statusText: 'Verified & Active Location',
            amenities: ['Wi-Fi Coverage', 'Smart Facilities', 'Accessible Entry'],
            schedule: [
              { time: '08:00 AM - 08:00 PM', course: 'Active Campus Operating Hours', prof: decodeResult.blockName }
            ]
          };
          renderClassroomCards([synthCard]);
          if (DOM.cfResultsCountText) DOM.cfResultsCountText.textContent = `Found 1 verified campus match: ${decodeResult.blockName}`;
          if (DOM.cfEmptyState) DOM.cfEmptyState.classList.add('hidden');
        }
      }
    }, isInitial ? 0 : 160);
  }

  function renderClassroomCards(classrooms) {
    if (!DOM.cfCardsContainer) return;
    DOM.cfCardsContainer.innerHTML = '';

    classrooms.forEach(room => {
      const card = document.createElement('div');
      card.className = 'glass-card classroom-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');

      let statusBeaconColor = '#10b981';
      if (room.status === 'busy') statusBeaconColor = '#ef4444';
      if (room.status === 'reserved') statusBeaconColor = '#f59e0b';
      if (room.status === 'restricted') statusBeaconColor = '#8b5cf6';

      const amenitiesHtml = room.amenities.slice(0, 3).map(a => `<span class="meta-tag">✓ ${a}</span>`).join('');

      card.innerHTML = `
        <div class="classroom-card-top">
          <span class="classroom-code-badge">${room.code}</span>
          <span class="classroom-status-pill ${room.status}">
            <span class="pulse-beacon" style="background:${statusBeaconColor}; box-shadow: 0 0 6px ${statusBeaconColor};"></span>
            <span>${room.status === 'available' ? 'Available' : room.status === 'busy' ? 'In Session' : room.status === 'reserved' ? 'Reserved' : 'Restricted'}</span>
          </span>
        </div>
        <h4 class="classroom-card-name">${room.name}</h4>
        <div class="classroom-card-location">
          <span>🏛️ ${room.block}</span>
          <span>•</span>
          <span>📐 Floor ${room.floor} (Room ${room.roomNumber})</span>
          <span>•</span>
          <span>👥 Capacity: ${room.capacity}</span>
        </div>
        <div class="classroom-meta-row">
          ${amenitiesHtml}
        </div>
        <div class="classroom-card-actions">
          <button type="button" class="btn btn-primary-outline btn-sm btn-inspect-room" style="flex:1;">
            <span>Decode &amp; Details</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm btn-quick-nav-room">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>
            <span>Navigate</span>
          </button>
        </div>
      `;

      // Clicking card or inspect button opens full specs modal & updates decoder
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-quick-nav-room')) return;
        state.selectedClassroom = room;
        updateDecoderVisuals(decodeRoomCode(room.code));
        openClassroomDetailModal(room);
      });

      card.querySelector('.btn-quick-nav-room').addEventListener('click', (e) => {
        e.stopPropagation();
        openRouteNavigator('Uni-Mall', `${room.block}, Room ${room.roomNumber}`);
      });

      DOM.cfCardsContainer.appendChild(card);
    });
  }

  function openClassroomDetailModal(room) {
    if (!DOM.modalClassroomDetail || !room) return;
    state.selectedClassroom = room;

    if (DOM.cfDetailModalTitle) DOM.cfDetailModalTitle.textContent = `${room.code} - Room ${room.roomNumber}`;
    if (DOM.cfDetailBadge) DOM.cfDetailBadge.textContent = room.type.toUpperCase();

    if (DOM.cfDetailModalBody) {
      let statusColor = '#10b981';
      if (room.status === 'busy') statusColor = '#ef4444';
      if (room.status === 'reserved') statusColor = '#f59e0b';
      if (room.status === 'restricted') statusColor = '#8b5cf6';

      const scheduleRows = room.schedule && room.schedule.length > 0 ? room.schedule.map(s => `
        <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid rgba(255,255,255,0.05); font-size:0.75rem;">
          <span style="color:var(--neon-cyan); font-family:var(--font-mono);">${s.time}</span>
          <span style="color:var(--text-primary); font-weight:600;">${s.course}</span>
          <span style="color:var(--text-muted);">${s.prof}</span>
        </div>
      `).join('') : '<p style="font-size:0.75rem; color:var(--text-dim);">No scheduled lectures for today.</p>';

      const amenitiesBadges = room.amenities.map(a => `<span class="cf-amenity-badge">✓ ${a}</span>`).join('');

      DOM.cfDetailModalBody.innerHTML = `
        <div class="cf-detail-header-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span class="classroom-code-badge" style="font-size:1rem; padding:4px 10px;">${room.code}</span>
            <span class="classroom-status-pill ${room.status}">
              <span class="pulse-beacon" style="background:${statusColor}; box-shadow: 0 0 6px ${statusColor};"></span>
              <span>${room.statusText}</span>
            </span>
          </div>
          <h3 class="cf-detail-name">${room.name}</h3>
          <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0;">${room.blockName}</p>
        </div>

        <div class="cf-detail-grid">
          <div class="cf-detail-stat">
            <span class="cf-stat-lbl">BUILDING / BLOCK</span>
            <span class="cf-stat-val">${room.block}</span>
          </div>
          <div class="cf-detail-stat">
            <span class="cf-stat-lbl">VERTICAL FLOOR</span>
            <span class="cf-stat-val">Floor ${room.floor} (${room.floorName})</span>
          </div>
          <div class="cf-detail-stat">
            <span class="cf-stat-lbl">ROOM IDENTIFIER</span>
            <span class="cf-stat-val">Room ${room.roomNumber}</span>
          </div>
          <div class="cf-detail-stat">
            <span class="cf-stat-lbl">SEATING CAPACITY</span>
            <span class="cf-stat-val">${room.capacity} Students</span>
          </div>
        </div>

        <h4 style="font-size:0.78rem; text-transform:uppercase; font-family:var(--font-mono); color:var(--text-dim); margin-bottom:6px;">
          Installed Room Technology &amp; Climate
        </h4>
        <div class="cf-detail-amenities-list">
          ${amenitiesBadges}
        </div>

        <h4 style="font-size:0.78rem; text-transform:uppercase; font-family:var(--font-mono); color:var(--text-dim); margin-bottom:6px;">
          Today's Scheduled Academic Timetable
        </h4>
        <div style="background:rgba(0,0,0,0.3); border-radius:8px; padding:10px; margin-bottom:14px; border:1px solid rgba(255,255,255,0.05);">
          ${scheduleRows}
        </div>

        <div style="font-size:0.72rem; color:var(--neon-amber); background:rgba(245,158,11,0.08); padding:8px 12px; border-radius:6px; border:1px solid rgba(245,158,11,0.2);">
          ⚠️ Simulated Campus Registry: Room allocations and schedules are fictional representations for design demonstration.
        </div>
      `;
    }

    DOM.modalClassroomDetail.classList.remove('hidden');
  }

  function initClassroomFinder() {
    renderRecentClassroomSearches();
    runClassroomSearch('34-402', true);
  }

  // =========================================================================
  // 14. FIRST 15 DAYS - STUDENT ONBOARDING ASSISTANT MODULE
  // =========================================================================
  const ONBOARDING_STORAGE_KEY = 'lpu_navkit_onboarding_v1';

  const DEMO_ONBOARDING_TASKS = [
    // --- WEEK 1: Days 1 to 5 (Settling In & Core Essentials) ---
    // Day 1
    {
      id: 'task-1',
      day: 1,
      week: 1,
      title: 'Hostel Check-in & Room Inventory Inspection',
      description: 'Report to your allotted hostel reception, collect room keys, inspect electrical fixtures, fan, and furniture inventory form.',
      category: 'Hostel Familiarisation',
      priority: 'HIGH',
      estimatedTime: '45 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-2',
      day: 1,
      week: 1,
      title: 'Biometric & Campus Entry Verification',
      description: 'Complete mandatory campus biometric registration at Security Plaza / Gate 1 for automated turnstile access.',
      category: 'Student Services',
      priority: 'HIGH',
      estimatedTime: '30 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-3',
      day: 1,
      week: 1,
      title: 'Purchase Room Essentials at Uni-Mall',
      description: 'Pick up mattress cover, bucket, water bottle, extension cord, and basic toiletries from ground floor mart.',
      category: 'Personal Preparation',
      priority: 'MEDIUM',
      estimatedTime: '60 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 2
    {
      id: 'task-4',
      day: 2,
      week: 1,
      title: 'Configure Campus Wi-Fi & UMS Portal Verification',
      description: 'Log into the high-speed campus Wi-Fi network and verify login access to University Management System (UMS).',
      category: 'Technology and Digital Services',
      priority: 'HIGH',
      estimatedTime: '25 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-5',
      day: 2,
      week: 1,
      title: 'Collect Physical Student Smart ID Card',
      description: 'Visit the student verification counter at Block 30 / Division of Student Welfare for your physical RFID card.',
      category: 'Student Services',
      priority: 'HIGH',
      estimatedTime: '40 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-6',
      day: 2,
      week: 1,
      title: 'Save Campus Emergency & SOS Hotline Numbers',
      description: 'Store main security dispatch, chief hostel warden hub, and Uni-Hospital 24x7 medical numbers in phone contacts.',
      category: 'Personal Preparation',
      priority: 'MEDIUM',
      estimatedTime: '15 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 3
    {
      id: 'task-7',
      day: 3,
      week: 1,
      title: 'Locate Your Primary Academic Block',
      description: 'Walk from your hostel to your department building (e.g., Block 34 / 38) and locate main lecture halls.',
      category: 'Campus Familiarisation',
      priority: 'HIGH',
      estimatedTime: '35 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-8',
      day: 3,
      week: 1,
      title: 'Inspect Assigned Hostel Dining Mess & Meal Timings',
      description: 'Try your assigned hostel mess and note breakfast cutoff, lunch schedule, and dinner entry hours.',
      category: 'Hostel Familiarisation',
      priority: 'MEDIUM',
      estimatedTime: '30 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-9',
      day: 3,
      week: 1,
      title: 'Locate Nearest Medical Clinic & Pharmacy',
      description: 'Familiarize yourself with the 24x7 medical bay near Uni-Hospital opposite the central gardens.',
      category: 'Campus Familiarisation',
      priority: 'LOW',
      estimatedTime: '20 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 4
    {
      id: 'task-10',
      day: 4,
      week: 1,
      title: 'Attend School Induction & Dean Welcome Address',
      description: 'Join departmental orientation at Baldev Raj Mittal Auditorium to understand school academic policies and conduct.',
      category: 'Academic Orientation',
      priority: 'HIGH',
      estimatedTime: '90 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-11',
      day: 4,
      week: 1,
      title: 'Connect with Assigned Academic Mentor',
      description: 'Note your faculty mentor cabin location on floor 5, consultation hours, and exchange introductory email.',
      category: 'Academic Orientation',
      priority: 'HIGH',
      estimatedTime: '30 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-12',
      day: 4,
      week: 1,
      title: 'Download Semester Course Outlines & Credit Schemes',
      description: 'Review course codes (e.g. CSE316, INT219), lecture-tutorial-practical credits, and continuous assessment (CA) split.',
      category: 'Academic Orientation',
      priority: 'MEDIUM',
      estimatedTime: '20 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 5
    {
      id: 'task-13',
      day: 5,
      week: 1,
      title: 'Tour the 5-Story Central University Library',
      description: 'Explore floors 1 to 4, check out the silent reading pods, and test self-service RFID book checkout kiosks.',
      category: 'Campus Familiarisation',
      priority: 'MEDIUM',
      estimatedTime: '45 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-14',
      day: 5,
      week: 1,
      title: 'Set Up Official Student Email & Cloud Storage',
      description: 'Activate your university Google Workspace email for official faculty notices and course announcements.',
      category: 'Technology and Digital Services',
      priority: 'MEDIUM',
      estimatedTime: '20 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-15',
      day: 5,
      week: 1,
      title: 'Open Local Student Bank Account / UPI Sync',
      description: 'Verify ATM accessibility at Uni-Mall banking plaza for day-to-day allowance and student expenses.',
      category: 'Personal Preparation',
      priority: 'LOW',
      estimatedTime: '40 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // --- WEEK 2: Days 6 to 10 (Academic Flow & Daily Routine) ---
    // Day 6
    {
      id: 'task-16',
      day: 6,
      week: 2,
      title: 'Decode Classroom Codes & Floor Routing',
      description: 'Practice using Room Decoder (e.g. 34-402 = Block 34, 4th Floor, Room 2) to ensure on-time lecture transitions.',
      category: 'Academic Orientation',
      priority: 'HIGH',
      estimatedTime: '25 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-17',
      day: 6,
      week: 2,
      title: 'Locate Computer Labs & Specialised Bays',
      description: 'Inspect the computer programming labs and AI hardware testing wings in Block 34.',
      category: 'Campus Familiarisation',
      priority: 'MEDIUM',
      estimatedTime: '35 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 7
    {
      id: 'task-18',
      day: 7,
      week: 2,
      title: 'Inspect Hostel Laundry Service Station',
      description: 'Learn token drop-off timings, turnaround schedule, and dry-cleaning rules in your hostel wing.',
      category: 'Hostel Familiarisation',
      priority: 'MEDIUM',
      estimatedTime: '20 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-19',
      day: 7,
      week: 2,
      title: 'Test Campus Shuttle Routes (S-1 to S-4)',
      description: 'Ride the internal eco-shuttle to understand pickup points connecting Hostels, Uni-Mall, and Academic blocks.',
      category: 'Campus Familiarisation',
      priority: 'LOW',
      estimatedTime: '30 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 8
    {
      id: 'task-20',
      day: 8,
      week: 2,
      title: 'Test LMS / Virtual Class Assignment Portal',
      description: 'Log into the course repository, verify enrolled courses, and submit a test sample assignment.',
      category: 'Technology and Digital Services',
      priority: 'HIGH',
      estimatedTime: '30 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-21',
      day: 8,
      week: 2,
      title: 'Procure Recommended Textbooks & Lab Manuals',
      description: 'Visit Uni-Mall stationery shops or library reserve section for essential textbooks and engineering record sheets.',
      category: 'Personal Preparation',
      priority: 'MEDIUM',
      estimatedTime: '45 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 9
    {
      id: 'task-22',
      day: 9,
      week: 2,
      title: 'Explore Student Organizations & Clubs',
      description: 'Check out technical, cultural, coding, and sports student bodies at Student Activity Center.',
      category: 'Student Services',
      priority: 'LOW',
      estimatedTime: '45 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-23',
      day: 9,
      week: 2,
      title: 'Visit Shanti Devi Mittal Indoor Sports Complex',
      description: 'Locate badminton courts, gym, swimming pool, and squash arenas for evening fitness recreation.',
      category: 'Campus Familiarisation',
      priority: 'LOW',
      estimatedTime: '30 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 10
    {
      id: 'task-24',
      day: 10,
      week: 2,
      title: 'Review First 10 Days Attendance Records on UMS',
      description: 'Check registered attendance percentage to ensure all attended lectures and tutorials were accurately recorded.',
      category: 'Academic Orientation',
      priority: 'HIGH',
      estimatedTime: '20 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-25',
      day: 10,
      week: 2,
      title: 'Sync Up with Roommates for Study & Quiet Hours',
      description: 'Establish shared agreements for room cleaning, sleep timings, and undisturbed night study periods.',
      category: 'Hostel Familiarisation',
      priority: 'LOW',
      estimatedTime: '20 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // --- WEEK 3: Days 11 to 15 (Integration, Life & Long-Term Mastery) ---
    // Day 11
    {
      id: 'task-26',
      day: 11,
      week: 3,
      title: 'Locate Centre for Professional Enhancement (CPE)',
      description: 'Understand soft-skills workshops, aptitude training sessions, and placement enhancement curriculum.',
      category: 'Student Services',
      priority: 'MEDIUM',
      estimatedTime: '30 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-27',
      day: 11,
      week: 3,
      title: 'Explore Placement & Corporate Relations Cell',
      description: 'Find where placement drives, summer internship registrations, and mock interviews are coordinated.',
      category: 'Student Services',
      priority: 'LOW',
      estimatedTime: '25 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 12
    {
      id: 'task-28',
      day: 12,
      week: 3,
      title: 'Access IEEE Xplore & Digital Research Portals',
      description: 'Verify remote university proxy access to international research papers, conferences, and e-journals.',
      category: 'Technology and Digital Services',
      priority: 'MEDIUM',
      estimatedTime: '35 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-29',
      day: 12,
      week: 3,
      title: 'Backup Code Repositories & Study Notes',
      description: 'Initialize GitHub / cloud sync for academic assignments, lab code, and course slides.',
      category: 'Technology and Digital Services',
      priority: 'LOW',
      estimatedTime: '20 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 13
    {
      id: 'task-30',
      day: 13,
      week: 3,
      title: 'Locate Student Wellness & Guidance Centre',
      description: 'Identify professional counseling support, mental health resources, and peer guidance services.',
      category: 'Student Services',
      priority: 'LOW',
      estimatedTime: '25 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-31',
      day: 13,
      week: 3,
      title: 'Explore Campus Green Zones & Open Parks',
      description: 'Take an evening stroll around the central botanical lawns, fountain plaza, and open-air amphitheater.',
      category: 'Campus Familiarisation',
      priority: 'LOW',
      estimatedTime: '30 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 14
    {
      id: 'task-32',
      day: 14,
      week: 3,
      title: 'Draft Daily Study & CA Revision Schedule',
      description: 'Allocate dedicated hours daily for tutorial problems, coding practice, and continuous assessments (CA).',
      category: 'Academic Orientation',
      priority: 'MEDIUM',
      estimatedTime: '40 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-33',
      day: 14,
      week: 3,
      title: 'Confirm Upcoming Continuous Assessment (CA) Dates',
      description: 'Note tentative quiz deadlines, practical evaluations, and submission portals with your instructors.',
      category: 'Academic Orientation',
      priority: 'HIGH',
      estimatedTime: '20 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },

    // Day 15
    {
      id: 'task-34',
      day: 15,
      week: 3,
      title: 'Review Weekend Outpass & Campus Leave Protocol',
      description: 'Review the UMS digital outpass generation procedure required before leaving campus on weekends.',
      category: 'Hostel Familiarisation',
      priority: 'MEDIUM',
      estimatedTime: '25 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    },
    {
      id: 'task-35',
      day: 15,
      week: 3,
      title: 'First 15 Days Milestone Review & Reflection',
      description: 'Complete personal onboarding checklist review, celebrate your successful campus integration, and plan ahead!',
      category: 'Academic Orientation',
      priority: 'HIGH',
      estimatedTime: '30 mins',
      completed: false,
      completedAt: null,
      note: '',
      reminder: '',
      isCustom: false
    }
  ];

  const OnboardingModule = {
    tasks: [],
    activeDay: 1,
    viewAllDays: true,
    filterCategory: 'all',
    filterPriority: 'all',
    filterStatus: 'all',
    searchQuery: '',
    expandedNotesTaskId: null,

    init() {
      this.loadState();
      this.bindEvents();
      this.renderAll();
    },

    loadState() {
      try {
        const raw = localStorage.getItem(ONBOARDING_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.tasks) && parsed.tasks.length > 0) {
            this.tasks = parsed.tasks;
            this.activeDay = Number(parsed.activeDay) || 1;
            return;
          }
        }
      } catch (err) {
        console.warn('Could not load onboarding state from localStorage:', err);
      }
      // Seed default demonstration tasks
      this.tasks = JSON.parse(JSON.stringify(DEMO_ONBOARDING_TASKS));
      this.activeDay = 1;
      this.saveState();
    },

    saveState() {
      try {
        localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify({
          activeDay: this.activeDay,
          tasks: this.tasks
        }));
      } catch (err) {
        console.warn('Could not save onboarding state to localStorage:', err);
      }
    },

    calculateStats() {
      const total = this.tasks.length;
      const completed = this.tasks.filter(t => t.completed).length;
      const pending = total - completed;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

      // Priority stats
      const highTotal = this.tasks.filter(t => t.priority === 'HIGH').length;
      const highDone = this.tasks.filter(t => t.priority === 'HIGH' && t.completed).length;
      const highPending = highTotal - highDone;

      const medTotal = this.tasks.filter(t => t.priority === 'MEDIUM').length;
      const medDone = this.tasks.filter(t => t.priority === 'MEDIUM' && t.completed).length;

      const lowTotal = this.tasks.filter(t => t.priority === 'LOW').length;
      const lowDone = this.tasks.filter(t => t.priority === 'LOW' && t.completed).length;

      // Weekly stats
      const weekStats = {};
      for (let w = 1; w <= 3; w++) {
        const wTasks = this.tasks.filter(t => t.week === w);
        const wDone = wTasks.filter(t => t.completed).length;
        const wPct = wTasks.length > 0 ? Math.round((wDone / wTasks.length) * 100) : 0;
        weekStats[`week${w}`] = { total: wTasks.length, completed: wDone, percent: wPct };
      }

      // Daily stats
      const dayStats = {};
      for (let d = 1; d <= 15; d++) {
        const dTasks = this.tasks.filter(t => t.day === d);
        const dDone = dTasks.filter(t => t.completed).length;
        const dPct = dTasks.length > 0 ? Math.round((dDone / dTasks.length) * 100) : 0;
        dayStats[d] = { total: dTasks.length, completed: dDone, percent: dPct };
      }

      // Next Pending High Priority Task
      let nextPending = this.tasks.find(t => !t.completed && t.priority === 'HIGH');
      if (!nextPending) {
        nextPending = this.tasks.find(t => !t.completed);
      }

      // Estimated remaining time
      let remainingMinutes = 0;
      this.tasks.forEach(t => {
        if (!t.completed && t.estimatedTime) {
          const match = t.estimatedTime.match(/(\d+)/);
          if (match) {
            let mins = parseInt(match[1], 10);
            if (t.estimatedTime.toLowerCase().includes('h')) mins *= 60;
            remainingMinutes += mins;
          } else {
            remainingMinutes += 30;
          }
        }
      });
      const remainingHours = (remainingMinutes / 60).toFixed(1);

      return {
        total,
        completed,
        pending,
        percent,
        highTotal,
        highDone,
        highPending,
        medTotal,
        medDone,
        lowTotal,
        lowDone,
        weekStats,
        dayStats,
        nextPending,
        remainingMinutes,
        remainingHours
      };
    },

    renderAll() {
      const stats = this.calculateStats();
      this.renderHeroDashboard(stats);
      this.renderDayCarousel(stats);
      this.renderWeeklyProgress(stats);
      this.renderFilterCounts(stats);
      this.renderTimeline();
      this.updateHomeWidget(stats);
    },

    renderHeroDashboard(stats) {
      if (DOM.onbUserName) {
        DOM.onbUserName.textContent = (state.currentUser && state.currentUser.name) ? state.currentUser.name : 'Aarav';
      }
      if (DOM.onbHeroPercent) {
        DOM.onbHeroPercent.textContent = `${stats.percent}%`;
      }
      if (DOM.onbHeroRadialMeter) {
        const circumference = 339.29; // 2 * PI * 54
        const offset = circumference - (stats.percent / 100) * circumference;
        DOM.onbHeroRadialMeter.style.strokeDashoffset = offset;
      }
      if (DOM.onbStatCompletedVal) DOM.onbStatCompletedVal.textContent = stats.completed;
      if (DOM.onbStatPendingVal) DOM.onbStatPendingVal.textContent = stats.pending;
      if (DOM.onbStatHighVal) DOM.onbStatHighVal.textContent = stats.highPending;
      if (DOM.onbStatTimeVal) {
        DOM.onbStatTimeVal.textContent = stats.remainingMinutes > 60 ? `~${stats.remainingHours}h` : `${stats.remainingMinutes}m`;
      }

      // FEATURE 1 & FEATURE 7: Daily Focus & Daily Progress
      const dayThemes = {
        1: 'Campus Arrival & Room Possession',
        2: 'Digital Identity & Oasis Connectivity',
        3: 'Academic Portal & Biometrics',
        4: 'Campus Familiarisation & Uni-Mall',
        5: 'Health, Safety & Emergency Protocols',
        6: 'Timetable & Academic Structure',
        7: 'Library & Resource Discovery',
        8: 'LMS & Online Learning Portals',
        9: 'Student Clubs & Co-Curriculars',
        10: 'Financial & Fee Verification',
        11: 'Transport, Shuttles & Cycling',
        12: 'Laundry, Mess & Hostel Services',
        13: 'Sports Facilities & Gymnasium',
        14: 'Career Services & Industry Pathways',
        15: 'Reflection, Routine & Goal Setting'
      };

      const dayNum = this.activeDay || 1;
      const dStats = (stats.dayStats && stats.dayStats[dayNum]) ? stats.dayStats[dayNum] : { total: 0, completed: 0, pending: 0, percent: 0 };
      const tasksInActiveDay = this.tasks.filter(t => t.day === dayNum);
      let dayRemainingMins = 0;
      tasksInActiveDay.forEach(t => {
        if (!t.completed && t.estimatedTime) {
          const m = t.estimatedTime.match(/(\d+)/);
          if (m) {
            let mins = parseInt(m[1], 10);
            if (t.estimatedTime.toLowerCase().includes('h')) mins *= 60;
            dayRemainingMins += mins;
          } else {
            dayRemainingMins += 30;
          }
        }
      });
      const dayRemainingHrs = (dayRemainingMins / 60).toFixed(1);

      if (DOM.onbDailyBadge) {
        DOM.onbDailyBadge.textContent = `DAY ${dayNum} OF 15`;
      }
      if (DOM.onbDailyThemeTitle) {
        DOM.onbDailyThemeTitle.textContent = dayThemes[dayNum] || `Day ${dayNum} Orientation`;
      }
      if (DOM.onbDailyProgressFill) {
        DOM.onbDailyProgressFill.style.width = `${dStats.percent}%`;
      }
      if (DOM.onbDailyProgressPct) {
        DOM.onbDailyProgressPct.textContent = `${dStats.percent}%`;
      }
      if (DOM.onbDailyTasksStat) {
        DOM.onbDailyTasksStat.textContent = `${dStats.completed} of ${dStats.total} tasks completed`;
      }
      if (DOM.onbDailyTimeStat) {
        DOM.onbDailyTimeStat.textContent = dayRemainingMins > 0 ? (dayRemainingMins > 60 ? `Est. ~${dayRemainingHrs}h remaining` : `Est. ~${dayRemainingMins}m remaining`) : 'All Day Tasks Complete! 🎉';
      }
      if (DOM.onbDailyStatusTag) {
        if (dStats.total > 0 && dStats.completed === dStats.total) {
          DOM.onbDailyStatusTag.textContent = 'Day Complete ✓';
          DOM.onbDailyStatusTag.className = 'onb-daily-status-tag done';
        } else if (dStats.completed > 0) {
          DOM.onbDailyStatusTag.textContent = 'In Progress';
          DOM.onbDailyStatusTag.className = 'onb-daily-status-tag in-progress';
        } else {
          DOM.onbDailyStatusTag.textContent = 'Not Started';
          DOM.onbDailyStatusTag.className = 'onb-daily-status-tag';
        }
      }
    },

    renderDayCarousel(stats) {
      if (!DOM.onbDaysTrack) return;
      let html = '';

      // All Days pill button
      const allActive = this.viewAllDays ? 'active' : '';
      html += `
        <button type="button" class="onb-day-pill all-pill ${allActive}" data-day="all" role="tab" aria-selected="${this.viewAllDays}">
          <span class="pill-num">All Days</span>
          <span class="pill-status-dot"></span>
        </button>
      `;

      for (let d = 1; d <= 15; d++) {
        const dData = stats.dayStats[d] || { total: 0, completed: 0, percent: 0 };
        const isActive = (!this.viewAllDays && this.activeDay === d) ? 'active' : '';
        let statusClass = '';
        if (dData.total > 0 && dData.completed === dData.total) {
          statusClass = 'completed';
        } else if (dData.completed > 0) {
          statusClass = 'in-progress';
        }

        html += `
          <button type="button" class="onb-day-pill ${isActive} ${statusClass}" data-day="${d}" role="tab" aria-selected="${this.activeDay === d && !this.viewAllDays}" title="Day ${d}: ${dData.completed}/${dData.total} Done">
            <span class="pill-num">D-${d}</span>
            <span class="pill-status-dot"></span>
          </button>
        `;
      }

      DOM.onbDaysTrack.innerHTML = html;

      if (DOM.btnToggleAllDays) {
        DOM.btnToggleAllDays.textContent = this.viewAllDays ? `Focus Day ${this.activeDay}` : 'Show All 15 Days';
      }
    },

    renderWeeklyProgress(stats) {
      const w1 = stats.weekStats.week1;
      const w2 = stats.weekStats.week2;
      const w3 = stats.weekStats.week3;

      if (DOM.w1PctDisplay) DOM.w1PctDisplay.textContent = `${w1.percent}%`;
      if (DOM.w1BarFill) DOM.w1BarFill.style.width = `${w1.percent}%`;
      if (DOM.w1CountDisplay) DOM.w1CountDisplay.textContent = `${w1.completed}/${w1.total} Completed`;

      if (DOM.w2PctDisplay) DOM.w2PctDisplay.textContent = `${w2.percent}%`;
      if (DOM.w2BarFill) DOM.w2BarFill.style.width = `${w2.percent}%`;
      if (DOM.w2CountDisplay) DOM.w2CountDisplay.textContent = `${w2.completed}/${w2.total} Completed`;

      if (DOM.w3PctDisplay) DOM.w3PctDisplay.textContent = `${w3.percent}%`;
      if (DOM.w3BarFill) DOM.w3BarFill.style.width = `${w3.percent}%`;
      if (DOM.w3CountDisplay) DOM.w3CountDisplay.textContent = `${w3.completed}/${w3.total} Completed`;
    },

    renderFilterCounts(stats) {
      const allCountEl = document.getElementById('status-cnt-all');
      const pendingCountEl = document.getElementById('status-cnt-pending');
      const doneCountEl = document.getElementById('status-cnt-done');

      if (allCountEl) allCountEl.textContent = stats.total;
      if (pendingCountEl) pendingCountEl.textContent = stats.pending;
      if (doneCountEl) doneCountEl.textContent = stats.completed;

      const priAllEl = document.getElementById('priority-cnt-all');
      const priHighEl = document.getElementById('priority-cnt-high');
      const priMedEl = document.getElementById('priority-cnt-med');
      const priLowEl = document.getElementById('priority-cnt-low');

      if (priAllEl) priAllEl.textContent = stats.total;
      if (priHighEl) priHighEl.textContent = stats.highTotal;
      if (priMedEl) priMedEl.textContent = stats.medTotal;
      if (priLowEl) priLowEl.textContent = stats.lowTotal;
    },

    renderTimeline() {
      if (!DOM.onbTimelineContainer) return;

      // Filter tasks
      let filtered = [...this.tasks];

      // Day focus filter
      if (!this.viewAllDays) {
        filtered = filtered.filter(t => t.day === this.activeDay);
      }

      // Category filter
      if (this.filterCategory !== 'all') {
        filtered = filtered.filter(t => t.category === this.filterCategory);
      }

      // Priority filter
      if (this.filterPriority !== 'all') {
        filtered = filtered.filter(t => t.priority === this.filterPriority);
      }

      // Status filter
      if (this.filterStatus === 'pending') {
        filtered = filtered.filter(t => !t.completed);
      } else if (this.filterStatus === 'completed') {
        filtered = filtered.filter(t => t.completed);
      }

      // Search query filter
      if (this.searchQuery.trim() !== '') {
        const q = this.searchQuery.toLowerCase().trim();
        filtered = filtered.filter(t => 
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          (t.note && t.note.toLowerCase().includes(q)) ||
          t.category.toLowerCase().includes(q)
        );
      }

      // Empty state
      if (filtered.length === 0) {
        DOM.onbTimelineContainer.innerHTML = `
          <div class="onb-empty-state">
            <span class="onb-empty-icon">🔍</span>
            <h4 class="onb-empty-title">No matching tasks found</h4>
            <p class="onb-empty-sub">We couldn't find any onboarding tasks matching your active filters or search terms.</p>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-onb-clear-filters">
              <span>Reset All Filters</span>
            </button>
          </div>
        `;
        const resetBtn = document.getElementById('btn-onb-clear-filters');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            this.clearFilters();
          });
        }
        return;
      }

      // Group tasks by Week then Day
      const weeksMap = { 1: {}, 2: {}, 3: {} };
      filtered.forEach(t => {
        const w = t.week || Math.ceil(t.day / 5) || 1;
        if (!weeksMap[w]) weeksMap[w] = {};
        if (!weeksMap[w][t.day]) weeksMap[w][t.day] = [];
        weeksMap[w][t.day].push(t);
      });

      const weekMeta = {
        1: { name: 'WEEK 1: Days 1–5', subtitle: 'Arrival, Hostels & Campus Grounding' },
        2: { name: 'WEEK 2: Days 6–10', subtitle: 'Academic Routine & Campus Flow' },
        3: { name: 'WEEK 3: Days 11–15', subtitle: 'Clubs, Wellness & Long-term Mastery' }
      };

      const dayTitles = {
        1: 'Arrival & Hostel Settlement',
        2: 'Digital Identity & Emergency Setup',
        3: 'Department Block & Dining Discovery',
        4: 'Academic Induction & Mentorship',
        5: 'Library, Email & Financial Sync',
        6: 'Classroom Code Decoder & Labs',
        7: 'Laundry Protocol & Campus Shuttles',
        8: 'LMS Testing & Course Materials',
        9: 'Student Clubs & Sports Facilities',
        10: 'Attendance Audit & Roommate Sync',
        11: 'Professional Enhancement & Internships',
        12: 'Research Portals & Cloud Backups',
        13: 'Health, Wellness & Recreation',
        14: 'Study Routine & CA Exam Prep',
        15: 'Milestone Reflection & Semester Plan'
      };

      let html = '';

      [1, 2, 3].forEach(w => {
        const daysInWeek = weeksMap[w];
        const dayKeys = Object.keys(daysInWeek).map(Number).sort((a, b) => a - b);
        if (dayKeys.length === 0) return;

        let totalWeekTasks = 0;
        let doneWeekTasks = 0;
        dayKeys.forEach(dk => {
          totalWeekTasks += daysInWeek[dk].length;
          doneWeekTasks += daysInWeek[dk].filter(t => t.completed).length;
        });

        html += `
          <div class="onb-week-group" data-week="${w}">
            <div class="onb-week-group-header">
              <div class="onb-week-group-title">
                <span class="onb-week-badge-pill">WEEK ${w}</span>
                <span>${weekMeta[w].subtitle}</span>
              </div>
              <span class="onb-week-group-stat">${doneWeekTasks}/${totalWeekTasks} Done</span>
            </div>
        `;

        dayKeys.forEach(d => {
          const tasksInDay = daysInWeek[d];
          const doneInDay = tasksInDay.filter(t => t.completed).length;

          html += `
            <div class="onb-day-group" data-day="${d}" id="onb-day-group-${d}">
              <div class="onb-day-group-header">
                <div class="onb-day-title-wrap">
                  <span class="onb-day-label-tag">DAY ${d}</span>
                  <span class="onb-day-name">${dayTitles[d] || 'Campus Activity'}</span>
                </div>
                <span class="onb-day-progress-mini">${doneInDay}/${tasksInDay.length} Completed</span>
              </div>
              <div class="onb-day-tasks-list">
          `;

          tasksInDay.forEach(task => {
            const completedClass = task.completed ? 'is-completed' : '';
            const checkedClass = task.completed ? 'checked' : '';
            const priorityClass = `priority-${task.priority ? task.priority.toLowerCase() : 'medium'}`;
            const isNotesOpen = this.expandedNotesTaskId === task.id ? 'open' : '';
            const hasNote = (task.note && task.note.trim() !== '') || (task.reminder && task.reminder.trim() !== '');

            html += `
              <div class="onb-task-card ${completedClass} ${priorityClass}" id="card-${task.id}" data-task-id="${task.id}">
                <div class="onb-task-card-inner">
                  <!-- Checkbox Button -->
                  <button type="button" class="onb-checkbox-btn ${checkedClass}" data-action="toggle-task" data-task-id="${task.id}" aria-label="Mark task as completed" title="${task.completed ? 'Click to mark pending' : 'Click to mark completed'}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </button>

                  <!-- Task Details -->
                  <div class="onb-task-body">
                    <div class="onb-task-badges">
                      <span class="badge-day">Day ${task.day}</span>
                      <span class="badge-priority ${task.priority ? task.priority.toLowerCase() : 'medium'}">${task.priority || 'MEDIUM'}</span>
                      <span class="badge-category">${task.category || 'General'}</span>
                      <span class="badge-time">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        <span>${task.estimatedTime || '30 mins'}</span>
                      </span>
                      ${task.isCustom ? '<span class="badge-custom">CUSTOM</span>' : ''}
                    </div>

                    <h4 class="onb-task-title">${task.title}</h4>
                    <p class="onb-task-desc">${task.description || ''}</p>

                    <!-- Notes Preview Snippet (if note exists) -->
                    ${hasNote ? `
                      <div class="onb-note-snippet">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
                        <span>${task.note ? task.note : ''} ${task.reminder ? `• ⏰ ${task.reminder}` : ''}</span>
                      </div>
                    ` : ''}

                    <!-- Task Actions Bar -->
                    <div class="onb-task-actions">
                      <button type="button" class="onb-action-link ${hasNote ? 'has-note' : ''}" data-action="toggle-notes" data-task-id="${task.id}">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        <span>${hasNote ? 'Edit Notes & Reminder' : 'Add Note / Reminder'}</span>
                      </button>

                      ${task.isCustom ? `
                        <button type="button" class="onb-action-link delete-link" data-action="delete-task" data-task-id="${task.id}">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                          <span>Delete</span>
                        </button>
                      ` : ''}
                    </div>

                    <!-- Expandable Notes & Reminder Drawer -->
                    <div class="onb-notes-drawer ${isNotesOpen}" id="drawer-${task.id}">
                      <label class="onb-notes-label">Personal Note</label>
                      <textarea class="onb-notes-textarea" id="note-input-${task.id}" placeholder="Write personal instructions, e.g. Met Mr. Sharma in Cabin 402...">${task.note || ''}</textarea>
                      
                      <div class="onb-reminder-row">
                        <input type="text" class="onb-reminder-input" id="reminder-input-${task.id}" placeholder="Add reminder (e.g. Tomorrow 10 AM, Oct 24)" value="${task.reminder || ''}">
                      </div>

                      <div class="onb-drawer-btns">
                        <button type="button" class="btn btn-glass btn-xs" data-action="clear-notes" data-task-id="${task.id}">Clear</button>
                        <button type="button" class="btn btn-primary btn-xs" data-action="save-notes" data-task-id="${task.id}">Save Note</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            `;
          });

          html += `
              </div>
            </div>
          `;
        });

        html += `
          </div>
        `;
      });

      DOM.onbTimelineContainer.innerHTML = html;
    },

    updateHomeWidget(stats) {
      if (!stats) stats = this.calculateStats();

      const homeDayBadge = document.getElementById('home-onb-day-badge');
      const homePercent = document.getElementById('home-onb-percent');
      const homeRadialCircle = document.getElementById('home-onb-radial-circle');
      const homeStatCompleted = document.getElementById('home-onb-stat-completed');
      const homeStatPending = document.getElementById('home-onb-stat-pending');
      const homeStatPriority = document.getElementById('home-onb-stat-priority');
      const homeNextTitle = document.getElementById('home-onb-next-task-title');

      if (homeDayBadge) homeDayBadge.textContent = `Day ${this.activeDay} of 15`;
      if (homePercent) homePercent.textContent = `${stats.percent}%`;
      if (homeRadialCircle) {
        const circumference = 201.06; // 2 * PI * 32
        const offset = circumference - (stats.percent / 100) * circumference;
        homeRadialCircle.style.strokeDashoffset = offset;
      }
      if (homeStatCompleted) homeStatCompleted.textContent = stats.completed;
      if (homeStatPending) homeStatPending.textContent = stats.pending;
      if (homeStatPriority) homeStatPriority.textContent = stats.highPending;

      if (homeNextTitle) {
        if (stats.nextPending) {
          homeNextTitle.textContent = `${stats.nextPending.title} (Day ${stats.nextPending.day})`;
        } else {
          homeNextTitle.textContent = '🎉 All 15-Day Onboarding Tasks Completed!';
        }
      }

      // Topbar Pill
      if (DOM.topbarOnbText) {
        DOM.topbarOnbText.textContent = `Day ${this.activeDay} • ${stats.percent}%`;
      }

      if (typeof IntegratedAppModule !== 'undefined' && typeof IntegratedAppModule.syncAllBadges === 'function') {
        IntegratedAppModule.syncAllBadges();
      }
    },

    toggleTask(taskId) {
      const task = this.tasks.find(t => t.id === taskId);
      if (!task) return;

      task.completed = !task.completed;
      task.completedAt = task.completed ? new Date().toISOString() : null;
      this.saveState();
      this.renderAll();
      if (typeof NotificationModule !== 'undefined') {
        NotificationModule.syncOnboardingReminder();
      }

      if (task.completed) {
        showToastWithAction(
          `Completed: "${task.title.substring(0, 32)}..."`,
          'Undo',
          () => { this.toggleTask(taskId); },
          'success'
        );
      } else {
        showToast(`Task marked pending: "${task.title.substring(0, 32)}..."`, 'info');
      }
    },

    saveTaskNotes(taskId) {
      const task = this.tasks.find(t => t.id === taskId);
      if (!task) return;

      const noteInput = document.getElementById(`note-input-${taskId}`);
      const reminderInput = document.getElementById(`reminder-input-${taskId}`);

      if (noteInput) task.note = noteInput.value.trim();
      if (reminderInput) task.reminder = reminderInput.value.trim();

      this.expandedNotesTaskId = null; // Close drawer after save
      this.saveState();
      this.renderAll();
      showToast('Personal notes & reminder saved.', 'success');
    },

    clearTaskNotes(taskId) {
      const task = this.tasks.find(t => t.id === taskId);
      if (!task) return;

      task.note = '';
      task.reminder = '';
      this.expandedNotesTaskId = null;
      this.saveState();
      this.renderAll();
      showToast('Notes cleared for this task.', 'info');
    },

    toggleNotesDrawer(taskId) {
      if (this.expandedNotesTaskId === taskId) {
        this.expandedNotesTaskId = null;
      } else {
        this.expandedNotesTaskId = taskId;
      }
      this.renderTimeline();
    },

    addCustomTask(data) {
      const newId = `custom-task-${Date.now()}`;
      const dayNum = parseInt(data.day, 10) || 1;
      const weekNum = Math.ceil(dayNum / 5);

      const newTask = {
        id: newId,
        day: dayNum,
        week: weekNum,
        title: data.title,
        description: data.description || '',
        category: data.category || 'Personal Preparation',
        priority: data.priority || 'MEDIUM',
        estimatedTime: data.estimatedTime || '30 mins',
        completed: false,
        completedAt: null,
        note: '',
        reminder: data.reminder || '',
        isCustom: true
      };

      this.tasks.push(newTask);
      this.saveState();
      this.renderAll();
      showToast(`Custom task added to Day ${dayNum}!`, 'success');
    },

    deleteCustomTask(taskId) {
      const idx = this.tasks.findIndex(t => t.id === taskId);
      if (idx !== -1) {
        const deleted = this.tasks.splice(idx, 1)[0];
        this.saveState();
        this.renderAll();
        showToast(`Deleted task: "${deleted.title.substring(0, 30)}..."`, 'info');
      }
    },

    uncheckAllTasks() {
      this.tasks.forEach(t => {
        t.completed = false;
        t.completedAt = null;
      });
      this.saveState();
      this.renderAll();
      showToast('All tasks reset to pending status.', 'info');
    },

    restoreDefaultTasks() {
      this.tasks = JSON.parse(JSON.stringify(DEMO_ONBOARDING_TASKS));
      this.activeDay = 1;
      this.viewAllDays = true;
      this.saveState();
      this.renderAll();
      showToast('Default demonstration checklist restored.', 'success');
    },

    clearFilters() {
      this.filterCategory = 'all';
      this.filterPriority = 'all';
      this.filterStatus = 'all';
      this.searchQuery = '';
      this.viewAllDays = true;

      if (DOM.onbSearchInput) DOM.onbSearchInput.value = '';
      if (DOM.onbSearchClear) DOM.onbSearchClear.classList.add('hidden');

      // Reset filter UI buttons
      document.querySelectorAll('#onb-category-pills .onb-cat-pill').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-category') === 'all');
      });
      document.querySelectorAll('#onb-priority-chips .onb-priority-chip').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-priority') === 'all');
      });
      document.querySelectorAll('.onb-status-segmented .onb-status-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-status') === 'all');
      });

      this.renderAll();
    },

    bindEvents() {
      // Day track click delegation
      if (DOM.onbDaysTrack) {
        DOM.onbDaysTrack.addEventListener('click', (e) => {
          const pill = e.target.closest('.onb-day-pill');
          if (!pill) return;
          const dayAttr = pill.getAttribute('data-day');
          if (dayAttr === 'all') {
            this.viewAllDays = true;
          } else {
            this.activeDay = parseInt(dayAttr, 10);
            this.viewAllDays = false;
          }
          this.saveState();
          this.renderAll();

          // Scroll smoothly to selected day group if exists
          if (!this.viewAllDays) {
            const targetGroup = document.getElementById(`onb-day-group-${this.activeDay}`);
            if (targetGroup) {
              targetGroup.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }
        });
      }

      // Toggle all days view mode
      if (DOM.btnToggleAllDays) {
        DOM.btnToggleAllDays.addEventListener('click', () => {
          this.viewAllDays = !this.viewAllDays;
          this.saveState();
          this.renderAll();
        });
      }

      // Week cards click
      document.querySelectorAll('.onb-week-card').forEach(card => {
        card.addEventListener('click', () => {
          const w = parseInt(card.getAttribute('data-week'), 10);
          this.activeDay = (w - 1) * 5 + 1;
          this.viewAllDays = true;
          this.saveState();
          this.renderAll();
          const targetWeek = document.querySelector(`.onb-week-group[data-week="${w}"]`);
          if (targetWeek) {
            targetWeek.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });

      // Status buttons
      document.querySelectorAll('.onb-status-segmented .onb-status-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.onb-status-segmented .onb-status-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.filterStatus = btn.getAttribute('data-status') || 'all';
          this.renderTimeline();
        });
      });

      // Category pills
      document.querySelectorAll('#onb-category-pills .onb-cat-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#onb-category-pills .onb-cat-pill').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.filterCategory = btn.getAttribute('data-category') || 'all';
          this.renderTimeline();
        });
      });

      // Priority chips
      document.querySelectorAll('#onb-priority-chips .onb-priority-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#onb-priority-chips .onb-priority-chip').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.filterPriority = btn.getAttribute('data-priority') || 'all';
          this.renderTimeline();
        });
      });

      // Search input
      if (DOM.onbSearchInput) {
        DOM.onbSearchInput.addEventListener('input', (e) => {
          this.searchQuery = e.target.value;
          if (DOM.onbSearchClear) {
            DOM.onbSearchClear.classList.toggle('hidden', this.searchQuery === '');
          }
          this.renderTimeline();
        });
      }

      // Search clear button
      if (DOM.onbSearchClear) {
        DOM.onbSearchClear.addEventListener('click', () => {
          if (DOM.onbSearchInput) DOM.onbSearchInput.value = '';
          this.searchQuery = '';
          DOM.onbSearchClear.classList.add('hidden');
          this.renderTimeline();
        });
      }

      // Timeline delegation for task actions
      if (DOM.onbTimelineContainer) {
        DOM.onbTimelineContainer.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-action]');
          if (!btn) return;

          const action = btn.getAttribute('data-action');
          const taskId = btn.getAttribute('data-task-id');

          if (action === 'toggle-task') {
            this.toggleTask(taskId);
          } else if (action === 'toggle-notes') {
            this.toggleNotesDrawer(taskId);
          } else if (action === 'save-notes') {
            this.saveTaskNotes(taskId);
          } else if (action === 'clear-notes') {
            this.clearTaskNotes(taskId);
          } else if (action === 'delete-task') {
            this.deleteCustomTask(taskId);
          }
        });
      }

      // Modals open triggers
      if (DOM.btnOpenAddTask && DOM.modalOnboardingAddTask) {
        DOM.btnOpenAddTask.addEventListener('click', () => {
          DOM.modalOnboardingAddTask.classList.remove('hidden');
          const titleInput = document.getElementById('onb-input-title');
          if (titleInput) {
            titleInput.value = '';
            setTimeout(() => titleInput.focus(), 100);
          }
        });
      }

      if (DOM.btnOpenResetOnb && DOM.modalOnboardingReset) {
        DOM.btnOpenResetOnb.addEventListener('click', () => {
          DOM.modalOnboardingReset.classList.remove('hidden');
        });
      }

      // Add task form submit
      if (DOM.onbAddTaskForm) {
        DOM.onbAddTaskForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const title = document.getElementById('onb-input-title').value.trim();
          const day = document.getElementById('onb-select-day').value;
          const priority = document.getElementById('onb-select-priority').value;
          const category = document.getElementById('onb-select-category').value;
          const estimatedTime = document.getElementById('onb-input-time').value.trim() || '30 mins';
          const description = document.getElementById('onb-input-desc').value.trim();
          const reminder = document.getElementById('onb-input-reminder').value.trim();

          if (!title) return;

          this.addCustomTask({
            title,
            day,
            priority,
            category,
            estimatedTime,
            description,
            reminder
          });

          if (DOM.modalOnboardingAddTask) DOM.modalOnboardingAddTask.classList.add('hidden');
          DOM.onbAddTaskForm.reset();
        });
      }

      // Reset actions
      if (DOM.btnActionUncheckAll) {
        DOM.btnActionUncheckAll.addEventListener('click', () => {
          this.uncheckAllTasks();
          if (DOM.modalOnboardingReset) DOM.modalOnboardingReset.classList.add('hidden');
        });
      }

      if (DOM.btnActionRestoreDefault) {
        DOM.btnActionRestoreDefault.addEventListener('click', () => {
          this.restoreDefaultTasks();
          if (DOM.modalOnboardingReset) DOM.modalOnboardingReset.classList.add('hidden');
        });
      }
    }
  };


  // =========================================================================
  // 13B. HELP CENTRE & STUDENT SUPPORT DIRECTORY MODULE
  // =========================================================================
  const HelpCentreModule = {
    categories: (typeof SUPPORT_CATEGORIES !== 'undefined') ? SUPPORT_CATEGORIES : [],
    services: (typeof SUPPORT_SERVICES !== 'undefined') ? SUPPORT_SERVICES : [],
    faqs: (typeof SUPPORT_FAQS !== 'undefined') ? SUPPORT_FAQS : [],
    emergencyServices: (typeof EMERGENCY_SERVICES !== 'undefined') ? EMERGENCY_SERVICES : [],
    popularTopics: (typeof POPULAR_HELP_TOPICS !== 'undefined') ? POPULAR_HELP_TOPICS : [],

    activeCategory: 'all',
    searchQuery: '',
    selectedRating: 5,
    expandedFaqId: null,
    selectedService: null,
    recentServiceIds: [],
    feedbackList: [],

    init() {
      this.loadState();
      this.renderAll();
      this.bindEvents();
    },

    loadState() {
      try {
        const storedRec = localStorage.getItem('lpu_navkit_recent_services_v1');
        if (storedRec) this.recentServiceIds = JSON.parse(storedRec);
      } catch (e) {
        this.recentServiceIds = [];
      }

      try {
        const storedFb = localStorage.getItem('lpu_navkit_help_feedback_v1');
        if (storedFb) this.feedbackList = JSON.parse(storedFb);
      } catch (e) {
        this.feedbackList = [];
      }
    },

    saveState() {
      try {
        localStorage.setItem('lpu_navkit_recent_services_v1', JSON.stringify(this.recentServiceIds));
        localStorage.setItem('lpu_navkit_help_feedback_v1', JSON.stringify(this.feedbackList));
      } catch (e) {
        console.warn('LocalStorage save error:', e);
      }
    },

    renderAll() {
      this.renderPopularTopics();
      this.renderFrequentlyAccessed();
      this.renderRecentlyViewed();
      this.renderEmergencySection();
      this.renderCategoriesGrid();
      this.renderCategoryPills();
      this.renderServiceDirectory();
      this.renderFAQs();
      this.renderFeedbackHistory();
    },

    renderPopularTopics() {
      if (!DOM.helpPopularTopics) return;
      DOM.helpPopularTopics.innerHTML = this.popularTopics.map(pt => `
        <button type="button" class="help-topic-chip" data-query="${pt.query}">
          ${pt.label}
        </button>
      `).join('');
    },

    renderFrequentlyAccessed() {
      if (!DOM.helpFreqContainer) return;
      const frequent = this.services.filter(s => s.isFrequent).slice(0, 4);
      DOM.helpFreqContainer.innerHTML = frequent.map(s => `
        <div class="help-freq-card" data-service-id="${s.id}" role="button" tabindex="0" title="Click to view ${s.name}">
          <div>
            <span class="help-freq-cat-tag">${s.category}</span>
            <h5 class="help-freq-title">${s.name}</h5>
          </div>
          <span class="help-freq-loc">📍 ${s.location.split('(')[0].trim()}</span>
        </div>
      `).join('');
    },

    renderRecentlyViewed() {
      if (!DOM.helpRecentContainer) return;
      if (!this.recentServiceIds || this.recentServiceIds.length === 0) {
        DOM.helpRecentContainer.innerHTML = `<span class="help-recent-empty">Services you inspect will appear here for fast one-tap access.</span>`;
        return;
      }

      const recentItems = this.recentServiceIds
        .map(id => this.services.find(s => s.id === id))
        .filter(Boolean);

      if (recentItems.length === 0) {
        DOM.helpRecentContainer.innerHTML = `<span class="help-recent-empty">Services you inspect will appear here for fast one-tap access.</span>`;
        return;
      }

      DOM.helpRecentContainer.innerHTML = recentItems.map(s => `
        <button type="button" class="help-recent-pill" data-service-id="${s.id}" title="${s.name}">
          <span>📍 ${s.name.length > 22 ? s.name.substring(0, 22) + '...' : s.name}</span>
        </button>
      `).join('');
    },

    renderEmergencySection() {
      if (!DOM.helpEmergencyContainer) return;
      DOM.helpEmergencyContainer.innerHTML = this.emergencyServices.map(em => `
        <div class="help-emergency-card" data-em-id="${em.id}">
          <div class="help-em-header">
            <span class="help-em-icon">${em.icon}</span>
            <span class="help-em-type">${em.type}</span>
          </div>
          <h4 class="help-em-name">${em.name}</h4>
          <div class="help-em-loc">📍 ${em.location}</div>
          <div class="help-em-timing">⚡ ${em.timing}</div>
        </div>
      `).join('');
    },

    renderCategoriesGrid() {
      if (!DOM.helpCategoriesGrid) return;
      DOM.helpCategoriesGrid.innerHTML = this.categories.map(cat => {
        const count = this.services.filter(s => s.category === cat.name).length;
        const isActive = this.activeCategory === cat.name ? 'active' : '';
        return `
          <div class="help-cat-card ${isActive}" data-cat-name="${cat.name}" role="button" tabindex="0">
            <div class="help-cat-card-top">
              <span class="help-cat-icon">${cat.icon}</span>
              <span class="help-cat-count-badge">${count} Desks</span>
            </div>
            <h4 class="help-cat-name">${cat.name}</h4>
            <p class="help-cat-desc">${cat.desc}</p>
          </div>
        `;
      }).join('');
    },

    renderCategoryPills() {
      if (!DOM.helpCategoryPills) return;
      let html = `
        <button type="button" class="help-cat-pill ${this.activeCategory === 'all' ? 'active' : ''}" data-cat-filter="all">
          All Services (${this.services.length})
        </button>
      `;

      this.categories.forEach(cat => {
        const count = this.services.filter(s => s.category === cat.name).length;
        const isActive = this.activeCategory === cat.name ? 'active' : '';
        html += `
          <button type="button" class="help-cat-pill ${isActive}" data-cat-filter="${cat.name}">
            ${cat.icon} ${cat.name} (${count})
          </button>
        `;
      });

      DOM.helpCategoryPills.innerHTML = html;
    },

    renderServiceDirectory() {
      if (!DOM.helpServicesGrid) return;

      let filtered = [...this.services];

      // Category filter
      if (this.activeCategory !== 'all') {
        filtered = filtered.filter(s => s.category === this.activeCategory);
      }

      // Search query filter
      if (this.searchQuery && this.searchQuery.trim() !== '') {
        const q = this.searchQuery.toLowerCase().trim();
        filtered = filtered.filter(s => 
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.shortDesc.toLowerCase().includes(q) ||
          s.fullDesc.toLowerCase().includes(q) ||
          s.location.toLowerCase().includes(q) ||
          (s.tags && s.tags.some(t => t.toLowerCase().includes(q)))
        );
      }

      // Update count text
      if (DOM.helpResultsCount) {
        if (this.activeCategory === 'all' && (!this.searchQuery || !this.searchQuery.trim())) {
          DOM.helpResultsCount.textContent = `Showing all ${filtered.length} university support services`;
        } else if (this.activeCategory !== 'all') {
          DOM.helpResultsCount.textContent = `Showing ${filtered.length} services in ${this.activeCategory}`;
        } else {
          DOM.helpResultsCount.textContent = `Found ${filtered.length} matching services for "${this.searchQuery}"`;
        }
      }

      // Empty state
      if (filtered.length === 0) {
        DOM.helpServicesGrid.innerHTML = `
          <div class="onb-empty-state" style="grid-column: 1 / -1; padding: 32px 16px;">
            <span class="onb-empty-icon">🔍</span>
            <h4 class="onb-empty-title">No matching services found</h4>
            <p class="onb-empty-sub">We couldn't find any support desks matching "${this.searchQuery || this.activeCategory}". Try another term or reset filters.</p>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-help-empty-reset">
              <span>Reset All Filters</span>
            </button>
          </div>
        `;

        const resetBtn = document.getElementById('btn-help-empty-reset');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            this.clearFilters();
          });
        }
        return;
      }

      DOM.helpServicesGrid.innerHTML = filtered.map(srv => `
        <div class="help-service-card" id="card-${srv.id}" data-service-id="${srv.id}">
          <div>
            <div class="help-service-header">
              <span class="help-service-cat-badge">${srv.badge || srv.category}</span>
              <span class="help-verification-tag">DEMO PLACEHOLDER</span>
            </div>

            <h4 class="help-service-title">${srv.name}</h4>
            <p class="help-service-desc">${srv.shortDesc}</p>

            <div class="help-service-meta-box">
              <div class="help-meta-row">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <span><strong>Location:</strong> <span class="help-meta-val">${srv.location}</span></span>
              </div>
              <div class="help-meta-row">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                <span><strong>Hours:</strong> <span class="help-meta-val">${srv.hours}</span></span>
              </div>
            </div>
          </div>

          <div class="help-card-actions">
            <button type="button" class="btn btn-secondary btn-sm flex-1" data-action="view-service" data-service-id="${srv.id}">
              <span>View Details</span>
            </button>
            <button type="button" class="btn btn-glass btn-sm" data-action="navigate-service" data-service-id="${srv.id}" title="Navigate to ${srv.location}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>
              <span>Directions</span>
            </button>
          </div>
        </div>
      `).join('');
    },

    renderFAQs() {
      if (!DOM.helpFaqAccordion) return;
      DOM.helpFaqAccordion.innerHTML = this.faqs.map(faq => {
        const isOpen = this.expandedFaqId === faq.id ? 'active' : '';
        return `
          <div class="help-faq-item ${isOpen}" id="faq-item-${faq.id}" data-faq-id="${faq.id}">
            <button type="button" class="help-faq-question" data-action="toggle-faq" data-faq-id="${faq.id}" aria-expanded="${this.expandedFaqId === faq.id}">
              <div class="help-faq-q-left">
                <span class="help-faq-badge">${faq.category}</span>
                <span>${faq.question}</span>
              </div>
              <svg class="help-faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="help-faq-answer">
              <div class="help-faq-answer-inner">
                ${faq.answer}
              </div>
            </div>
          </div>
        `;
      }).join('');
    },

    renderFeedbackHistory() {
      if (!DOM.helpFeedbackHistory) return;
      if (!this.feedbackList || this.feedbackList.length === 0) {
        DOM.helpFeedbackHistory.innerHTML = `<span class="help-recent-empty">No feedback submitted yet in this session.</span>`;
        return;
      }

      DOM.helpFeedbackHistory.innerHTML = this.feedbackList.slice(0, 4).map(fb => {
        const starStr = '★'.repeat(fb.rating) + '☆'.repeat(5 - fb.rating);
        const timeFormatted = new Date(fb.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return `
          <div class="help-history-item">
            <div class="help-history-top">
              <span class="help-history-cat">${fb.category}</span>
              <span class="help-history-stars">${starStr}</span>
            </div>
            <p class="help-history-text">${fb.comment}</p>
            <span class="help-history-time">Recorded at ${timeFormatted} • Local Storage</span>
          </div>
        `;
      }).join('');
    },

    openServiceModal(serviceId) {
      const srv = this.services.find(s => s.id === serviceId);
      if (!srv) return;

      this.selectedService = srv;

      // Track recently viewed
      if (!this.recentServiceIds.includes(serviceId)) {
        this.recentServiceIds.unshift(serviceId);
        if (this.recentServiceIds.length > 6) this.recentServiceIds.pop();
        this.saveState();
        this.renderRecentlyViewed();
      }

      // Populate modal
      if (DOM.helpModalCatBadge) DOM.helpModalCatBadge.textContent = srv.category.toUpperCase();
      if (DOM.helpModalTitle) DOM.helpModalTitle.textContent = srv.name;
      if (DOM.helpModalDesc) DOM.helpModalDesc.textContent = srv.fullDesc;
      if (DOM.helpModalLoc) DOM.helpModalLoc.textContent = srv.location;
      if (DOM.helpModalHours) DOM.helpModalHours.textContent = srv.hours;
      if (DOM.helpModalPhone) DOM.helpModalPhone.textContent = srv.phone;
      if (DOM.helpModalEmail) DOM.helpModalEmail.textContent = srv.email;

      if (DOM.btnHelpModalNavigate) {
        DOM.btnHelpModalNavigate.setAttribute('data-target-loc', srv.location);
        DOM.btnHelpModalNavigate.setAttribute('data-building-code', srv.buildingCode || '');
      }

      if (DOM.modalHelpServiceDetail) {
        DOM.modalHelpServiceDetail.classList.remove('hidden');
      }
    },

    closeServiceModal() {
      if (DOM.modalHelpServiceDetail) {
        DOM.modalHelpServiceDetail.classList.add('hidden');
      }
      this.selectedService = null;
    },

    navigateToService(service) {
      if (!service) return;
      this.closeServiceModal();

      const buildingCode = service.buildingCode || '32';
      showToast(`Navigating to ${service.name} at Block ${buildingCode}...`, 'info');

      // Seamlessly switch to Campus Navigator
      switchTab('tab-campus-navigator');
      const nodeEl = document.querySelector(`.map-node[data-node="${buildingCode}"]`);
      if (nodeEl) nodeEl.click();
    },

    toggleFaq(faqId) {
      this.expandedFaqId = (this.expandedFaqId === faqId) ? null : faqId;
      this.renderFAQs();
    },

    setRating(rating) {
      this.selectedRating = rating;
      const labels = {
        1: '1 Star (Needs Improvement)',
        2: '2 Stars (Fair)',
        3: '3 Stars (Satisfactory)',
        4: '4 Stars (Very Good)',
        5: '5 Stars (Excellent)'
      };

      if (DOM.helpRatingLabel) {
        DOM.helpRatingLabel.textContent = labels[rating] || `${rating} Stars`;
      }

      if (DOM.helpRatingStars) {
        const starBtns = DOM.helpRatingStars.querySelectorAll('.help-star-btn');
        starBtns.forEach(btn => {
          const r = parseInt(btn.getAttribute('data-rating'), 10);
          btn.classList.toggle('active', r <= rating);
        });
      }
    },

    submitFeedback(e) {
      e.preventDefault();
      if (!DOM.helpFeedbackText) return;

      const text = DOM.helpFeedbackText.value.trim();
      if (text.length < 10) {
        showToast('Please enter at least 10 characters describing your feedback or issue.', 'error');
        DOM.helpFeedbackText.focus();
        return;
      }

      const category = DOM.helpFeedbackCat ? DOM.helpFeedbackCat.value : 'Help Centre Experience';

      const entry = {
        id: `fb-${Date.now()}`,
        rating: this.selectedRating,
        category: category,
        comment: text,
        timestamp: new Date().toISOString()
      };

      this.feedbackList.unshift(entry);
      if (this.feedbackList.length > 20) this.feedbackList.pop();

      this.saveState();
      this.renderFeedbackHistory();

      DOM.helpFeedbackForm.reset();
      this.setRating(5);
      if (DOM.helpCharCounter) DOM.helpCharCounter.textContent = '0 / 200 min';

      showToast('Thank you! Your feedback has been recorded locally in browser storage.', 'success');
    },

    clearFilters() {
      this.activeCategory = 'all';
      this.searchQuery = '';
      if (DOM.helpSearchInput) DOM.helpSearchInput.value = '';
      if (DOM.helpSearchClear) DOM.helpSearchClear.classList.add('hidden');
      this.renderCategoriesGrid();
      this.renderCategoryPills();
      this.renderServiceDirectory();
    },

    clearRecentlyViewed() {
      this.recentServiceIds = [];
      this.saveState();
      this.renderRecentlyViewed();
      showToast('Recently viewed services history cleared.', 'info');
    },

    bindEvents() {
      // Search input
      if (DOM.helpSearchInput) {
        DOM.helpSearchInput.addEventListener('input', (e) => {
          this.searchQuery = e.target.value;
          if (DOM.helpSearchClear) {
            DOM.helpSearchClear.classList.toggle('hidden', this.searchQuery === '');
          }
          this.renderServiceDirectory();
        });
      }

      // Search clear
      if (DOM.helpSearchClear) {
        DOM.helpSearchClear.addEventListener('click', () => {
          if (DOM.helpSearchInput) DOM.helpSearchInput.value = '';
          this.searchQuery = '';
          DOM.helpSearchClear.classList.add('hidden');
          this.renderServiceDirectory();
        });
      }

      // Popular topics delegation
      if (DOM.helpPopularTopics) {
        DOM.helpPopularTopics.addEventListener('click', (e) => {
          const chip = e.target.closest('.help-topic-chip');
          if (!chip) return;
          const query = chip.getAttribute('data-query');
          if (query) {
            this.searchQuery = query;
            if (DOM.helpSearchInput) DOM.helpSearchInput.value = query;
            if (DOM.helpSearchClear) DOM.helpSearchClear.classList.remove('hidden');
            this.renderServiceDirectory();
            const dirSection = document.getElementById('help-directory-section');
            if (dirSection) dirSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }

      // Frequently accessed cards delegation
      if (DOM.helpFreqContainer) {
        DOM.helpFreqContainer.addEventListener('click', (e) => {
          const card = e.target.closest('.help-freq-card');
          if (!card) return;
          const srvId = card.getAttribute('data-service-id');
          if (srvId) this.openServiceModal(srvId);
        });
      }

      // Recently viewed delegation
      if (DOM.helpRecentContainer) {
        DOM.helpRecentContainer.addEventListener('click', (e) => {
          const pill = e.target.closest('.help-recent-pill');
          if (!pill) return;
          const srvId = pill.getAttribute('data-service-id');
          if (srvId) this.openServiceModal(srvId);
        });
      }

      // Clear recent services
      if (DOM.btnClearRecentServices) {
        DOM.btnClearRecentServices.addEventListener('click', () => {
          this.clearRecentlyViewed();
        });
      }

      // Categories grid delegation
      if (DOM.helpCategoriesGrid) {
        DOM.helpCategoriesGrid.addEventListener('click', (e) => {
          const card = e.target.closest('.help-cat-card');
          if (!card) return;
          const catName = card.getAttribute('data-cat-name');
          if (catName) {
            this.activeCategory = catName;
            this.renderCategoriesGrid();
            this.renderCategoryPills();
            this.renderServiceDirectory();
            const dirSection = document.getElementById('help-directory-section');
            if (dirSection) dirSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }

      // Category filter pills delegation
      if (DOM.helpCategoryPills) {
        DOM.helpCategoryPills.addEventListener('click', (e) => {
          const pill = e.target.closest('.help-cat-pill');
          if (!pill) return;
          const catFilter = pill.getAttribute('data-cat-filter');
          if (catFilter) {
            this.activeCategory = catFilter;
            this.renderCategoriesGrid();
            this.renderCategoryPills();
            this.renderServiceDirectory();
          }
        });
      }

      // Services grid action delegation
      if (DOM.helpServicesGrid) {
        DOM.helpServicesGrid.addEventListener('click', (e) => {
          const viewBtn = e.target.closest('[data-action="view-service"]');
          const navBtn = e.target.closest('[data-action="navigate-service"]');
          const card = e.target.closest('.help-service-card');

          if (viewBtn) {
            const srvId = viewBtn.getAttribute('data-service-id');
            this.openServiceModal(srvId);
          } else if (navBtn) {
            const srvId = navBtn.getAttribute('data-service-id');
            const srv = this.services.find(s => s.id === srvId);
            if (srv) this.navigateToService(srv);
          } else if (card) {
            const srvId = card.getAttribute('data-service-id');
            if (srvId) this.openServiceModal(srvId);
          }
        });
      }

      // FAQ accordion delegation
      if (DOM.helpFaqAccordion) {
        DOM.helpFaqAccordion.addEventListener('click', (e) => {
          const qBtn = e.target.closest('[data-action="toggle-faq"]');
          if (!qBtn) return;
          const faqId = qBtn.getAttribute('data-faq-id');
          if (faqId) this.toggleFaq(faqId);
        });
      }

      // Star rating buttons
      if (DOM.helpRatingStars) {
        DOM.helpRatingStars.addEventListener('click', (e) => {
          const starBtn = e.target.closest('.help-star-btn');
          if (!starBtn) return;
          const rating = parseInt(starBtn.getAttribute('data-rating'), 10);
          if (rating) this.setRating(rating);
        });
      }

      // Feedback text counter
      if (DOM.helpFeedbackText && DOM.helpCharCounter) {
        DOM.helpFeedbackText.addEventListener('input', (e) => {
          const len = e.target.value.length;
          DOM.helpCharCounter.textContent = `${len} / 200 min`;
          DOM.helpCharCounter.style.color = len >= 10 ? '#10b981' : 'var(--text-muted)';
        });
      }

      // Feedback form submit
      if (DOM.helpFeedbackForm) {
        DOM.helpFeedbackForm.addEventListener('submit', (e) => {
          this.submitFeedback(e);
        });
      }

      // Modal directions button
      if (DOM.btnHelpModalNavigate) {
        DOM.btnHelpModalNavigate.addEventListener('click', () => {
          if (this.selectedService) {
            this.navigateToService(this.selectedService);
          }
        });
      }

      // Modal feedback shortcut
      if (DOM.btnHelpModalFeedback) {
        DOM.btnHelpModalFeedback.addEventListener('click', () => {
          this.closeServiceModal();
          const fbSection = document.getElementById('help-feedback-section');
          if (fbSection) fbSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }

      // Launch SOS desk from Help Centre
      if (DOM.btnHelpLaunchSos) {
        DOM.btnHelpLaunchSos.addEventListener('click', () => {
          if (DOM.modalSos) DOM.modalSos.classList.remove('hidden');
        });
      }
    }
  };

  // =========================================================================
  // 13C. STUDENT PROFILE & SETTINGS MODULE
  // =========================================================================
  const ProfileModule = {
    STORAGE_PROFILE_KEY: 'lpu_navkit_profile_v1',
    STORAGE_PREF_KEY: 'lpu_navkit_preferences_v1',
    selectedAvatarPath: null,

    init: function() {
      this.loadState();
      this.applyPreferencesToUI();
      this.renderAll();
      this.bindEvents();
    },

    loadState: function() {
      try {
        const savedProf = localStorage.getItem(this.STORAGE_PROFILE_KEY);
        if (savedProf) {
          const parsed = JSON.parse(savedProf);
          state.currentUser = Object.assign({}, state.currentUser, parsed);
        }
      } catch (e) {
        console.warn('Could not parse saved student profile:', e);
      }

      try {
        const savedPref = localStorage.getItem(this.STORAGE_PREF_KEY);
        if (savedPref) {
          const parsed = JSON.parse(savedPref);
          state.preferences = Object.assign({}, state.preferences, parsed);
        }
      } catch (e) {
        console.warn('Could not parse saved user preferences:', e);
      }

      this.selectedAvatarPath = state.currentUser.avatar || 'assets/images/student-avatar.svg';
    },

    saveProfileState: function() {
      try {
        localStorage.setItem(this.STORAGE_PROFILE_KEY, JSON.stringify(state.currentUser));
      } catch (e) {
        console.warn('Could not persist student profile:', e);
      }
    },

    savePreferencesState: function() {
      try {
        localStorage.setItem(this.STORAGE_PREF_KEY, JSON.stringify(state.preferences));
      } catch (e) {
        console.warn('Could not persist preferences:', e);
      }
    },

    calculateCompletion: function() {
      const u = state.currentUser;
      const fields = [
        u.name,
        u.regNumber,
        u.program,
        u.school,
        u.semester,
        u.residence,
        u.residence === 'hosteller' ? (u.hostelDetail || (u.hostelBlock && u.hostelRoom)) : u.commuterRoute,
        u.email,
        u.phone
      ];

      const filled = fields.filter(val => val && String(val).trim().length > 0).length;
      const total = fields.length;
      const percent = Math.round((filled / total) * 100);
      return { percent, filled, total };
    },

    renderAll: function() {
      this.renderOverview();
      this.renderStats();
      this.renderEditForm();
      this.renderPreferences();
    },

    renderOverview: function() {
      const u = state.currentUser;
      if (typeof IntegratedAppModule !== 'undefined' && typeof IntegratedAppModule.renderWelcomeHero === 'function') {
        IntegratedAppModule.renderWelcomeHero();
      }
      if (DOM.profCardAvatar) DOM.profCardAvatar.src = u.avatar || 'assets/images/student-avatar.svg';
      if (DOM.profCardName) DOM.profCardName.textContent = u.name || 'Aarav Sharma';
      if (DOM.profCardReg) DOM.profCardReg.textContent = u.regNumber || '12214589';
      if (DOM.profCardProgram) DOM.profCardProgram.textContent = u.program || 'B.Tech (CSE - AI & ML)';
      if (DOM.profCardSchool) DOM.profCardSchool.textContent = u.school || 'School of Computer Science & Engg';
      if (DOM.profCardSemester) DOM.profCardSemester.textContent = u.semester || 'Semester 3 (Fall 2024)';

      let resLabel = '';
      if (u.residence === 'hosteller') {
        const blk = u.hostelBlock || 'BH-4';
        const rm = u.hostelRoom || 'Room 412';
        resLabel = `Hosteller: ${blk} ${rm}`;
      } else {
        resLabel = `Day-Scholar: ${u.commuterRoute || 'Route S-1 (Phagwara Express)'}`;
      }
      if (DOM.profCardResidence) DOM.profCardResidence.textContent = resLabel;

      // Update Topbar avatar & name synchronization
      if (DOM.topbarQuickAvatar) DOM.topbarQuickAvatar.src = u.avatar || 'assets/images/student-avatar.svg';
      const topbarAvatar = document.querySelector('#topbar-profile-trigger .topbar-avatar');
      if (topbarAvatar) topbarAvatar.src = u.avatar || 'assets/images/student-avatar.svg';
      if (DOM.displayUserName) DOM.displayUserName.textContent = u.name ? u.name.split(' ')[0] : 'Aarav';

      // Completion telemetry
      const comp = this.calculateCompletion();
      if (DOM.profCompletionPct) DOM.profCompletionPct.textContent = comp.percent + '%';
      if (DOM.profCompletionFill) DOM.profCompletionFill.style.width = comp.percent + '%';
      if (DOM.profCompletionText) {
        DOM.profCompletionText.textContent = comp.percent === 100 
          ? '9 of 9 profile credentials verified and active' 
          : `${comp.filled} of ${comp.total} credentials configured (${comp.percent}%)`;
      }
    },

    renderStats: function() {
      // 1. Onboarding completion
      if (DOM.profStatOnboarding) {
        if (typeof OnboardingModule !== 'undefined' && typeof OnboardingModule.calculateStats === 'function') {
          const stats = OnboardingModule.calculateStats();
          DOM.profStatOnboarding.textContent = `${stats.percent}% (${stats.completed}/${stats.total})`;
        } else {
          DOM.profStatOnboarding.textContent = '80% (12/15)';
        }
      }

      // 2. Classroom searches
      if (DOM.profStatSearches) {
        const count = state.recentClassroomSearches ? state.recentClassroomSearches.length : 5;
        DOM.profStatSearches.textContent = `${count} Rooms`;
      }

      // 3. Help Centre services accessed
      if (DOM.profStatServices) {
        let count = 4;
        if (typeof HelpCentreModule !== 'undefined' && Array.isArray(HelpCentreModule.recentServiceIds)) {
          count = HelpCentreModule.recentServiceIds.length || 4;
        }
        DOM.profStatServices.textContent = `${count} Desks`;
      }

      // 4. Saved destinations / Waypoints
      if (DOM.profStatWaypoints) {
        DOM.profStatWaypoints.textContent = '4 Hubs';
      }
    },

    renderEditForm: function() {
      const u = state.currentUser;
      if (DOM.inputProfName) DOM.inputProfName.value = u.name || '';
      if (DOM.inputProfReg) DOM.inputProfReg.value = u.regNumber || '12214589';
      if (DOM.inputProfProgram) DOM.inputProfProgram.value = u.program || '';
      if (DOM.inputProfSchool) DOM.inputProfSchool.value = u.school || '';
      if (DOM.inputProfSemester) DOM.inputProfSemester.value = u.semester || 'Semester 3 (Fall 2024)';

      this.selectedAvatarPath = u.avatar || 'assets/images/student-avatar.svg';
      this.updateAvatarSelection(this.selectedAvatarPath);

      // Residence radio
      const hostellerRadio = document.getElementById('residence-hosteller');
      const dsRadio = document.getElementById('residence-day-scholar');
      if (u.residence === 'day-scholar') {
        if (dsRadio) dsRadio.checked = true;
        if (DOM.profHostelFields) DOM.profHostelFields.classList.add('hidden');
        if (DOM.profDayScholarFields) DOM.profDayScholarFields.classList.remove('hidden');
      } else {
        if (hostellerRadio) hostellerRadio.checked = true;
        if (DOM.profHostelFields) DOM.profHostelFields.classList.remove('hidden');
        if (DOM.profDayScholarFields) DOM.profDayScholarFields.classList.add('hidden');
      }

      if (DOM.inputProfHostelBlock) DOM.inputProfHostelBlock.value = u.hostelBlock || 'BH-4';
      if (DOM.inputProfHostelRoom) DOM.inputProfHostelRoom.value = u.hostelRoom || 'Room 412';
      if (DOM.inputProfBusRoute) DOM.inputProfBusRoute.value = u.commuterRoute || 'Route S-1 (Phagwara Express)';
      if (DOM.inputProfEmail) DOM.inputProfEmail.value = u.email || 'aarav.12214589@lpu.in';
      if (DOM.inputProfPhone) DOM.inputProfPhone.value = u.phone || '+91 98765 43210';
      if (DOM.inputProfEmergency) DOM.inputProfEmergency.value = u.emergencyContact || '+91 91234 56789 (Parent)';
    },

    updateAvatarSelection: function(avatarPath) {
      this.selectedAvatarPath = avatarPath;
      const opts = document.querySelectorAll('.prof-avatar-opt');
      opts.forEach(opt => {
        if (opt.getAttribute('data-avatar') === avatarPath) {
          opt.classList.add('active');
        } else {
          opt.classList.remove('active');
        }
      });
    },

    renderPreferences: function() {
      const p = state.preferences;

      // Swatches
      const swatches = document.querySelectorAll('#pref-accent-picker .accent-btn');
      swatches.forEach(btn => {
        if (btn.getAttribute('data-accent') === p.accent) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      // OLED & High Contrast
      if (DOM.prefOledMode) DOM.prefOledMode.checked = !!p.oledMode;
      if (DOM.prefHighContrast) DOM.prefHighContrast.checked = !!p.highContrast;

      // Nav Mode
      const navModes = document.querySelectorAll('#pref-nav-modes .pref-nav-mode-item');
      navModes.forEach(item => {
        const radio = item.querySelector('input[type="radio"]');
        if (radio) {
          radio.checked = (radio.value === p.navMode);
          if (radio.checked) item.classList.add('active');
          else item.classList.remove('active');
        }
      });

      // Notifications
      if (DOM.prefNotifSchedule) DOM.prefNotifSchedule.checked = (p.notifSchedule !== false);
      if (DOM.prefNotifShuttle) DOM.prefNotifShuttle.checked = (p.notifShuttle !== false);
      if (DOM.prefNotifOnboarding) DOM.prefNotifOnboarding.checked = (p.notifOnboarding !== false);
      if (DOM.prefNotifEmergency) DOM.prefNotifEmergency.checked = (p.notifEmergency !== false);

      // Dashboard Widgets
      if (DOM.prefWidgetOnboarding) DOM.prefWidgetOnboarding.checked = (p.showOnboardingWidget !== false);
      if (DOM.prefWidgetClass) DOM.prefWidgetClass.checked = (p.showNextClassWidget !== false);
      if (DOM.prefWidgetHelp) DOM.prefWidgetHelp.checked = (p.showHelpWidget !== false);

      // Language
      if (DOM.prefLanguageSelect) DOM.prefLanguageSelect.value = p.language || 'en';
    },

    applyPreferencesToUI: function() {
      const p = state.preferences;

      // 1. Accent colors
      document.body.classList.remove('accent-violet', 'accent-emerald', 'accent-monochrome');
      if (p.accent && p.accent !== 'cyan') {
        document.body.classList.add('accent-' + p.accent);
      }

      // 2. OLED Pure Black
      if (p.oledMode) {
        document.body.classList.add('oled-black-theme');
      } else {
        document.body.classList.remove('oled-black-theme');
      }

      // 3. High Contrast
      if (p.highContrast) {
        document.body.classList.add('high-contrast-mode');
      } else {
        document.body.classList.remove('high-contrast-mode');
      }

      // 4. Widget Visibility on Home Dashboard
      if (DOM.homeOnboardingWidget) {
        DOM.homeOnboardingWidget.style.display = (p.showOnboardingWidget !== false) ? '' : 'none';
      }
      const nextClassCard = document.querySelector('.next-class-card');
      if (nextClassCard) {
        nextClassCard.style.display = (p.showNextClassWidget !== false) ? '' : 'none';
      }
      if (DOM.homeHelpWidget) {
        DOM.homeHelpWidget.style.display = (p.showHelpWidget !== false) ? '' : 'none';
      }
    },

    saveProfileFromForm: function() {
      const name = DOM.inputProfName ? DOM.inputProfName.value.trim() : '';
      const program = DOM.inputProfProgram ? DOM.inputProfProgram.value.trim() : '';
      const school = DOM.inputProfSchool ? DOM.inputProfSchool.value.trim() : '';
      const semester = DOM.inputProfSemester ? DOM.inputProfSemester.value : 'Semester 3 (Fall 2024)';
      const email = DOM.inputProfEmail ? DOM.inputProfEmail.value.trim() : '';
      const phone = DOM.inputProfPhone ? DOM.inputProfPhone.value.trim() : '';
      const emergency = DOM.inputProfEmergency ? DOM.inputProfEmergency.value.trim() : '';

      // Selected avatar
      const avatar = this.selectedAvatarPath || state.currentUser.avatar || 'assets/images/student-avatar.svg';

      // Residence
      const checkedRes = document.querySelector('input[name="residence-type"]:checked');
      const residence = checkedRes ? checkedRes.value : 'hosteller';
      const hostelBlock = DOM.inputProfHostelBlock ? DOM.inputProfHostelBlock.value.trim() : '';
      const hostelRoom = DOM.inputProfHostelRoom ? DOM.inputProfHostelRoom.value.trim() : '';
      const commuterRoute = DOM.inputProfBusRoute ? DOM.inputProfBusRoute.value.trim() : '';

      // Input Validation
      if (!name || name.length < 2) {
        showToast('Please enter a valid student name (at least 2 characters).', 'error');
        if (DOM.inputProfName) DOM.inputProfName.focus();
        return;
      }

      if (email && (!email.includes('@') || !email.includes('.'))) {
        showToast('Please enter a valid email address (e.g. name@lpu.in).', 'error');
        if (DOM.inputProfEmail) DOM.inputProfEmail.focus();
        return;
      }

      if (phone && phone.replace(/[^0-9]/g, '').length < 8) {
        showToast('Please provide a valid phone contact number.', 'error');
        if (DOM.inputProfPhone) DOM.inputProfPhone.focus();
        return;
      }

      // Update state
      state.currentUser.name = name;
      state.currentUser.avatar = avatar;
      state.currentUser.program = program;
      state.currentUser.school = school;
      state.currentUser.semester = semester;
      state.currentUser.residence = residence;
      state.currentUser.hostelBlock = hostelBlock;
      state.currentUser.hostelRoom = hostelRoom;
      state.currentUser.commuterRoute = commuterRoute;
      state.currentUser.email = email;
      state.currentUser.phone = phone;
      state.currentUser.emergencyContact = emergency;

      this.saveProfileState();
      this.renderOverview();
      this.renderStats();

      // Hide edit form
      if (DOM.profileEditForm) {
        DOM.profileEditForm.classList.add('hidden');
      }
      showToast('Profile credentials saved and updated in local storage.', 'success');
    },

    bindEvents: function() {
      const self = this;

      // Sub-nav back button
      if (DOM.profBackBtn) {
        DOM.profBackBtn.addEventListener('click', () => {
          switchTab(state.previousTab || 'tab-home');
        });
      }

      // Edit toggle buttons
      const toggleEditForm = () => {
        if (DOM.profileEditForm) {
          DOM.profileEditForm.classList.toggle('hidden');
          if (!DOM.profileEditForm.classList.contains('hidden')) {
            self.renderEditForm();
            DOM.profileEditForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      };

      if (DOM.btnToggleEditMode) DOM.btnToggleEditMode.addEventListener('click', toggleEditForm);
      if (DOM.btnHeaderEditProfile) DOM.btnHeaderEditProfile.addEventListener('click', toggleEditForm);
      if (DOM.btnTriggerEditFromComp) DOM.btnTriggerEditFromComp.addEventListener('click', toggleEditForm);

      // Cancel button
      if (DOM.btnCancelEditProfile) {
        DOM.btnCancelEditProfile.addEventListener('click', () => {
          if (DOM.profileEditForm) DOM.profileEditForm.classList.add('hidden');
          showToast('Profile modifications discarded.', 'info');
        });
      }

      // Avatar picker options
      const avatarOpts = document.querySelectorAll('.prof-avatar-opt');
      avatarOpts.forEach(btn => {
        btn.addEventListener('click', () => {
          const av = btn.getAttribute('data-avatar');
          self.updateAvatarSelection(av);
        });
      });

      // Residence type radio changes
      const resRadios = document.querySelectorAll('input[name="residence-type"]');
      resRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
          if (DOM.profHostelFields && DOM.profDayScholarFields) {
            if (e.target.value === 'hosteller') {
              DOM.profHostelFields.classList.remove('hidden');
              DOM.profDayScholarFields.classList.add('hidden');
            } else {
              DOM.profHostelFields.classList.add('hidden');
              DOM.profDayScholarFields.classList.remove('hidden');
            }
          }
        });
      });

      // Save Profile Form Submit
      if (DOM.profileEditForm) {
        DOM.profileEditForm.addEventListener('submit', (e) => {
          e.preventDefault();
          self.saveProfileFromForm();
        });
      }

      // Preferences: Accent Swatches
      const swatches = document.querySelectorAll('#pref-accent-picker .accent-btn');
      swatches.forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = btn.getAttribute('data-accent') || 'cyan';
          state.preferences.accent = chosen;
          self.savePreferencesState();
          self.applyPreferencesToUI();
          self.renderPreferences();
          showToast(`Theme accent set to ${chosen.toUpperCase()}.`, 'success');
        });
      });

      // Preferences: OLED Mode Toggle
      if (DOM.prefOledMode) {
        DOM.prefOledMode.addEventListener('change', (e) => {
          state.preferences.oledMode = e.target.checked;
          self.savePreferencesState();
          self.applyPreferencesToUI();
          showToast(e.target.checked ? 'Pure Black OLED mode engaged.' : 'OLED mode disengaged.', 'info');
        });
      }

      // Preferences: High Contrast Toggle
      if (DOM.prefHighContrast) {
        DOM.prefHighContrast.addEventListener('change', (e) => {
          state.preferences.highContrast = e.target.checked;
          self.savePreferencesState();
          self.applyPreferencesToUI();
          showToast(e.target.checked ? 'High contrast accessibility borders active.' : 'High contrast disabled.', 'info');
        });
      }

      // Preferences: Nav Mode
      const navModes = document.querySelectorAll('#pref-nav-modes .pref-nav-mode-item');
      navModes.forEach(item => {
        item.addEventListener('click', () => {
          const radio = item.querySelector('input[type="radio"]');
          if (radio) {
            radio.checked = true;
            state.preferences.navMode = radio.value;
            self.savePreferencesState();
            self.renderPreferences();
            showToast(`Preferred navigation mode: ${radio.value.toUpperCase()}`, 'info');
          }
        });
      });

      // Preferences: Notifications
      if (DOM.prefNotifSchedule) {
        DOM.prefNotifSchedule.addEventListener('change', (e) => {
          state.preferences.notifSchedule = e.target.checked;
          self.savePreferencesState();
        });
      }
      if (DOM.prefNotifShuttle) {
        DOM.prefNotifShuttle.addEventListener('change', (e) => {
          state.preferences.notifShuttle = e.target.checked;
          self.savePreferencesState();
        });
      }
      if (DOM.prefNotifOnboarding) {
        DOM.prefNotifOnboarding.addEventListener('change', (e) => {
          state.preferences.notifOnboarding = e.target.checked;
          self.savePreferencesState();
        });
      }
      if (DOM.prefNotifEmergency) {
        DOM.prefNotifEmergency.addEventListener('change', (e) => {
          state.preferences.notifEmergency = e.target.checked;
          self.savePreferencesState();
        });
      }

      // Preferences: Dashboard Widgets
      if (DOM.prefWidgetOnboarding) {
        DOM.prefWidgetOnboarding.addEventListener('change', (e) => {
          state.preferences.showOnboardingWidget = e.target.checked;
          self.savePreferencesState();
          self.applyPreferencesToUI();
          showToast(e.target.checked ? 'Onboarding assistant pinned to Home.' : 'Onboarding widget hidden from Home.', 'info');
        });
      }
      if (DOM.prefWidgetClass) {
        DOM.prefWidgetClass.addEventListener('change', (e) => {
          state.preferences.showNextClassWidget = e.target.checked;
          self.savePreferencesState();
          self.applyPreferencesToUI();
          showToast(e.target.checked ? 'Live Class card visible.' : 'Live Class card hidden from Home.', 'info');
        });
      }
      if (DOM.prefWidgetHelp) {
        DOM.prefWidgetHelp.addEventListener('change', (e) => {
          state.preferences.showHelpWidget = e.target.checked;
          self.savePreferencesState();
          self.applyPreferencesToUI();
          showToast(e.target.checked ? 'Help Centre widget visible.' : 'Help Centre widget hidden from Home.', 'info');
        });
      }

      // Preferences: Language Select
      if (DOM.prefLanguageSelect) {
        DOM.prefLanguageSelect.addEventListener('change', (e) => {
          state.preferences.language = e.target.value;
          self.savePreferencesState();
          const langNames = { en: 'English', hi: 'हिन्दी (Hindi)', pa: 'ਪੰਜਾਬੀ (Punjabi)' };
          showToast(`Display language set to ${langNames[e.target.value] || 'English'}.`, 'info');
        });
      }

      // Demo Password Change Form
      if (DOM.profDemoPassForm) {
        DOM.profDemoPassForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const curr = DOM.inputCurrPass ? DOM.inputCurrPass.value.trim() : '';
          const next = DOM.inputNewPass ? DOM.inputNewPass.value.trim() : '';
          const confirm = DOM.inputConfirmPass ? DOM.inputConfirmPass.value.trim() : '';

          if (!curr) {
            showToast('Enter your current demonstration password.', 'error');
            if (DOM.inputCurrPass) DOM.inputCurrPass.focus();
            return;
          }
          if (!next || next.length < 6) {
            showToast('New password must be at least 6 characters long.', 'error');
            if (DOM.inputNewPass) DOM.inputNewPass.focus();
            return;
          }
          if (next !== confirm) {
            showToast('New password confirmation does not match.', 'error');
            if (DOM.inputConfirmPass) DOM.inputConfirmPass.focus();
            return;
          }

          // Successful demo simulation
          if (DOM.inputCurrPass) DOM.inputCurrPass.value = '';
          if (DOM.inputNewPass) DOM.inputNewPass.value = '';
          if (DOM.inputConfirmPass) DOM.inputConfirmPass.value = '';
          showToast('Demo Mode: Credentials validated client-side. Live backend not connected.', 'info');
        });
      }

      // About & Terms Modals
      if (DOM.btnOpenAboutModal && DOM.modalAboutNavkit) {
        DOM.btnOpenAboutModal.addEventListener('click', () => {
          DOM.modalAboutNavkit.classList.remove('hidden');
        });
      }
      if (DOM.btnOpenTermsModal && DOM.modalTermsNavkit) {
        DOM.btnOpenTermsModal.addEventListener('click', () => {
          DOM.modalTermsNavkit.classList.remove('hidden');
        });
      }

      // Logout Handlers (Confirm Modal)
      const openLogoutModal = () => {
        if (DOM.modalLogoutConfirm) {
          DOM.modalLogoutConfirm.classList.remove('hidden');
        }
      };

      if (DOM.btnHeaderLogout) DOM.btnHeaderLogout.addEventListener('click', openLogoutModal);
      if (DOM.btnOpenLogoutModal) DOM.btnOpenLogoutModal.addEventListener('click', openLogoutModal);

      if (DOM.btnConfirmLogout) {
        DOM.btnConfirmLogout.addEventListener('click', () => {
          if (DOM.modalLogoutConfirm) DOM.modalLogoutConfirm.classList.add('hidden');
          switchScreen('login-screen');
          switchTab('tab-home');
          showToast('Student session terminated. Demo profile stored in browser cache.', 'info');
        });
      }
    }
  };
  // =========================================================================
  // 13D. NOTIFICATIONS & CAMPUS ANNOUNCEMENTS MODULE
  // =========================================================================
  const NotificationModule = {
    STORAGE_NOTIFS_KEY: 'lpu_navkit_notifications_v1',
    STORAGE_PREFS_KEY: 'lpu_navkit_notif_prefs_v1',

    notifications: [],
    announcements: (typeof CAMPUS_ANNOUNCEMENTS !== 'undefined') ? CAMPUS_ANNOUNCEMENTS : [],
    preferences: Object.assign({}, typeof DEFAULT_NOTIF_PREFERENCES !== 'undefined' ? DEFAULT_NOTIF_PREFERENCES : {}),
    categories: (typeof NOTIFICATION_CATEGORIES !== 'undefined') ? NOTIFICATION_CATEGORIES : [],

    activeSegment: 'stream', // 'stream' or 'announcements'
    filterStatus: 'all',     // 'all', 'unread', 'read'
    filterCategory: 'all',   // 'all', 'academic', 'classroom', etc.
    searchQuery: '',
    selectedNotif: null,
    selectedAnnouncement: null,

    init: function() {
      this.loadState();
      this.syncOnboardingReminder();
      this.updateTopbarBadge();
      this.renderAll();
      this.bindEvents();
    },

    loadState: function() {
      try {
        const savedNotifs = localStorage.getItem(this.STORAGE_NOTIFS_KEY);
        if (savedNotifs) {
          this.notifications = JSON.parse(savedNotifs);
        } else if (typeof INITIAL_NOTIFICATIONS !== 'undefined') {
          // Clone default initial demonstration transmissions
          this.notifications = JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS));
        }
      } catch (e) {
        console.warn('Could not parse stored notifications:', e);
        this.notifications = (typeof INITIAL_NOTIFICATIONS !== 'undefined') ? JSON.parse(JSON.stringify(INITIAL_NOTIFICATIONS)) : [];
      }

      try {
        const savedPrefs = localStorage.getItem(this.STORAGE_PREFS_KEY);
        if (savedPrefs) {
          this.preferences = Object.assign({}, this.preferences, JSON.parse(savedPrefs));
        }
      } catch (e) {
        console.warn('Could not parse stored notification preferences:', e);
      }
    },

    saveState: function() {
      try {
        localStorage.setItem(this.STORAGE_NOTIFS_KEY, JSON.stringify(this.notifications));
      } catch (e) {
        console.warn('Could not persist notifications:', e);
      }

      try {
        localStorage.setItem(this.STORAGE_PREFS_KEY, JSON.stringify(this.preferences));
      } catch (e) {
        console.warn('Could not persist notification preferences:', e);
      }

      this.updateTopbarBadge();
    },

    syncOnboardingReminder: function() {
      if (typeof OnboardingModule === 'undefined' || typeof OnboardingModule.calculateStats !== 'function') {
        return;
      }

      const stats = OnboardingModule.calculateStats();
      const currentDay = (state.onboarding && state.onboarding.activeDay) ? state.onboarding.activeDay : 1;
      const pendingCount = stats.total - stats.completed;

      // Update in-page banner
      if (DOM.notifOnbDayLabel) {
        DOM.notifOnbDayLabel.textContent = `Day ${currentDay} of 15 Active`;
      }
      if (DOM.notifOnbBarFill) {
        DOM.notifOnbBarFill.style.width = `${stats.percent}%`;
      }
      if (DOM.notifOnbPctText) {
        DOM.notifOnbPctText.textContent = `${stats.percent}% Done`;
      }
      if (DOM.notifOnbTitle) {
        DOM.notifOnbTitle.textContent = stats.percent === 100
          ? 'Onboarding Milestones 100% Complete!'
          : 'First 15 Days Onboarding Checklist In Progress';
      }
      if (DOM.notifOnbSub) {
        DOM.notifOnbSub.textContent = stats.percent === 100
          ? 'Fantastic achievement! All orientation milestones have been verified.'
          : `You have ${pendingCount} pending orientation activities to review across campus facilities.`;
      }

      // Check if an onboarding notification item exists in this.notifications
      let onbNotif = this.notifications.find(n => n.id === 'notif-2' || n.category === 'onboarding');
      if (onbNotif) {
        if (stats.percent === 100) {
          onbNotif.title = 'Orientation Completed: 100% Verified';
          onbNotif.description = 'All 15-day onboarding tasks across academic, hostel, and IT services are done.';
          onbNotif.priority = 'low';
        } else {
          onbNotif.title = `Onboarding Checklist: ${pendingCount} Tasks Pending`;
          onbNotif.description = `Review Day ${currentDay} priorities: Document verification, campus ID & library activation.`;
          onbNotif.priority = 'high';
        }
      }
    },

    getFilteredNotifications: function() {
      return this.notifications.filter(n => {
        // 1. Channel preferences filter
        if (this.preferences[n.category] === false) {
          return false;
        }

        // 2. Status filter
        if (this.filterStatus === 'unread' && n.isRead) return false;
        if (this.filterStatus === 'read' && !n.isRead) return false;

        // 3. Category filter
        if (this.filterCategory !== 'all' && n.category !== this.filterCategory) return false;

        // 4. Search query filter
        if (this.searchQuery && this.searchQuery.trim().length > 0) {
          const q = this.searchQuery.toLowerCase().trim();
          const title = (n.title || '').toLowerCase();
          const desc = (n.description || '').toLowerCase();
          const detail = (n.detail || '').toLowerCase();
          const cat = (n.category || '').toLowerCase();
          if (!title.includes(q) && !desc.includes(q) && !detail.includes(q) && !cat.includes(q)) {
            return false;
          }
        }

        return true;
      });
    },

    getUnreadCount: function() {
      return this.notifications.filter(n => !n.isRead && this.preferences[n.category] !== false).length;
    },

    updateTopbarBadge: function() {
      const unreadCount = this.getUnreadCount();
      if (DOM.notifCountBadge) {
        DOM.notifCountBadge.textContent = unreadCount;
        DOM.notifCountBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
      }

      if (DOM.segUnreadPill) {
        DOM.segUnreadPill.textContent = unreadCount > 0 ? `${unreadCount} New` : '0 New';
      }

      if (DOM.btnNotifications) {
        if (unreadCount > 0) {
          DOM.btnNotifications.classList.add('has-unread');
          if (this.preferences.pulseAlert !== false) {
            DOM.btnNotifications.classList.add('bell-pulse');
          } else {
            DOM.btnNotifications.classList.remove('bell-pulse');
          }
        } else {
          DOM.btnNotifications.classList.remove('has-unread', 'bell-pulse');
        }
      }

      if (DOM.notifCountAll) DOM.notifCountAll.textContent = this.notifications.length;
      if (DOM.notifCountUnread) DOM.notifCountUnread.textContent = unreadCount;
      if (DOM.notifCountRead) DOM.notifCountRead.textContent = this.notifications.length - unreadCount;

      if (typeof IntegratedAppModule !== 'undefined' && typeof IntegratedAppModule.syncAllBadges === 'function') {
        IntegratedAppModule.syncAllBadges();
      }
    },

    formatTime: function(timestamp) {
      if (!timestamp) return 'Earlier';
      const diffMs = Date.now() - timestamp;
      const mins = Math.floor(diffMs / (1000 * 60));
      const hours = Math.floor(mins / 60);
      const days = Math.floor(hours / 24);

      if (mins < 5) return 'Just now';
      if (mins < 60) return `${mins} mins ago`;
      if (hours < 24) return `${hours} hr${hours > 1 ? 's' : ''} ago`;
      if (days === 1) return 'Yesterday';
      if (days < 7) return `${days} days ago`;
      return new Date(timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    },

    renderCardHTML: function(n) {
      const catObj = this.categories.find(c => c.id === n.category) || { name: 'Campus', icon: '⚡' };
      const prioClass = n.priority === 'high' ? 'priority-high' : (n.priority === 'medium' ? 'priority-med' : 'priority-low');
      const prioLabel = n.priority === 'high' ? 'HIGH PRIORITY' : (n.priority === 'medium' ? 'MEDIUM' : 'INFO');
      const timeStr = this.formatTime(n.timestamp);

      let actionBtnHTML = '';
      if (n.actionText) {
        actionBtnHTML = `
          <button type="button" class="notif-card-btn-action" data-notif-action="${n.id}">
            <span>${n.actionText}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        `;
      }

      return `
        <div class="notif-card ${n.isRead ? 'read' : 'unread'}" data-notif-id="${n.id}" id="notif-card-${n.id}">
          <div class="notif-card-header">
            <div class="notif-badges-wrap">
              <span class="notif-cat-badge">${catObj.icon} ${catObj.name}</span>
              <span class="notif-priority-badge ${prioClass}">${prioLabel}</span>
            </div>
            <div class="notif-time-wrap">
              <span class="notif-time">${timeStr}</span>
              ${!n.isRead ? '<span class="notif-unread-dot" title="Unread Transmission"></span>' : ''}
            </div>
          </div>

          <div class="notif-card-body" data-open-detail="${n.id}">
            <h4 class="notif-card-title">${n.title}</h4>
            <p class="notif-card-desc">${n.description}</p>
          </div>

          <div class="notif-card-footer">
            <div class="notif-card-primary-action">
              ${actionBtnHTML}
            </div>
            <div class="notif-card-secondary-actions">
              <button type="button" class="notif-card-icon-btn btn-toggle-read" data-toggle-read="${n.id}" title="${n.isRead ? 'Mark as Unread' : 'Mark as Read'}">
                ${n.isRead 
                  ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>'
                  : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
                }
              </button>
              <button type="button" class="notif-card-icon-btn btn-delete" data-delete-notif="${n.id}" title="Delete Notification">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          </div>
        </div>
      `;
    },

    renderStream: function() {
      const filtered = this.getFilteredNotifications();
      const now = Date.now();
      const oneDayMs = 1000 * 60 * 60 * 24;

      const todayList = [];
      const earlierList = [];

      filtered.forEach(n => {
        const isToday = n.group === 'today' || (now - n.timestamp) < oneDayMs;
        if (isToday) todayList.push(n);
        else earlierList.push(n);
      });

      // Populate Today list
      if (DOM.notifListToday) {
        DOM.notifListToday.innerHTML = todayList.map(n => this.renderCardHTML(n)).join('');
      }
      if (DOM.notifTodayCountBadge) {
        DOM.notifTodayCountBadge.textContent = `${todayList.length} Transmission${todayList.length !== 1 ? 's' : ''}`;
      }
      if (DOM.notifGroupTodayWrap) {
        DOM.notifGroupTodayWrap.style.display = todayList.length > 0 ? '' : 'none';
      }

      // Populate Earlier list
      if (DOM.notifListEarlier) {
        DOM.notifListEarlier.innerHTML = earlierList.map(n => this.renderCardHTML(n)).join('');
      }
      if (DOM.notifEarlierCountBadge) {
        DOM.notifEarlierCountBadge.textContent = `${earlierList.length} Transmission${earlierList.length !== 1 ? 's' : ''}`;
      }
      if (DOM.notifGroupEarlierWrap) {
        DOM.notifGroupEarlierWrap.style.display = earlierList.length > 0 ? '' : 'none';
      }

      // Empty State
      if (DOM.notifEmptyState) {
        if (filtered.length === 0) {
          DOM.notifEmptyState.classList.remove('hidden');
        } else {
          DOM.notifEmptyState.classList.add('hidden');
        }
      }
    },

    renderAnnouncements: function() {
      if (!DOM.announcementsListContainer) return;

      DOM.announcementsListContainer.innerHTML = this.announcements.map(ann => {
        let bannerHTML = '';
        if (ann.imageTag) {
          bannerHTML = `
            <div class="ann-banner-wrap">
              <img src="${ann.imageTag}" alt="${ann.title}" class="ann-banner-img">
            </div>
          `;
        }

        return `
          <article class="announcement-card" data-ann-id="${ann.id}">
            <div class="ann-card-header">
              <span class="${ann.badgeClass}">${ann.priority}</span>
              <span class="ann-date">${ann.date}</span>
            </div>
            ${bannerHTML}
            <div class="ann-card-body">
              <span class="ann-card-dept">${ann.department}</span>
              <h4 class="ann-card-title">${ann.title}</h4>
              <p class="ann-card-excerpt">${ann.excerpt}</p>
              <div class="ann-card-footer">
                <button type="button" class="ann-btn-read" data-open-ann="${ann.id}">
                  <span>Read Full Broadcast</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    },

    renderAll: function() {
      this.updateTopbarBadge();
      this.renderStream();
      this.renderAnnouncements();
    },

    markAsRead: function(id) {
      const n = this.notifications.find(item => item.id === id);
      if (n) {
        n.isRead = true;
        this.saveState();
        this.renderAll();
        showToast('Transmission marked as read.', 'info');
      }
    },

    markAsUnread: function(id) {
      const n = this.notifications.find(item => item.id === id);
      if (n) {
        n.isRead = false;
        this.saveState();
        this.renderAll();
        showToast('Transmission marked as unread.', 'info');
      }
    },

    markAllAsRead: function() {
      this.notifications.forEach(n => { n.isRead = true; });
      this.saveState();
      this.renderAll();
      showToast('All notifications marked as read.', 'success');
    },

    deleteNotification: function(id) {
      const idx = this.notifications.findIndex(item => item.id === id);
      if (idx !== -1) {
        this.notifications.splice(idx, 1);
        this.saveState();
        this.renderAll();
        showToast('Notification purged from local log.', 'info');
      }
    },

    clearHistory: function() {
      // Retain priority onboarding item if uncompleted
      this.notifications = this.notifications.filter(n => !n.isRead && n.priority === 'high');
      if (DOM.modalClearNotifsConfirm) DOM.modalClearNotifsConfirm.classList.add('hidden');
      this.saveState();
      this.renderAll();
      showToast('Notification transmission history cleared.', 'success');
    },

    openDetailModal: function(id) {
      const n = this.notifications.find(item => item.id === id);
      if (!n || !DOM.modalNotifDetail) return;

      this.selectedNotif = n;
      const catObj = this.categories.find(c => c.id === n.category) || { name: 'Campus', icon: '⚡' };

      if (DOM.modalNotifCatBadge) DOM.modalNotifCatBadge.textContent = `${catObj.icon} ${catObj.name}`;
      if (DOM.modalNotifPrioBadge) {
        DOM.modalNotifPrioBadge.className = 'notif-priority-badge ' + (n.priority === 'high' ? 'priority-high' : (n.priority === 'medium' ? 'priority-med' : 'priority-low'));
        DOM.modalNotifPrioBadge.textContent = n.priority.toUpperCase();
      }
      if (DOM.modalNotifDetailTitle) DOM.modalNotifDetailTitle.textContent = n.title;
      if (DOM.modalNotifTime) DOM.modalNotifTime.textContent = this.formatTime(n.timestamp);
      if (DOM.modalNotifBodyText) DOM.modalNotifBodyText.innerHTML = `<p>${n.detail || n.description}</p>`;

      if (DOM.btnNotifToggleRead) {
        DOM.btnNotifToggleRead.textContent = n.isRead ? 'Mark as Unread' : 'Mark as Read';
      }

      if (DOM.btnNotifDetailAction) {
        if (n.actionText) {
          DOM.btnNotifDetailAction.style.display = '';
          DOM.btnNotifDetailAction.textContent = n.actionText;
        } else {
          DOM.btnNotifDetailAction.style.display = 'none';
        }
      }

      // Auto mark as read on opening
      if (!n.isRead) {
        n.isRead = true;
        this.saveState();
        this.renderAll();
      }

      DOM.modalNotifDetail.classList.remove('hidden');
    },

    openAnnouncementModal: function(id) {
      const ann = this.announcements.find(a => a.id === id);
      if (!ann || !DOM.modalAnnouncementDetail) return;

      this.selectedAnnouncement = ann;
      if (DOM.modalAnnTitle) DOM.modalAnnTitle.textContent = ann.title;
      if (DOM.modalAnnDept) DOM.modalAnnDept.textContent = ann.department;
      if (DOM.modalAnnDate) DOM.modalAnnDate.textContent = ann.date;
      if (DOM.modalAnnBodyContent) DOM.modalAnnBodyContent.innerHTML = ann.content;

      if (DOM.modalAnnBannerWrap && DOM.modalAnnBannerImg) {
        if (ann.imageTag) {
          DOM.modalAnnBannerWrap.style.display = '';
          DOM.modalAnnBannerImg.src = ann.imageTag;
        } else {
          DOM.modalAnnBannerWrap.style.display = 'none';
        }
      }

      DOM.modalAnnouncementDetail.classList.remove('hidden');
    },

    executeAction: function(id) {
      const n = this.notifications.find(item => item.id === id);
      if (!n) return;

      if (DOM.modalNotifDetail) DOM.modalNotifDetail.classList.add('hidden');

      if (n.actionType === 'navigate_tab' && n.actionTab) {
        switchTab(n.actionTab);
        if (n.actionTab === 'tab-classroom-finder' && n.actionParam) {
          runClassroomSearch(n.actionParam, true);
        }
      } else if (n.actionType === 'view_announcement' && n.actionParam) {
        this.openAnnouncementModal(n.actionParam);
      }
    },

    bindEvents: function() {
      const self = this;

      // Sub-nav back button
      if (DOM.notifBackBtn) {
        DOM.notifBackBtn.addEventListener('click', () => {
          switchTab(state.previousTab || 'tab-home');
        });
      }

      // Mark All Read button
      if (DOM.btnNotifMarkAllRead) {
        DOM.btnNotifMarkAllRead.addEventListener('click', () => {
          self.markAllAsRead();
        });
      }

      // Clear Modal trigger
      if (DOM.btnNotifOpenClearModal && DOM.modalClearNotifsConfirm) {
        DOM.btnNotifOpenClearModal.addEventListener('click', () => {
          DOM.modalClearNotifsConfirm.classList.remove('hidden');
        });
      }

      if (DOM.btnConfirmClearHistory) {
        DOM.btnConfirmClearHistory.addEventListener('click', () => {
          self.clearHistory();
        });
      }

      // Settings Modal trigger
      if (DOM.btnNotifOpenSettings && DOM.modalNotifSettings) {
        DOM.btnNotifOpenSettings.addEventListener('click', () => {
          if (DOM.prefNotifAcademicToggle) DOM.prefNotifAcademicToggle.checked = (self.preferences.academic !== false);
          if (DOM.prefNotifOnboardingToggle) DOM.prefNotifOnboardingToggle.checked = (self.preferences.onboarding !== false);
          if (DOM.prefNotifAnnouncementsToggle) DOM.prefNotifAnnouncementsToggle.checked = (self.preferences.announcements !== false);
          if (DOM.prefNotifGeneralToggle) DOM.prefNotifGeneralToggle.checked = (self.preferences.general !== false);
          if (DOM.prefNotifPulseToggle) DOM.prefNotifPulseToggle.checked = (self.preferences.pulseAlert !== false);
          DOM.modalNotifSettings.classList.remove('hidden');
        });
      }

      if (DOM.btnSaveNotifSettings) {
        DOM.btnSaveNotifSettings.addEventListener('click', () => {
          if (DOM.prefNotifAcademicToggle) self.preferences.academic = DOM.prefNotifAcademicToggle.checked;
          if (DOM.prefNotifOnboardingToggle) self.preferences.onboarding = DOM.prefNotifOnboardingToggle.checked;
          if (DOM.prefNotifAnnouncementsToggle) self.preferences.announcements = DOM.prefNotifAnnouncementsToggle.checked;
          if (DOM.prefNotifGeneralToggle) self.preferences.general = DOM.prefNotifGeneralToggle.checked;
          if (DOM.prefNotifPulseToggle) self.preferences.pulseAlert = DOM.prefNotifPulseToggle.checked;

          self.saveState();
          self.renderAll();
          if (DOM.modalNotifSettings) DOM.modalNotifSettings.classList.add('hidden');
          showToast('Notification channel preferences saved.', 'success');
        });
      }

      if (DOM.btnResetNotifSettings) {
        DOM.btnResetNotifSettings.addEventListener('click', () => {
          self.preferences = Object.assign({}, typeof DEFAULT_NOTIF_PREFERENCES !== 'undefined' ? DEFAULT_NOTIF_PREFERENCES : {});
          if (DOM.prefNotifAcademicToggle) DOM.prefNotifAcademicToggle.checked = true;
          if (DOM.prefNotifOnboardingToggle) DOM.prefNotifOnboardingToggle.checked = true;
          if (DOM.prefNotifAnnouncementsToggle) DOM.prefNotifAnnouncementsToggle.checked = true;
          if (DOM.prefNotifGeneralToggle) DOM.prefNotifGeneralToggle.checked = true;
          if (DOM.prefNotifPulseToggle) DOM.prefNotifPulseToggle.checked = true;
          self.saveState();
          self.renderAll();
          showToast('Notification channels reset to defaults.', 'info');
        });
      }

      // Segment Toggle: Stream vs Announcements
      if (DOM.segNotifsStream && DOM.segAnnouncementsFeed) {
        DOM.segNotifsStream.addEventListener('click', () => {
          DOM.segNotifsStream.classList.add('active');
          DOM.segAnnouncementsFeed.classList.remove('active');
          if (DOM.panelNotifsStream) DOM.panelNotifsStream.classList.remove('hidden');
          if (DOM.panelAnnouncementsFeed) DOM.panelAnnouncementsFeed.classList.add('hidden');
          self.activeSegment = 'stream';
        });

        DOM.segAnnouncementsFeed.addEventListener('click', () => {
          DOM.segAnnouncementsFeed.classList.add('active');
          DOM.segNotifsStream.classList.remove('active');
          if (DOM.panelAnnouncementsFeed) DOM.panelAnnouncementsFeed.classList.remove('hidden');
          if (DOM.panelNotifsStream) DOM.panelNotifsStream.classList.add('hidden');
          self.activeSegment = 'announcements';
        });
      }

      // Status Filter Tabs
      const statusTabs = [
        { btn: DOM.notifStatusAll, status: 'all' },
        { btn: DOM.notifStatusUnread, status: 'unread' },
        { btn: DOM.notifStatusRead, status: 'read' }
      ];
      statusTabs.forEach(item => {
        if (item.btn) {
          item.btn.addEventListener('click', () => {
            statusTabs.forEach(t => { if (t.btn) t.btn.classList.remove('active'); });
            item.btn.classList.add('active');
            self.filterStatus = item.status;
            self.renderStream();
          });
        }
      });

      // Category Filter Pills
      if (DOM.notifCategoryPills) {
        DOM.notifCategoryPills.querySelectorAll('.notif-cat-pill').forEach(pill => {
          pill.addEventListener('click', () => {
            DOM.notifCategoryPills.querySelectorAll('.notif-cat-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            self.filterCategory = pill.getAttribute('data-notif-cat') || 'all';
            self.renderStream();
          });
        });
      }

      // Search Input
      if (DOM.notifSearchInput) {
        DOM.notifSearchInput.addEventListener('input', (e) => {
          const val = e.target.value.trim();
          self.searchQuery = val;
          if (DOM.notifSearchClear) {
            if (val.length > 0) DOM.notifSearchClear.classList.remove('hidden');
            else DOM.notifSearchClear.classList.add('hidden');
          }
          self.renderStream();
        });
      }

      if (DOM.notifSearchClear) {
        DOM.notifSearchClear.addEventListener('click', () => {
          if (DOM.notifSearchInput) DOM.notifSearchInput.value = '';
          self.searchQuery = '';
          DOM.notifSearchClear.classList.add('hidden');
          self.renderStream();
        });
      }

      // Reset filters button in empty state
      if (DOM.btnNotifResetFilters) {
        DOM.btnNotifResetFilters.addEventListener('click', () => {
          self.filterStatus = 'all';
          self.filterCategory = 'all';
          self.searchQuery = '';
          if (DOM.notifSearchInput) DOM.notifSearchInput.value = '';
          if (DOM.notifSearchClear) DOM.notifSearchClear.classList.add('hidden');

          statusTabs.forEach(t => { if (t.btn) t.btn.classList.remove('active'); });
          if (DOM.notifStatusAll) DOM.notifStatusAll.classList.add('active');

          if (DOM.notifCategoryPills) {
            DOM.notifCategoryPills.querySelectorAll('.notif-cat-pill').forEach(p => p.classList.remove('active'));
            const first = DOM.notifCategoryPills.querySelector('.notif-cat-pill[data-notif-cat="all"]');
            if (first) first.classList.add('active');
          }

          self.renderStream();
          showToast('Notification filters reset to All.', 'info');
        });
      }

      // Go to Onboarding button
      if (DOM.btnNotifGoOnboarding) {
        DOM.btnNotifGoOnboarding.addEventListener('click', () => {
          switchTab('tab-onboarding');
        });
      }

      // Delegation on Stream Cards List (for dynamically injected cards)
      const handleStreamCardClick = (e) => {
        // 1. Delete button
        const delBtn = e.target.closest('[data-delete-notif]');
        if (delBtn) {
          e.stopPropagation();
          const id = delBtn.getAttribute('data-delete-notif');
          self.deleteNotification(id);
          return;
        }

        // 2. Toggle Read button
        const toggleBtn = e.target.closest('[data-toggle-read]');
        if (toggleBtn) {
          e.stopPropagation();
          const id = toggleBtn.getAttribute('data-toggle-read');
          const n = self.notifications.find(item => item.id === id);
          if (n) {
            if (n.isRead) self.markAsUnread(id);
            else self.markAsRead(id);
          }
          return;
        }

        // 3. Card Action Button
        const actBtn = e.target.closest('[data-notif-action]');
        if (actBtn) {
          e.stopPropagation();
          const id = actBtn.getAttribute('data-notif-action');
          self.executeAction(id);
          return;
        }

        // 4. Click anywhere on card body or card to open detail modal
        const cardBody = e.target.closest('[data-open-detail]');
        if (cardBody) {
          const id = cardBody.getAttribute('data-open-detail');
          self.openDetailModal(id);
          return;
        }

        const card = e.target.closest('.notif-card');
        if (card) {
          const id = card.getAttribute('data-notif-id');
          if (id) self.openDetailModal(id);
        }
      };

      if (DOM.notifListToday) DOM.notifListToday.addEventListener('click', handleStreamCardClick);
      if (DOM.notifListEarlier) DOM.notifListEarlier.addEventListener('click', handleStreamCardClick);

      // Detail Modal buttons
      if (DOM.btnNotifToggleRead) {
        DOM.btnNotifToggleRead.addEventListener('click', () => {
          if (self.selectedNotif) {
            if (self.selectedNotif.isRead) self.markAsUnread(self.selectedNotif.id);
            else self.markAsRead(self.selectedNotif.id);
            DOM.btnNotifToggleRead.textContent = self.selectedNotif.isRead ? 'Mark as Unread' : 'Mark as Read';
          }
        });
      }

      if (DOM.btnNotifDeleteSingle) {
        DOM.btnNotifDeleteSingle.addEventListener('click', () => {
          if (self.selectedNotif) {
            self.deleteNotification(self.selectedNotif.id);
            if (DOM.modalNotifDetail) DOM.modalNotifDetail.classList.add('hidden');
          }
        });
      }

      if (DOM.btnNotifDetailAction) {
        DOM.btnNotifDetailAction.addEventListener('click', () => {
          if (self.selectedNotif) {
            self.executeAction(self.selectedNotif.id);
          }
        });
      }

      // Announcements List click delegation
      if (DOM.announcementsListContainer) {
        DOM.announcementsListContainer.addEventListener('click', (e) => {
          const readBtn = e.target.closest('[data-open-ann]');
          if (readBtn) {
            const annId = readBtn.getAttribute('data-open-ann');
            self.openAnnouncementModal(annId);
          }
        });
      }
    }
  };

  // =========================================================================
  // 14. EVENT LISTENERS INITIALIZATION
  // =========================================================================
  function initEventListeners() {
    // Bottom Navigation Bar tabs
    DOM.bottomNavBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        switchTab(targetTab);
      });
    });

    // Topbar Profile trigger
    if (DOM.topbarProfileTrigger) {
      DOM.topbarProfileTrigger.addEventListener('click', () => {
        switchTab('tab-profile');
      });
    }

    // Topbar Quick Profile Button (Top-Right Action Area)
    if (DOM.btnTopbarProfileQuick) {
      DOM.btnTopbarProfileQuick.addEventListener('click', () => {
        switchTab('tab-profile');
      });
    }

    // Quick Action Bar
    // Help Centre Triggers (MODULE: HELP CENTRE & STUDENT SUPPORT DIRECTORY)
    if (DOM.qaHelpCentre) {
      DOM.qaHelpCentre.addEventListener('click', () => {
        switchTab('tab-help-centre');
      });
    }

    if (DOM.btnHomeOpenHelp) {
      DOM.btnHomeOpenHelp.addEventListener('click', () => {
        switchTab('tab-help-centre');
      });
    }

    if (DOM.helpBackBtn) {
      DOM.helpBackBtn.addEventListener('click', () => {
        switchTab(state.previousTab || 'tab-home');
      });
    }

    if (DOM.btnHelpNavEmergency) {
      DOM.btnHelpNavEmergency.addEventListener('click', () => {
        if (DOM.modalSos) DOM.modalSos.classList.remove('hidden');
      });
    }

    if (DOM.btnHelpNavFeedback) {
      DOM.btnHelpNavFeedback.addEventListener('click', () => {
        const fbSection = document.getElementById('help-feedback-section');
        if (fbSection) fbSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // First 15 Days Onboarding triggers
    if (DOM.qaOnboarding) {
      DOM.qaOnboarding.addEventListener('click', () => {
        switchTab('tab-onboarding');
      });
    }

    if (DOM.btnTopbarOnboarding) {
      DOM.btnTopbarOnboarding.addEventListener('click', () => {
        switchTab('tab-onboarding');
      });
    }

    if (DOM.btnHomeOpenOnboarding) {
      DOM.btnHomeOpenOnboarding.addEventListener('click', () => {
        switchTab('tab-onboarding');
      });
    }

    if (DOM.onbBackBtn) {
      DOM.onbBackBtn.addEventListener('click', () => {
        switchTab(state.previousTab || 'tab-home');
      });
    }

    if (DOM.qaFindClass) {
      DOM.qaFindClass.addEventListener('click', () => {
        switchTab('tab-classroom-finder');
        runClassroomSearch('34-402', true);
      });
    }

    if (DOM.qaShuttlePulse) {
      DOM.qaShuttlePulse.addEventListener('click', () => {
        showToast('Shuttle S-1 is on route near Uni-Mall (Next in 3 mins).', 'info');
      });
    }

    if (DOM.qaRouteCalc) {
      DOM.qaRouteCalc.addEventListener('click', () => {
        openRouteNavigator('Main Gate 1', 'Central Library');
      });
    }

    if (DOM.qaSosHelp && DOM.modalSos) {
      DOM.qaSosHelp.addEventListener('click', () => {
        DOM.modalSos.classList.remove('hidden');
      });
    }

    const qaUnimall = document.getElementById('qa-unimall-hub');
    if (qaUnimall) {
      qaUnimall.addEventListener('click', () => {
        openRouteNavigator('Main Gate 1', 'Uni-Mall');
        showToast('Mapped route to Uni-Mall lifestyle plaza.', 'info');
      });
    }

    const qaLibrary = document.getElementById('qa-central-library');
    if (qaLibrary) {
      qaLibrary.addEventListener('click', () => {
        openRouteNavigator('Main Gate 1', 'Central Library');
        showToast('Mapped route to Central Library RFID bays.', 'info');
      });
    }

    // Next Class "Navigate to Room" button
    if (DOM.btnNavigateClass) {
      DOM.btnNavigateClass.addEventListener('click', () => {
        const target = DOM.btnNavigateClass.getAttribute('data-target') || 'Block 34, Room 402';
        openRouteNavigator('Uni-Mall', target);
      });
    }

    if (DOM.btnViewSyllabus) {
      DOM.btnViewSyllabus.addEventListener('click', () => {
        showToast('CSE316: Unit 4 (CPU Scheduling & Semaphore Synchronization) [Demo]', 'info');
      });
    }

    // Open route planner from schematic
    if (DOM.btnOpenRoutePlanner) {
      DOM.btnOpenRoutePlanner.addEventListener('click', () => {
        openRouteNavigator('Main Gate 1', 'Block 34, Room 402');
      });
    }

    // Interactive schematic map node pills
    DOM.mapNodes.forEach(node => {
      node.addEventListener('click', () => {
        const blockName = node.getAttribute('data-block');
        const matched = DEMO_CAMPUS_DATA.blocks.find(b => b.code.toLowerCase() === blockName.toLowerCase() || b.name.toLowerCase().includes(blockName.toLowerCase()));
        if (matched) {
          openBlockDetailModal(matched);
        } else {
          openRouteNavigator('Main Gate 1', blockName);
        }
      });
    });

    // Block buttons in horizontal scroll preview
    document.querySelectorAll('.btn-block-action').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target');
        const matched = DEMO_CAMPUS_DATA.blocks.find(b => b.code.toLowerCase() === target.toLowerCase() || b.name.toLowerCase() === target.toLowerCase());
        if (matched) {
          openBlockDetailModal(matched);
        }
      });
    });

    // Request Shuttle notification
    if (DOM.btnRequestShuttle) {
      DOM.btnRequestShuttle.addEventListener('click', () => {
        showToast('🔔 Arrival alert set: You will be notified when Shuttle S-1 reaches Uni-Mall.', 'success');
      });
    }

    // Explore Category Chips
    DOM.exploreFilterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        DOM.exploreFilterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const cat = chip.getAttribute('data-category');
        state.currentCategory = cat;
        renderDirectory(cat);
      });
    });

    // Day selector pills
    DOM.dayPills.forEach(pill => {
      pill.addEventListener('click', () => {
        DOM.dayPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const day = pill.getAttribute('data-day');
        state.selectedDay = day;
        renderSchedule(day);
      });
    });

    // Notifications Center Trigger (FEATURE 7: Dedicated Notification Screen)
    if (DOM.btnNotifications) {
      DOM.btnNotifications.addEventListener('click', () => {
        switchTab('tab-notifications');
      });
    }

    if (DOM.btnMarkAllRead) {
      DOM.btnMarkAllRead.addEventListener('click', () => {
        document.querySelectorAll('.notif-card.unread').forEach(c => c.classList.remove('unread'));
        if (DOM.notifCountBadge) DOM.notifCountBadge.textContent = '0';
        showToast('All notifications marked as read.', 'info');
      });
    }

    // SOS Call buttons
    DOM.btnSosCalls.forEach(btn => {
      btn.addEventListener('click', () => {
        const num = btn.getAttribute('data-number');
        showToast(`Connecting to simulated emergency dispatch: ${num}`, 'info');
      });
    });

    // Reverse Route button
    if (DOM.btnReverseRoute && DOM.routeStartSelect && DOM.routeEndSelect) {
      DOM.btnReverseRoute.addEventListener('click', () => {
        const temp = DOM.routeStartSelect.value;
        // Simple swap logic
        DOM.routeStartSelect.value = 'Central Library';
        DOM.routeEndSelect.value = temp;
        calculateSimulatedRoute();
        showToast('Waypoints inverted.', 'info');
      });
    }

    // Recalculate route on selector change
    if (DOM.routeStartSelect) DOM.routeStartSelect.addEventListener('change', calculateSimulatedRoute);
    if (DOM.routeEndSelect) DOM.routeEndSelect.addEventListener('change', calculateSimulatedRoute);

    // "Begin Virtual Guidance" button in Route Navigator
    if (DOM.btnStartLiveNav && DOM.modalRouteNav) {
      DOM.btnStartLiveNav.addEventListener('click', () => {
        DOM.modalRouteNav.classList.add('hidden');
        showToast('⚡ Simulated Guidance Active: Head toward Central Boulevard.', 'success');
      });
    }

    // Modal destination button in Block Detail Modal
    if (DOM.btnModalRouteHere && DOM.modalBlockDetail) {
      DOM.btnModalRouteHere.addEventListener('click', () => {
        const dest = activeSelectedBlock ? activeSelectedBlock.code : 'Block 34';
        DOM.modalBlockDetail.classList.add('hidden');
        openRouteNavigator('Uni-Mall', dest);
      });
    }

    // Generic Modal Close Buttons
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetModalId = btn.getAttribute('data-close-modal');
        const modal = document.getElementById(targetModalId);
        if (modal) modal.classList.add('hidden');
      });
    });

    // Close modals on clicking outside backdrop
    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.add('hidden');
        }
      });
    });

    // Accent Color Switchers
    DOM.accentBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        DOM.accentBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const accent = btn.getAttribute('data-accent');
        document.body.classList.remove('accent-violet', 'accent-emerald');
        if (accent === 'violet') {
          document.body.classList.add('accent-violet');
        } else if (accent === 'emerald') {
          document.body.classList.add('accent-emerald');
        }
        showToast(`Theme accent updated to ${accent.toUpperCase()}`, 'success');
      });
    });

    // Offline Cache Toggle
    if (DOM.offlineCacheToggle) {
      DOM.offlineCacheToggle.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        showToast(enabled ? 'Offline map vectors cached in local memory.' : 'Offline caching disabled.', 'info');
      });
    }

    // About App specification
    if (DOM.btnAboutApp) {
      DOM.btnAboutApp.addEventListener('click', () => {
        showToast('LPU NavKit v1.0 • Built with Vanilla JS, HTML5 & CSS3. All data simulated.', 'info');
      });
    }

    // Logout Button (Legacy trigger redirected to confirmation modal)
    if (DOM.btnLogout) {
      DOM.btnLogout.addEventListener('click', () => {
        if (DOM.modalLogoutConfirm) {
          DOM.modalLogoutConfirm.classList.remove('hidden');
        } else {
          switchScreen('login-screen');
          switchTab('tab-home');
          showToast('Disconnected from student session.', 'info');
        }
      });
    }

    // Classroom Finder & Room Code Decoder Listeners
    if (DOM.cfBackBtn) {
      DOM.cfBackBtn.addEventListener('click', () => {
        switchTab(state.previousTab || 'tab-home');
      });
    }

    if (DOM.cfQuickResetBtn) {
      DOM.cfQuickResetBtn.addEventListener('click', () => {
        if (DOM.cfSearchInput) DOM.cfSearchInput.value = '';
        runClassroomSearch('34-402', true);
        showToast('Decoder reset to sample 34-402.', 'info');
      });
    }

    if (DOM.cfClearBtn) {
      DOM.cfClearBtn.addEventListener('click', () => {
        if (DOM.cfSearchInput) {
          DOM.cfSearchInput.value = '';
          DOM.cfSearchInput.focus();
        }
        runClassroomSearch('');
      });
    }

    if (DOM.cfDecodeBtn) {
      DOM.cfDecodeBtn.addEventListener('click', () => {
        const val = DOM.cfSearchInput ? DOM.cfSearchInput.value : '';
        runClassroomSearch(val);
      });
    }

    if (DOM.cfSearchInput) {
      DOM.cfSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          runClassroomSearch(DOM.cfSearchInput.value);
        }
      });

      DOM.cfSearchInput.addEventListener('input', () => {
        const val = DOM.cfSearchInput.value.trim();
        if (DOM.cfClearBtn) {
          if (val.length > 0) DOM.cfClearBtn.classList.remove('hidden');
          else DOM.cfClearBtn.classList.add('hidden');
        }
        clearTimeout(state.cfSearchTimer);
        state.cfSearchTimer = setTimeout(() => {
          runClassroomSearch(val);
        }, 220);
      });
    }

    if (DOM.cfSuggestionChips) {
      DOM.cfSuggestionChips.forEach(chip => {
        chip.addEventListener('click', () => {
          const query = chip.getAttribute('data-query');
          if (DOM.cfSearchInput) DOM.cfSearchInput.value = query;
          runClassroomSearch(query);
        });
      });
    }

    if (DOM.cfClearRecentBtn) {
      DOM.cfClearRecentBtn.addEventListener('click', () => {
        state.recentClassroomSearches = [];
        renderRecentClassroomSearches();
        showToast('Recent searches cleared.', 'info');
      });
    }

    if (DOM.cfTrySampleBtn) {
      DOM.cfTrySampleBtn.addEventListener('click', () => {
        if (DOM.cfSearchInput) DOM.cfSearchInput.value = '34-402';
        runClassroomSearch('34-402');
      });
    }

    if (DOM.btnExploreOpenCf) {
      DOM.btnExploreOpenCf.addEventListener('click', () => {
        switchTab('tab-classroom-finder');
        runClassroomSearch('34-402', true);
      });
    }

    if (DOM.btnCfModalNavigate) {
      DOM.btnCfModalNavigate.addEventListener('click', () => {
        if (DOM.modalClassroomDetail) DOM.modalClassroomDetail.classList.add('hidden');
        if (typeof CampusNavigatorModule !== 'undefined' && typeof CampusNavigatorModule.navigateToClassroom === 'function') {
          CampusNavigatorModule.navigateToClassroom(state.selectedClassroom);
        } else {
          const targetDest = state.selectedClassroom ? `${state.selectedClassroom.block}, Room ${state.selectedClassroom.roomNumber}` : 'Block 34, Room 402';
          openRouteNavigator('Uni-Mall', targetDest);
          showToast(`Route mapped to ${targetDest}.`, 'success');
        }
      });
    }

    // Desktop Frame Mockup Toggle Button
    if (DOM.toggleDeviceFrameBtn) {
      DOM.toggleDeviceFrameBtn.addEventListener('click', () => {
        state.desktopExpanded = !state.desktopExpanded;
        if (state.desktopExpanded) {
          document.body.classList.add('desktop-expanded');
          if (DOM.frameToggleLabel) DOM.frameToggleLabel.textContent = 'Phone Frame View';
          showToast('Expanded to Desktop Panes mode.', 'info');
        } else {
          document.body.classList.remove('desktop-expanded');
          if (DOM.frameToggleLabel) DOM.frameToggleLabel.textContent = 'Mobile Frame View';
          showToast('Restored Mobile-First Viewport Frame.', 'info');
        }
      });
    }
  }

  // =========================================================================
// 23. UPGRADED LPU CAMPUS NAVIGATOR MODULE (MAPLIBRE GL + OSM + PHOTON + ORS + PANORAMAX)
// =========================================================================

const CampusNavigatorModule = {
  // Real Google Maps Engine State
  isVoiceGuidanceEnabled: true,
  lastSpokenInstruction: '',
  routeCoordinates: [],
  demoSimulationTimer: null,
  activeManeuverIndex: 0,

  currentMode: 'liberty', // 'liberty', 'positron', 'osm', or 'site-plan'
  map: null,
  isMapLoaded: false,
  markers: [],
  userLocationMarker: null,
  accuracyCircleLayerId: 'campus-accuracy-circle',
  accuracyCircleStrokeLayerId: 'campus-accuracy-circle-stroke',
  routeLayerId: 'campus-route-line',
  routeCasingLayerId: 'campus-route-casing',
  routeAltLayerId: 'campus-route-alt-line',
  activeRouteGeoJson: null,
  alternativeRoutesGeoJson: null,

  // GPS & Live Navigation State
  userCoordinates: null, // [lng, lat]
  gpsWatchId: null,
  activeNavigation: false,
  isLiveGps: false,
  isGpsSimulated: false,
  currentAccuracy: null, // in meters
  autoRecenterNav: true,
  gpsStatus: 'standby', // 'standby', 'acquiring', 'locked', 'denied', 'unavailable'
  navStepIndex: 0,
  navRemainingDistance: 0,
  navTotalDistance: 0,
  navDurationSec: 0,
  demoNavInterval: null,
  demoWaypoints: [],
  demoWaypointIndex: 0,
  alternativeRoutes: [],
  activeRouteIndex: 0,

  // Route Planner Waypoints State
  startVal: 'b01',
  destVal: 'b34',
  startLabel: '01 - LIM',
  destLabel: '34 - Engineering',

  // Search & Storage
  searchQuery: '',
  searchDebounceTimer: null,
  categoryFilter: 'all',
  searchHistory: [],
  SEARCH_STORAGE_KEY: 'lpu_navkit_campus_search_history_v1',
  ORS_KEY_STORAGE_KEY: 'lpu_navkit_ors_api_key_v1',
  WALK_SPEED_STORAGE_KEY: 'lpu_navkit_walk_speed_v1',

  // Buildings Database Reference
  verifiedBuildings: (typeof LPU_CAMPUS_BUILDINGS !== 'undefined' && Array.isArray(LPU_CAMPUS_BUILDINGS)) 
    ? LPU_CAMPUS_BUILDINGS 
    : [],

  selectedBuilding: null,
  zoomLevel: 100,
  panX: 0,
  panY: 0,

  init: function() {
    this.loadSearchHistory();
    this.renderRecentSearchChips();
    this.renderBuildings();
    this.populateDestinationDropdown();
    this.renderSitePlanMarkers();
    this.initMapLibre();
    this.initRoutePlannerInputs();
    this.updateOrsConfigBanner();
    this.calculateRoute(false);
    this.bindEvents();
  },

  // -------------------------------------------------------------------------
  // MODULE 1: MAPLIBRE GL JS INITIALIZATION & VIEWPORT
  // -------------------------------------------------------------------------
  _usingLocalStyle: false,
  _externalTilesBlocked: false,
  _styleFallbackTimer: null,

  getLocalCampusStyle: function(variant = 'standard') {
    const is3D = (variant === '3d');
    const isPositron = (variant === 'positron');

    // Generate clean 2D/3D architectural footprints around every campus building
    const buildingFeatures = (this.verifiedBuildings || [])
      .filter(b => Array.isArray(b.coordinates) && b.coordinates.length === 2 && b.coordinates[0] !== 0)
      .map((b, idx) => {
        const [lng, lat] = b.coordinates;
        const isLarge = /hostel|mall|hospital|auditorium|engineering|academic/i.test(b.name || '');
        const dx = isLarge ? 0.00028 : 0.00020;
        const dy = isLarge ? 0.00020 : 0.00015;
        const height = isLarge ? (18 + (idx % 4) * 4) : (12 + (idx % 3) * 3);
        return {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [lng - dx, lat - dy],
              [lng + dx, lat - dy],
              [lng + dx, lat + dy],
              [lng - dx, lat + dy],
              [lng - dx, lat - dy]
            ]]
          },
          properties: {
            name: b.name || b.code,
            code: b.shortCode || b.code,
            height: height
          }
        };
      });

    // Campus green zones & lawns (Central Lawn, Sports Ground, Hostels Green Belt)
    const parkGeoJson = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [75.7016, 31.2538],
              [75.7042, 31.2544],
              [75.7047, 31.2557],
              [75.7019, 31.2552],
              [75.7016, 31.2538]
            ]]
          },
          properties: { name: 'Central Campus Lawn' }
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [75.7052, 31.2572],
              [75.7076, 31.2572],
              [75.7076, 31.2590],
              [75.7052, 31.2590],
              [75.7052, 31.2572]
            ]]
          },
          properties: { name: 'LPU Hockey & Sports Ground' }
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [75.6980, 31.2485],
              [75.7008, 31.2485],
              [75.7008, 31.2504],
              [75.6980, 31.2504],
              [75.6980, 31.2485]
            ]]
          },
          properties: { name: 'Main Gate Botanical Park' }
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Polygon',
            coordinates: [[
              [75.7088, 31.2512],
              [75.7128, 31.2512],
              [75.7128, 31.2562],
              [75.7088, 31.2562],
              [75.7088, 31.2512]
            ]]
          },
          properties: { name: 'LPU East Ground & Athletics Complex' }
        }
      ]
    };

    // Campus boundary base polygon (Real OpenStreetMap LPU Campus Boundary)
    const campusLandGeoJson = {
      type: 'FeatureCollection',
      features: [{
        type: 'Feature',
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [75.7067, 31.2610],
            [75.7090, 31.2588],
            [75.7082, 31.2540],
            [75.7062, 31.2505],
            [75.7050, 31.2456],
            [75.6998, 31.2456],
            [75.6994, 31.2515],
            [75.7000, 31.2555],
            [75.7035, 31.2582],
            [75.7067, 31.2610]
          ]]
        }
      }]
    };

    // NH-44 Highway + Internal Paved Campus Road Network (Real LPU Orientation)
    const roadsGeoJson = {
      type: 'FeatureCollection',
      features: [
        // NH-44 National Highway (GT Road along North Entrance near Block 01)
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [[75.6940, 31.2640], [75.7030, 31.2616], [75.7068, 31.2608], [75.7140, 31.2590]]
          },
          properties: { kind: 'highway', name: 'NH-44 (Jalandhar - Phagwara Highway)' }
        },
        // Chiheru - Phagwara Railway Line (parallel north of NH-44)
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [[75.6940, 31.2652], [75.7068, 31.2620], [75.7140, 31.2602]]
          },
          properties: { kind: 'railway', name: 'Northern Railway Line' }
        },
        // East Campus Outer Perimeter Road & Sports Ground Approach
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [[75.7088, 31.2590], [75.7088, 31.2545], [75.7072, 31.2500], [75.7052, 31.2456]]
          },
          properties: { kind: 'secondary', name: 'East Campus Ring Road' }
        },
        // Law Gate / Chiheru Link Road (West of Campus)
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [[75.6950, 31.2485], [75.6980, 31.2535], [75.7025, 31.2585], [75.7058, 31.2612]]
          },
          properties: { kind: 'secondary', name: 'Law Gate Link Road' }
        },
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [[75.6920, 31.2525], [75.6985, 31.2525]]
          },
          properties: { kind: 'secondary', name: 'Law Gate Rd' }
        },
        // Main Campus Arterial Spine (Block 01 at NH-44 down to Charitable Hospital in South)
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [
              [75.70673, 31.26055], [75.70745, 31.26005], [75.70694, 31.25792],
              [75.70650, 31.25640], [75.70497, 31.25576], [75.70450, 31.25400],
              [75.70458, 31.25261], [75.70483, 31.25106], [75.70355, 31.24855],
              [75.70376, 31.24671], [75.70139, 31.24585]
            ]
          },
          properties: { kind: 'primary', name: 'LPU Main University Boulevard' }
        },
        // Academic Engineering Loop (Blocks 25-38)
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [
              [75.7001, 31.2562], [75.7010, 31.2568], [75.7028, 31.2566],
              [75.7042, 31.2558], [75.7032, 31.2541]
            ]
          },
          properties: { kind: 'secondary', name: 'Engineering Concourse Loop' }
        },
        // East Hostel & LSB Corridor (Blocks 18-24, 41-47)
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [
              [75.7030, 31.2531], [75.7052, 31.2542], [75.7066, 31.2556],
              [75.7052, 31.2578], [75.7025, 31.2574]
            ]
          },
          properties: { kind: 'secondary', name: 'East Hostel & Auditorium Road' }
        },
        // Girls Hostel 1-4 Loop (Blocks 9-12)
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [
              [75.7034, 31.2512], [75.7046, 31.2518], [75.7036, 31.2528], [75.7026, 31.2528]
            ]
          },
          properties: { kind: 'secondary', name: 'Girls Hostel Concourse' }
        },
        // Law Gate / Outer Approach Road
        {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: [[75.6960, 31.2480], [75.6968, 31.2540], [75.6975, 31.2595]]
          },
          properties: { kind: 'secondary', name: 'Law Gate Link Road' }
        }
      ]
    };

    const bgColor = isPositron ? '#f3f4f6' : '#e9edf2';
    const campusBg = isPositron ? '#ebeff4' : '#e1ebe8';
    const parkColor = isPositron ? '#d1fae5' : '#bce6c8';

    const layers = [
      { id: 'local-bg', type: 'background', paint: { 'background-color': bgColor } },
      { id: 'local-campus-land', type: 'fill', source: 'local-campus-land', paint: { 'fill-color': campusBg, 'fill-opacity': 0.9 } },
      { id: 'local-parks', type: 'fill', source: 'local-parks', paint: { 'fill-color': parkColor, 'fill-opacity': 0.9 } },
      {
        id: 'local-roads-casing',
        type: 'line',
        source: 'local-roads',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': ['match', ['get', 'kind'], 'highway', '#d97706', 'railway', '#64748b', '#cbd5e1'],
          'line-width': ['match', ['get', 'kind'], 'highway', 11, 'primary', 8, 'railway', 4, 5]
        }
      },
      {
        id: 'local-roads-fill',
        type: 'line',
        source: 'local-roads',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': ['match', ['get', 'kind'], 'highway', '#fde68a', 'railway', '#e2e8f0', '#ffffff'],
          'line-width': ['match', ['get', 'kind'], 'highway', 7.5, 'primary', 5, 'railway', 2, 3]
        }
      }
    ];

    if (is3D) {
      layers.push({
        id: 'local-buildings-3d',
        type: 'fill-extrusion',
        source: 'local-buildings',
        paint: {
          'fill-extrusion-color': '#cbd5e1',
          'fill-extrusion-height': ['get', 'height'],
          'fill-extrusion-base': 0,
          'fill-extrusion-opacity': 0.88
        }
      });
    } else {
      layers.push({
        id: 'local-buildings-fill',
        type: 'fill',
        source: 'local-buildings',
        paint: {
          'fill-color': '#d8dee9',
          'fill-opacity': 0.95
        }
      });
      layers.push({
        id: 'local-buildings-outline',
        type: 'line',
        source: 'local-buildings',
        paint: {
          'line-color': '#94a3b8',
          'line-width': 1
        }
      });
    }

    return {
      version: 8,
      name: 'LPU Local Campus GIS',
      sources: {
        'local-campus-land': { type: 'geojson', data: campusLandGeoJson },
        'local-parks': { type: 'geojson', data: parkGeoJson },
        'local-roads': { type: 'geojson', data: roadsGeoJson },
        'local-buildings': { type: 'geojson', data: { type: 'FeatureCollection', features: buildingFeatures } }
      },
      layers: layers
    };
  },

  activateLocalCampusStyle: function(variant = 'standard', reason = '') {
    if (!this.map) return;
    if (this._styleFallbackTimer) {
      clearTimeout(this._styleFallbackTimer);
      this._styleFallbackTimer = null;
    }
    this._usingLocalStyle = true;
    this._externalTilesBlocked = true;

    const localStyle = this.getLocalCampusStyle(variant);
    this.map.setStyle(localStyle);

    const finalizeLocalLayers = () => {
      if (!this.map) return;
      this.isMapLoaded = true;
      this.addCampusPerimeterLayer();
      this.addModernCampusStructuresLayer();
      this.initRouteLayers();
      if (this.activeRouteGeoJson) {
        this.renderRouteOnMap(this.activeRouteGeoJson, this.alternativeRoutesGeoJson);
      }
      if (this.userCoordinates && this.currentAccuracy) {
        this.updateAccuracyCircle(this.userCoordinates, this.currentAccuracy);
      }
      this.map.resize();
    };

    this.map.once('styledata', () => setTimeout(finalizeLocalLayers, 40));
    this.map.once('idle', finalizeLocalLayers);

    const sourceText = document.getElementById('cn-source-text');
    if (sourceText) {
      sourceText.textContent = 'MapLibre GL JS • LPU Campus GIS Base Vector Map (Local Resilient Layer)';
    }
    if (reason) {
      console.info('[CampusNavigator] Switched to Local Campus GIS style:', reason);
    }
  },

  initMapLibre: function() {
    const container = document.getElementById('cn-maplibre-container');
    if (!container) return;

    if (typeof maplibregl === 'undefined') {
      console.warn('MapLibre GL JS library not loaded. Falling back to site plan mode.');
      this.switchMapMode('site-plan');
      return;
    }

    try {
      this.map = new maplibregl.Map({
        container: 'cn-maplibre-container',
        style: 'https://tiles.openfreemap.org/styles/liberty',
        center: [75.7042, 31.2534],
        zoom: 15.05,
        pitch: 15,
        bearing: 0,
        maxPitch: 60,
        attributionControl: false
      });

      // Add standard attribution control (OpenFreeMap, OpenMapTiles, OpenStreetMap, MapLibre)
      this.map.addControl(new maplibregl.AttributionControl({
        compact: true,
        customAttribution: 'MapLibre GL JS • LPU Campus GIS'
      }), 'bottom-right');

      // Add markers immediately to DOM
      this.addMapMarkers();

      // Graceful missing sprite handling (prevents console warnings for non-standard POI icons)
      this.map.on('styleimagemissing', (e) => {
        const id = e.id;
        if (!this.map.hasImage(id)) {
          this.map.addImage(id, {
            width: 1,
            height: 1,
            data: new Uint8Array([0, 0, 0, 0])
          });
        }
      });

      // Fallback watchdog: if external vector tiles fail or take >2.8s, load Local LPU GIS style
      this._styleFallbackTimer = setTimeout(() => {
        if (!this.isMapLoaded && !this._usingLocalStyle) {
          this.activateLocalCampusStyle('standard', 'External vector tiles timed out');
        }
      }, 2800);

      this.map.on('load', () => {
        if (this._styleFallbackTimer) {
          clearTimeout(this._styleFallbackTimer);
          this._styleFallbackTimer = null;
        }
        this.isMapLoaded = true;
        this.addCampusPerimeterLayer();
        this.addModernCampusStructuresLayer();
        this.initRouteLayers();
        if (this.activeRouteGeoJson) {
          this.renderRouteOnMap(this.activeRouteGeoJson, this.alternativeRoutesGeoJson);
        }
        if (this.map) this.map.resize();
        setTimeout(() => { if (this.map) this.map.resize(); }, 150);
        setTimeout(() => { if (this.map) this.map.resize(); }, 600);
        console.log('MapLibre GL JS initialized successfully.');
      });

      this.map.on('zoom', () => {
        const zoomText = document.getElementById('cn-zoom-level');
        if (zoomText && this.map) {
          zoomText.textContent = `${Math.round(this.map.getZoom() * 10)}%`;
        }
        const container = document.getElementById('cn-maplibre-container');
        if (container && this.map) {
          container.classList.toggle('zoomed-in', this.map.getZoom() >= 16.0);
        }
      });

      this.map.on('error', (e) => {
        if (e && e.error && e.error.status === 404) {
          console.warn('MapLibre tile 404 notice:', e.error.url);
          return;
        }
        if (!this.isMapLoaded && !this._usingLocalStyle) {
          this.activateLocalCampusStyle('standard', 'External style/tile network error');
          return;
        }
        console.warn('MapLibre rendering notice:', e && e.error ? e.error.message : e);
      });

    } catch (err) {
      console.warn('Could not initialize MapLibre GL context:', err);
      this.switchMapMode('site-plan');
    }
  },

  addCampusPerimeterLayer: function() {
    if (!this.map || !this.map.getSource) return;

    const campusBoundaryGeoJson = {
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [75.7067, 31.2610],
          [75.7116, 31.2578],
          [75.7116, 31.2528],
          [75.7072, 31.2492],
          [75.7064, 31.2454],
          [75.6996, 31.2454],
          [75.6994, 31.2515],
          [75.7000, 31.2555],
          [75.7035, 31.2582],
          [75.7067, 31.2610]
        ]]
      },
      properties: { name: 'Lovely Professional University Campus Perimeter' }
    };

    if (!this.map.getSource('lpu-perimeter-source')) {
      this.map.addSource('lpu-perimeter-source', {
        type: 'geojson',
        data: campusBoundaryGeoJson
      });

      this.map.addLayer({
        id: 'lpu-perimeter-fill',
        type: 'fill',
        source: 'lpu-perimeter-source',
        paint: {
          'fill-color': '#00f2fe',
          'fill-opacity': 0.04
        }
      });

      this.map.addLayer({
        id: 'lpu-perimeter-stroke',
        type: 'line',
        source: 'lpu-perimeter-source',
        paint: {
          'line-color': '#00f2fe',
          'line-width': 2,
          'line-dasharray': [3, 2],
          'line-opacity': 0.6
        }
      });
    }
  },

  addModernCampusStructuresLayer: function() {
    if (!this.map || !this.map.getSource || this.currentMode === 'satellite') return;

    // Newly constructed / expanded LPU buildings visible on satellite that older OSM basemap lacks
    const extraFootprints = {
      type: 'FeatureCollection',
      features: [
        // Block 56 (South-East of Block 34)
        {
          type: 'Feature',
          geometry: { type: 'Polygon', coordinates: [[[75.70525, 31.25005], [75.70615, 31.25005], [75.70615, 31.25075], [75.70525, 31.25075], [75.70525, 31.25005]]] },
          properties: { height: 22, kind: 'building' }
        },
        // Block 57 (East of Block 53 Academic Crescent)
        {
          type: 'Feature',
          geometry: { type: 'Polygon', coordinates: [[[75.70495, 31.24665], [75.70605, 31.24665], [75.70605, 31.24705], [75.70495, 31.24705], [75.70495, 31.24665]]] },
          properties: { height: 20, kind: 'building' }
        },
        // Block 58 (Technical & Innovation Wing east of Block 32-33)
        {
          type: 'Feature',
          geometry: { type: 'Polygon', coordinates: [[[75.70535, 31.25145], [75.70605, 31.25145], [75.70605, 31.25215], [75.70535, 31.25215], [75.70535, 31.25145]]] },
          properties: { height: 18, kind: 'building' }
        },
        // Baldev Raj Mittal Unipolis Mega Auditorium
        {
          type: 'Feature',
          geometry: { type: 'Polygon', coordinates: [[[75.70810, 31.25835], [75.70900, 31.25835], [75.70900, 31.25905], [75.70810, 31.25905], [75.70810, 31.25835]]] },
          properties: { height: 24, kind: 'building' }
        },
        // BH-8 & South Hostel Expansion
        {
          type: 'Feature',
          geometry: { type: 'Polygon', coordinates: [[[75.70210, 31.24940], [75.70280, 31.24940], [75.70280, 31.24990], [75.70210, 31.24990], [75.70210, 31.24940]]] },
          properties: { height: 26, kind: 'building' }
        },
        // LPU East Athletics Stadium Track
        {
          type: 'Feature',
          geometry: { type: 'Polygon', coordinates: [[[75.70985, 31.25380], [75.71105, 31.25380], [75.71105, 31.25580], [75.70985, 31.25580], [75.70985, 31.25380]]] },
          properties: { height: 2, kind: 'stadium' }
        }
      ]
    };

    if (!this.map.getSource('lpu-modern-structures-source')) {
      this.map.addSource('lpu-modern-structures-source', {
        type: 'geojson',
        data: extraFootprints
      });

      this.map.addLayer({
        id: 'lpu-modern-stadium-fill',
        type: 'fill',
        source: 'lpu-modern-structures-source',
        filter: ['==', ['get', 'kind'], 'stadium'],
        paint: {
          'fill-color': '#bbf7d0',
          'fill-opacity': 0.75
        }
      });

      this.map.addLayer({
        id: 'lpu-modern-buildings-3d',
        type: 'fill-extrusion',
        source: 'lpu-modern-structures-source',
        filter: ['==', ['get', 'kind'], 'building'],
        paint: {
          'fill-extrusion-color': '#cbd5e1',
          'fill-extrusion-height': ['get', 'height'],
          'fill-extrusion-base': 0,
          'fill-extrusion-opacity': 0.85
        }
      });
    }
  },

  addMapMarkers: function() {
    if (!this.map) return;

    // Clear existing MapLibre markers
    this.markers.forEach(m => m.remove());
    this.markers = [];

    this.verifiedBuildings.forEach(b => {
      const el = document.createElement('div');
      el.className = 'maplibre-marker-wrap';
      el.id = `map-marker-${b.id}`;
      el.setAttribute('data-bldg-id', b.id);
      const badgeText = b.pinBadge || b.shortCode || (b.blockNumber ? String(b.blockNumber) : b.code);
      const displayName = b.name || b.officialLpuTitle || b.code;
      el.innerHTML = `
        <div class="maplibre-marker-inner">
          <div class="maplibre-bldg-badge" title="${escapeHtml(b.code + ' - ' + displayName)}">
            <span class="bldg-code-pill">${escapeHtml(badgeText)}</span>
            <span class="bldg-name-label">${escapeHtml(displayName)}</span>
          </div>
          <div class="maplibre-marker-pin-stem"></div>
        </div>
      `;

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectBuilding(b.id, true);
        if (window.AdminMapEditor && window.AdminMapEditor.isAdminMode) {
          window.AdminMapEditor.selectBuilding(b.id, false);
        }
      });

      const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat(b.coordinates)
        .addTo(this.map);
      marker.buildingId = b.id;

      this.markers.push(marker);
    });
  },

  highlightMarker: function(bldgId) {
    document.querySelectorAll('.maplibre-marker-wrap').forEach(el => {
      el.classList.remove('active');
    });
    const target = document.getElementById(`map-marker-${bldgId}`);
    if (target) {
      target.classList.add('active');
    }
    // Also toggle active state for illustrated site plan pins
    document.querySelectorAll('.cn-site-pin').forEach(pin => {
      if (pin.getAttribute('data-bldg-id') === bldgId) {
        pin.classList.add('active');
        // Scroll site plan pin into view if in site-plan mode
        if (this.currentMode === 'site-plan') {
          pin.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        }
      } else {
        pin.classList.remove('active');
      }
    });
  },

  
  speakGuidance: function(text) {
    if (!this.isVoiceGuidanceEnabled || !('speechSynthesis' in window)) return;
    if (this.lastSpokenInstruction === text) return;
    this.lastSpokenInstruction = text;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis notice:', e);
    }
  },

  switchMapMode: function(mode) {
    if (mode === 'carto' || mode === 'liberty') mode = 'standard';
    this.currentMode = mode;
    const maplibreContainer = document.getElementById('cn-maplibre-container');
    const siteplanStage = document.getElementById('cn-map-stage');
    const sourceText = document.getElementById('cn-source-text');
    
    // Mode buttons
    const btnStandard = document.getElementById('btn-mode-standard');
    const btnSatellite = document.getElementById('btn-mode-satellite');
    const btn3D = document.getElementById('btn-mode-3d');
    const btnSite = document.getElementById('btn-mode-site-plan');
    const btnPositron = document.getElementById('btn-mode-positron');
    const btnOsm = document.getElementById('btn-mode-osm');
    const btnLiberty = document.getElementById('btn-mode-liberty');

    [btnStandard, btnSatellite, btn3D, btnSite, btnPositron, btnOsm, btnLiberty].forEach(btn => {
      if (btn) {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      }
    });

    const rebindLayers = () => {
      this.addCampusPerimeterLayer();
      this.addModernCampusStructuresLayer();
      this.initRouteLayers();
      if (this.activeRouteGeoJson) {
        this.renderRouteOnMap(this.activeRouteGeoJson, this.alternativeRoutesGeoJson);
      }
      if (this.userCoordinates && this.currentAccuracy) {
        this.updateAccuracyCircle(this.userCoordinates, this.currentAccuracy);
      }
    };

    const applyStyleAndListen = (style, fallbackVariant = 'standard') => {
      if (!this.map) return;
      if (this._styleFallbackTimer) {
        clearTimeout(this._styleFallbackTimer);
        this._styleFallbackTimer = null;
      }

      if (typeof style === 'string' && this._externalTilesBlocked) {
        this.activateLocalCampusStyle(fallbackVariant, 'Using Local LPU GIS (external tiles unavailable)');
        return;
      }

      this._usingLocalStyle = false;
      this.map.setStyle(style);
      const onStyleReady = () => {
        if (this.map && this.map.isStyleLoaded() && !this.map.getSource('lpu-perimeter-source')) {
          this.map.off('styledata', onStyleReady);
          if (this._styleFallbackTimer) {
            clearTimeout(this._styleFallbackTimer);
            this._styleFallbackTimer = null;
          }
          this.isMapLoaded = true;
          rebindLayers();
        }
      };
      this.map.on('styledata', onStyleReady);
      this.map.once('idle', () => {
        if (this._styleFallbackTimer) {
          clearTimeout(this._styleFallbackTimer);
          this._styleFallbackTimer = null;
        }
        if (this.map) {
          this.isMapLoaded = true;
          if (!this.map.getSource('lpu-perimeter-source')) {
            this.map.off('styledata', onStyleReady);
            rebindLayers();
          }
        }
      });

      if (typeof style === 'string') {
        this._styleFallbackTimer = setTimeout(() => {
          if (this.map && !this.map.isStyleLoaded() && !this._usingLocalStyle) {
            this.map.off('styledata', onStyleReady);
            this.activateLocalCampusStyle(fallbackVariant, 'Mode style load timed out');
          }
        }, 2800);
      }
    };

    if (mode === 'standard') {
      if (btnStandard) { btnStandard.classList.add('active'); btnStandard.setAttribute('aria-selected', 'true'); }
      if (btnLiberty) { btnLiberty.classList.add('active'); }
      if (maplibreContainer) maplibreContainer.classList.remove('hidden');
      if (siteplanStage) siteplanStage.classList.add('hidden');
      if (sourceText) sourceText.textContent = 'MapLibre GL JS • Vector Tiles © OpenFreeMap • Map data © OpenStreetMap contributors, © OpenMapTiles • Routing via OpenRouteService';

      if (this.map) {
        this.map.easeTo({ pitch: 25, bearing: 0, duration: 400 });
      }
      applyStyleAndListen('https://tiles.openfreemap.org/styles/liberty', 'standard');
      showToast('Switched to Standard Vector GIS.', 'info');

    } else if (mode === 'satellite') {
      if (btnSatellite) { btnSatellite.classList.add('active'); btnSatellite.setAttribute('aria-selected', 'true'); }
      if (maplibreContainer) maplibreContainer.classList.remove('hidden');
      if (siteplanStage) siteplanStage.classList.add('hidden');
      if (sourceText) sourceText.textContent = 'High-Resolution Satellite Imagery © Esri, Maxar, Earthstar Geographics, USDA, USGS, AeroGRID, IGN, and GIS User Community';

      const esriSatelliteStyle = {
        version: 8,
        sources: {
          'esri-satellite-source': {
            type: 'raster',
            tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
            tileSize: 256,
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and GIS User Community'
          }
        },
        layers: [
          {
            id: 'esri-satellite-layer',
            type: 'raster',
            source: 'esri-satellite-source',
            minzoom: 0,
            maxzoom: 19
          }
        ]
      };

      if (this.map) {
        this.map.easeTo({ pitch: 30, bearing: -5, duration: 400 });
      }
      applyStyleAndListen(esriSatelliteStyle, 'standard');
      showToast('Switched to High-Resolution Satellite Imagery (ESRI World Imagery).', 'info');

    } else if (mode === '3d') {
      if (btn3D) { btn3D.classList.add('active'); btn3D.setAttribute('aria-selected', 'true'); }
      if (maplibreContainer) maplibreContainer.classList.remove('hidden');
      if (siteplanStage) siteplanStage.classList.add('hidden');
      if (sourceText) sourceText.textContent = 'MapLibre GL JS • 3D Building Extrusions & Vector Elevation via OpenMapTiles / OpenFreeMap';

      applyStyleAndListen('https://tiles.openfreemap.org/styles/liberty', '3d');
      if (this.map) {
        this.map.flyTo({
          center: [75.703277, 31.253313],
          zoom: 16.5,
          pitch: 60,
          bearing: -15,
          essential: true
        });
      }
      const tiltLabel = document.getElementById('cn-tilt-label');
      if (tiltLabel) tiltLabel.textContent = '2D';
      showToast('Switched to 3D Extruded Buildings & Perspective View.', 'info');

    } else if (mode === 'positron') {
      if (btnPositron) { btnPositron.classList.add('active'); btnPositron.setAttribute('aria-selected', 'true'); }
      if (maplibreContainer) maplibreContainer.classList.remove('hidden');
      if (siteplanStage) siteplanStage.classList.add('hidden');
      if (sourceText) sourceText.textContent = 'MapLibre GL JS • Positron Minimal Vector Layer by OpenFreeMap';
      applyStyleAndListen('https://tiles.openfreemap.org/styles/positron', 'positron');
      showToast('Switched to Positron Minimal Layer.', 'info');

    } else if (mode === 'osm') {
      if (btnOsm) { btnOsm.classList.add('active'); btnOsm.setAttribute('aria-selected', 'true'); }
      if (maplibreContainer) maplibreContainer.classList.remove('hidden');
      if (siteplanStage) siteplanStage.classList.add('hidden');
      if (sourceText) sourceText.textContent = 'Source: OpenStreetMap Community Tile Server (Phagwara Main Campus)';
      applyStyleAndListen({
        version: 8,
        sources: {
          'osm-raster-source': {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          }
        },
        layers: [{ id: 'osm-raster-layer', type: 'raster', source: 'osm-raster-source' }]
      });
      showToast('Switched to OpenStreetMap Geographic Layer.', 'info');

    } else if (mode === 'site-plan') {
      if (btnSite) { btnSite.classList.add('active'); btnSite.setAttribute('aria-selected', 'true'); }
      if (maplibreContainer) maplibreContainer.classList.add('hidden');
      if (siteplanStage) siteplanStage.classList.remove('hidden');
      if (sourceText) sourceText.textContent = 'Source: Verified LPU Illustrated Campus Site Plan & Numbered Legend (01-55)';
      this.renderSitePlanRoute();
      showToast('Switched to Illustrated Campus Site Plan (01-55).', 'info');
    }
  },

  setZoom: function(delta) {
    if (this.currentMode !== 'site-plan' && this.map) {
      const curr = this.map.getZoom();
      this.map.easeTo({ zoom: curr + delta, duration: 250 });
      const zoomText = document.getElementById('cn-zoom-level');
      if (zoomText) zoomText.textContent = `${Math.round((curr + delta) * 10)}%`;
    } else {
      this.zoomLevel = Math.max(75, Math.min(250, this.zoomLevel + (delta * 25)));
      const stage = document.getElementById('cn-map-stage');
      const zoomText = document.getElementById('cn-zoom-level');
      if (stage) {
        stage.style.transform = `scale(${this.zoomLevel / 100}) translate(${this.panX}px, ${this.panY}px)`;
        stage.style.transformOrigin = 'center center';
        stage.style.transition = 'transform 0.25s ease';
      }
      if (zoomText) zoomText.textContent = `${this.zoomLevel}%`;
    }
  },

  resetMap: function() {
    if (this.currentMode !== 'site-plan' && this.map) {
      this.map.flyTo({
        center: [75.7042, 31.2534],
        zoom: 15.05,
        pitch: 15,
        bearing: 0,
        essential: true
      });
    } else {
      this.zoomLevel = 100;
      this.panX = 0;
      this.panY = 0;
      const stage = document.getElementById('cn-map-stage');
      if (stage) stage.style.transform = 'scale(1) translate(0px, 0px)';
      const zoomText = document.getElementById('cn-zoom-level');
      if (zoomText) zoomText.textContent = '100%';
    }
    showToast('Map viewport recentered on LPU campus center.', 'info');
  },

  toggleTilt: function() {
    if (!this.map) return;
    const currentPitch = this.map.getPitch();
    const targetPitch = currentPitch > 10 ? 0 : 50;
    this.map.easeTo({ pitch: targetPitch, duration: 400 });
    const tiltBtn = document.getElementById('cn-btn-tilt');
    if (tiltBtn) {
      const span = tiltBtn.querySelector('span');
      if (span) span.textContent = targetPitch === 0 ? '2D' : '3D';
    }
    showToast(targetPitch === 0 ? 'Switched to 2D Top-Down View' : 'Switched to 3D Perspective Pitch', 'info');
  },

  resetCompass: function() {
    if (!this.map) return;
    this.map.easeTo({ bearing: 0, duration: 400 });
    showToast('Compass oriented to North.', 'info');
  },

  toggleFullscreen: function() {
    document.body.classList.toggle('fullscreen-map-active');
    const isFull = document.body.classList.contains('fullscreen-map-active');
    const btn = document.getElementById('cn-fullscreen-btn');
    if (btn) {
      const span = btn.querySelector('span');
      if (span) span.textContent = isFull ? 'Exit Full' : 'Full Map';
    }
    if (this.map) {
      setTimeout(() => this.map.resize(), 120);
      setTimeout(() => this.map.resize(), 300);
    }
    showToast(isFull ? 'Entered Fullscreen Map Mode' : 'Restored Standard View', 'info');
  },

  // -------------------------------------------------------------------------
  // MODULE 2: LOCATION SEARCH & PHOTON AUTOCOMPLETE
  // -------------------------------------------------------------------------
  loadSearchHistory: function() {
    try {
      const saved = localStorage.getItem(this.SEARCH_STORAGE_KEY);
      this.searchHistory = saved ? JSON.parse(saved) : ['Block 34', 'Central Library', 'Uni-Mall', 'Hospital'];
    } catch (e) {
      this.searchHistory = ['Block 34', 'Central Library', 'Uni-Mall', 'Hospital'];
    }
  },

  saveSearchHistory: function(term) {
    if (!term || typeof term !== 'string') return;
    const clean = term.trim();
    if (!clean) return;
    try {
      this.searchHistory = [clean, ...this.searchHistory.filter(t => t.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
      localStorage.setItem(this.SEARCH_STORAGE_KEY, JSON.stringify(this.searchHistory));
    } catch (e) {}
    this.renderRecentSearchChips();
  },

  clearSearchHistory: function() {
    this.searchHistory = [];
    try {
      localStorage.removeItem(this.SEARCH_STORAGE_KEY);
    } catch (e) {}
    this.renderRecentSearchChips();
    showToast('Campus search history cleared.', 'info');
  },

  renderRecentSearchChips: function() {
    const container = document.getElementById('cn-search-recent-chips');
    if (!container) return;

    if (this.searchHistory.length === 0) {
      container.innerHTML = '<span style="font-size:0.7rem; color:var(--text-dim);">No recent searches</span>';
      return;
    }

    container.innerHTML = this.searchHistory.map(term => `
      <button type="button" class="cn-search-chip" data-search-term="${escapeHtml(term)}">
        ${escapeHtml(term)}
      </button>
    `).join('');

    container.querySelectorAll('.cn-search-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const term = chip.getAttribute('data-search-term');
        const input = document.getElementById('cn-building-search-input');
        if (input) {
          input.value = term;
        }
        this.handleSearchInput(term);
      });
    });
  },

  handleSearchInput: function(rawQuery) {
    clearTimeout(this.searchDebounceTimer);
    const dropdown = document.getElementById('cn-search-autocomplete-dropdown');
    const query = (rawQuery || '').trim();

    if (!query || query.length < 1) {
      if (dropdown) dropdown.classList.add('hidden');
      this.searchQuery = '';
      this.renderBuildings();
      return;
    }

    this.searchQuery = query;
    this.renderBuildings();

    this.searchDebounceTimer = setTimeout(async () => {
      const results = [];

      // 1. Local Campus Buildings search
      const qLower = query.toLowerCase();
      this.verifiedBuildings.forEach(b => {
        const matchCode = b.code.toLowerCase().includes(qLower);
        const matchName = b.name.toLowerCase().includes(qLower);
        const matchOfficial = b.officialName && b.officialName.toLowerCase().includes(qLower);
        const matchCat = b.category.toLowerCase().includes(qLower);
        const matchLoc = b.location.toLowerCase().includes(qLower);
        if (matchCode || matchName || matchOfficial || matchCat || matchLoc) {
          results.push({
            type: 'campus',
            title: `${b.code} - ${b.name}`,
            subtitle: `${b.category} • ${b.location}`,
            building: b,
            coordinates: b.coordinates
          });
        }
      });

      // 2. Photon Geocoding API search (bounded near LPU: 31.2536, 75.7037)
      try {
        const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&lat=31.2536&lon=75.7037&limit=5`;
        const res = await fetch(photonUrl);
        if (res.ok) {
          const data = await res.json();
          if (data && Array.isArray(data.features)) {
            data.features.forEach(feat => {
              const p = feat.properties || {};
              const coords = feat.geometry ? feat.geometry.coordinates : null;
              const title = p.name || p.street || query;
              const sub = [p.city || p.district, p.state, p.country].filter(Boolean).join(', ');
              results.push({
                type: 'photon',
                title: title,
                subtitle: sub || 'Geocoded Landmark',
                coordinates: coords
              });
            });
          }
        }
      } catch (err) {
        console.warn('Photon geocoding notice:', err);
      }

      this.renderAutocompleteDropdown(results);
    }, 220);
  },

  renderAutocompleteDropdown: function(items) {
    const dropdown = document.getElementById('cn-search-autocomplete-dropdown');
    if (!dropdown) return;

    if (items.length === 0) {
      dropdown.innerHTML = `
        <div style="padding: 12px 14px; font-size: 0.78rem; color: #94a3b8; text-align: center;">
          No matching campus buildings or geographical locations found.
        </div>
      `;
      dropdown.classList.remove('hidden');
      return;
    }

    dropdown.innerHTML = items.map((item, idx) => `
      <div class="cn-ac-item" data-index="${idx}" role="option">
        <div class="cn-ac-icon-wrap">
          ${item.type === 'campus' ? '🏛️' : '📍'}
        </div>
        <div class="cn-ac-content">
          <div class="cn-ac-title-line">
            <span class="cn-ac-title">${escapeHtml(item.title)}</span>
            <span class="cn-ac-badge ${item.type}">${item.type === 'campus' ? 'Campus Building' : 'Photon GIS'}</span>
          </div>
          <div class="cn-ac-sub">${escapeHtml(item.subtitle)}</div>
        </div>
      </div>
    `).join('');

    dropdown.classList.remove('hidden');

    dropdown.querySelectorAll('.cn-ac-item').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.getAttribute('data-index'), 10);
        const item = items[idx];
        if (!item) return;

        this.saveSearchHistory(item.title);
        dropdown.classList.add('hidden');

        if (item.type === 'campus' && item.building) {
          this.selectBuilding(item.building.id, true);
        } else if (item.coordinates && this.map) {
          this.map.flyTo({
            center: item.coordinates,
            zoom: 17,
            pitch: 45,
            essential: true
          });
          showToast(`Focused on ${item.title} on map.`, 'info');
        }
      });
    });
  },

  // -------------------------------------------------------------------------
  // MODULE 3: BROWSER GEOLOCATION API (LIVE GPS & CONTINUOUS TRACKING)
  // -------------------------------------------------------------------------
  requestUserLocation: function() {
    const statusPill = document.getElementById('cn-gps-status-pill');
    if (statusPill) {
      statusPill.className = 'gps-status-pill acquiring';
      statusPill.textContent = 'GPS: Acquiring...';
    }

    if (!('geolocation' in navigator)) {
      if (statusPill) {
        statusPill.className = 'gps-status-pill denied';
        statusPill.textContent = 'GPS: Unsupported';
      }
      showToast('Geolocation is not supported by your browser.', 'error');
      return;
    }

    showToast('Requesting device GPS coordinates from browser...', 'info');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = [pos.coords.longitude, pos.coords.latitude];
        const acc = Math.round(pos.coords.accuracy || 10);
        this.userCoordinates = coords;
        this.currentAccuracy = acc;
        this.gpsStatus = 'locked';
        this.isLiveGps = true;
        this.isGpsSimulated = false;

        if (statusPill) {
          statusPill.className = 'gps-status-pill active';
          statusPill.textContent = `GPS: Live [±${acc}m]`;
        }

        this.plotUserLocationPuck(coords, acc);

        if (this.map) {
          this.map.flyTo({
            center: coords,
            zoom: 17.5,
            pitch: 40,
            essential: true
          });
        }

        // Set route start to current location
        this.setStartLocation('gps', '📍 My Current Location (GPS)');
        this.calculateRoute();

        if (acc > 50) {
          showToast(`GPS signal acquired, but accuracy is weak (±${acc}m). Indoor positioning may drift.`, 'warning');
        } else {
          showToast(`Live GPS Position Locked (±${acc}m accuracy).`, 'success');
        }
      },
      (err) => {
        console.warn('Geolocation error:', err);
        if (statusPill) {
          statusPill.className = 'gps-status-pill denied';
          if (err.code === 1) statusPill.textContent = 'GPS: Denied';
          else if (err.code === 2) statusPill.textContent = 'GPS: Unavailable';
          else statusPill.textContent = 'GPS: Timeout';
        }

        if (err.code === 1) {
          showToast('Location permission denied. Please allow location access in your browser settings to use live GPS.', 'error');
        } else if (err.code === 2) {
          showToast('GPS position unavailable. Ensure device location services are turned on.', 'error');
        } else {
          showToast('GPS satellite request timed out. Please retry or click "Simulate GPS" for demo testing.', 'info');
        }

        // DO NOT silently substitute fake coordinates!
        // Keep userCoordinates null and inform the user transparently.
        this.userCoordinates = null;
        this.isLiveGps = false;
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  },

  startLiveGpsNavigation: function() {
    if (!('geolocation' in navigator)) {
      showToast('Geolocation is not supported by your browser.', 'error');
      return;
    }

    if (!this.activeRouteGeoJson) {
      this.calculateRoute();
    }

    this.isLiveGps = true;
    this.isGpsSimulated = false;
    this.activeNavigation = true;
    this.navStepIndex = 0;

    // Show Active Navigation HUD
    this.renderActiveNavHud('live');

    // Clear any active watch
    if (this.gpsWatchId !== null) {
      navigator.geolocation.clearWatch(this.gpsWatchId);
    }

    showToast('Starting active live GPS navigation. Tracking your position...', 'success');

    this.gpsWatchId = navigator.geolocation.watchPosition(
      (pos) => {
        this.handleLiveGpsUpdate(pos);
      },
      (err) => {
        this.handleLiveGpsError(err);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 2000,
        timeout: 12000
      }
    );
  },

  handleLiveGpsUpdate: function(pos) {
    const coords = [pos.coords.longitude, pos.coords.latitude];
    const acc = Math.round(pos.coords.accuracy || 10);
    this.userCoordinates = coords;
    this.currentAccuracy = acc;
    this.gpsStatus = 'locked';

    // Update puck with accuracy halo
    this.plotUserLocationPuck(coords, acc);

    // Auto-recenter on user during active navigation
    if (this.map && this.autoRecenterNav) {
      this.map.easeTo({
        center: coords,
        zoom: 18,
        pitch: 45,
        bearing: pos.coords.heading || this.map.getBearing(),
        duration: 500
      });
    }

    // Update Navigation HUD
    this.updateNavProgress(coords);

    // Update status pill
    const statusPill = document.getElementById('cn-gps-status-pill');
    if (statusPill) {
      statusPill.className = 'gps-status-pill active';
      statusPill.textContent = `GPS: Live [±${acc}m]`;
    }
  },

  handleLiveGpsError: function(err) {
    console.warn('Active live GPS watch error:', err);
    const statusPill = document.getElementById('cn-gps-status-pill');
    if (statusPill) {
      statusPill.className = 'gps-status-pill denied';
      if (err.code === 1) statusPill.textContent = 'GPS: Denied';
      else if (err.code === 2) statusPill.textContent = 'GPS: Signal Lost';
      else statusPill.textContent = 'GPS: Timeout';
    }

    const accuracyPill = document.getElementById('cn-hud-accuracy-pill');
    if (accuracyPill) {
      accuracyPill.textContent = 'GPS Signal Degraded';
      accuracyPill.style.color = '#f43f5e';
    }

    if (err.code === 1) {
      showToast('Live GPS permission was revoked. Stopping navigation.', 'error');
      this.stopNavigation();
    }
  },

  simulateDemoNavigation: function() {
    // Generate route if none
    if (!this.activeRouteGeoJson) {
      this.calculateRoute();
    }

    const coords = (this.activeRouteGeoJson && this.activeRouteGeoJson.geometry)
      ? this.activeRouteGeoJson.geometry.coordinates
      : [];

    if (coords.length < 2) {
      showToast('Please calculate a valid route first before running demo simulation.', 'error');
      return;
    }

    this.isLiveGps = false;
    this.isGpsSimulated = true;
    this.activeNavigation = true;
    this.demoWaypoints = coords;
    this.demoWaypointIndex = 0;

    // Show Navigation HUD in Demo Mode
    this.renderActiveNavHud('demo');

    // Clear any active live watch
    if (this.gpsWatchId !== null) {
      navigator.geolocation.clearWatch(this.gpsWatchId);
      this.gpsWatchId = null;
    }

    if (this.demoNavInterval) {
      clearInterval(this.demoNavInterval);
    }

    showToast('Starting Demonstration Mode route playback (Pedestrian Pace)...', 'info');

    // Step through route waypoints
    this.demoNavInterval = setInterval(() => {
      if (this.demoWaypointIndex >= this.demoWaypoints.length) {
        clearInterval(this.demoNavInterval);
        this.demoNavInterval = null;
        showToast('You have arrived at your destination!', 'success');
        const instText = document.getElementById('cn-hud-instruction-text');
        if (instText) instText.textContent = 'You have arrived at your destination.';
        const progressBar = document.getElementById('cn-hud-progress-bar');
        if (progressBar) progressBar.style.width = '100%';
        const progressPct = document.getElementById('cn-hud-progress-pct');
        if (progressPct) progressPct.textContent = '100%';
        return;
      }

      const currentCoord = this.demoWaypoints[this.demoWaypointIndex];
      this.userCoordinates = currentCoord;
      this.plotUserLocationPuck(currentCoord, 5);

      if (this.map && this.autoRecenterNav) {
        this.map.easeTo({
          center: currentCoord,
          zoom: 17.5,
          pitch: 45,
          duration: 400
        });
      }

      this.updateNavProgress(currentCoord);
      this.demoWaypointIndex++;
    }, 1200);
  },

  stopNavigation: function() {
    if (this.gpsWatchId !== null) {
      navigator.geolocation.clearWatch(this.gpsWatchId);
      this.gpsWatchId = null;
    }
    if (this.demoNavInterval) {
      clearInterval(this.demoNavInterval);
      this.demoNavInterval = null;
    }
    this.activeNavigation = false;
    this.hideActiveNavHud();
    showToast('Active pedestrian navigation stopped.', 'info');
  },

  renderActiveNavHud: function(mode = 'live') {
    const hud = document.getElementById('cn-active-nav-hud');
    if (!hud) return;

    hud.classList.remove('hidden');
    const banner = document.getElementById('cn-floating-nav-banner');
    if (banner) banner.classList.remove('hidden');

    const modeText = document.getElementById('cn-hud-mode-text');
    const modeBadge = document.getElementById('cn-hud-mode-badge');
    const beacon = document.getElementById('cn-hud-beacon');
    const accuracyPill = document.getElementById('cn-hud-accuracy-pill');

    if (mode === 'live') {
      if (modeText) modeText.textContent = 'LIVE GPS NAVIGATION ACTIVE';
      if (modeBadge) modeBadge.className = 'hud-status-badge';
      if (beacon) beacon.className = 'pulse-beacon green';
      if (accuracyPill) accuracyPill.textContent = `Accuracy: ±${Math.round(this.currentAccuracy || 8)}m`;
    } else {
      if (modeText) modeText.textContent = 'DEMO WALK SIMULATION (PLAYBACK)';
      if (modeBadge) modeBadge.className = 'hud-status-badge demo';
      if (beacon) beacon.className = 'pulse-beacon amber';
      if (accuracyPill) accuracyPill.textContent = 'Simulated Pedestrian Pace';
    }

    // Scroll map or HUD into view
    hud.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  },

  hideActiveNavHud: function() {
    const hud = document.getElementById('cn-active-nav-hud');
    if (hud) hud.classList.add('hidden');
    const banner = document.getElementById('cn-floating-nav-banner');
    if (banner) banner.classList.add('hidden');
  },

  updateNavProgress: function(currentCoord) {
    if (!this.activeRouteGeoJson) return;

    const coords = this.activeRouteGeoJson.geometry ? this.activeRouteGeoJson.geometry.coordinates : [];
    if (coords.length < 2) return;

    const destCoord = coords[coords.length - 1];

    // Calculate approximate remaining distance
    const distRemaining = Math.round(this.calculateDistance(currentCoord, destCoord));
    const totalDist = Math.max(distRemaining, this.navTotalDistance || distRemaining);
    const progress = Math.min(100, Math.max(0, Math.round(((totalDist - distRemaining) / totalDist) * 100)));

    const remEl = document.getElementById('cn-hud-remaining-dist');
    if (remEl) remEl.textContent = distRemaining > 1000 ? `${(distRemaining / 1000).toFixed(1)} km` : `${distRemaining} m`;

    const timeRemainingSec = Math.round(distRemaining / 1.25); // 1.25 m/s walking speed
    const mins = Math.max(1, Math.round(timeRemainingSec / 60));
    const timeEl = document.getElementById('cn-hud-time');
    if (timeEl) timeEl.textContent = `~${mins} min${mins !== 1 ? 's' : ''}`;

    const now = new Date();
    const etaDate = new Date(now.getTime() + (timeRemainingSec * 1000));
    const etaHours = etaDate.getHours();
    const etaMins = String(etaDate.getMinutes()).padStart(2, '0');
    const etaAmpm = etaHours >= 12 ? 'PM' : 'AM';
    const etaClock = `${((etaHours + 11) % 12) + 1}:${etaMins} ${etaAmpm}`;

    const etaEl = document.getElementById('cn-hud-eta');
    if (etaEl) etaEl.textContent = etaClock;

    const barEl = document.getElementById('cn-hud-progress-bar');
    if (barEl) barEl.style.width = `${progress}%`;

    const pctEl = document.getElementById('cn-hud-progress-pct');
    if (pctEl) pctEl.textContent = `${progress}%`;

    // Next instruction update
    const instText = document.getElementById('cn-hud-instruction-text');
    const turnIcon = document.getElementById('cn-hud-turn-icon');
    const subMeta = document.getElementById('cn-hud-sub-meta');

    if (distRemaining < 25) {
      if (instText) instText.textContent = 'Approaching destination entrance. You have arrived.';
      if (turnIcon) turnIcon.textContent = '🏁';
    } else if (distRemaining < 80) {
      if (instText) instText.textContent = `In ${distRemaining}m, arrive at ${this.destLabel.split('(')[0].trim()}.`;
      if (turnIcon) turnIcon.textContent = '🎯';
    } else {
      if (instText) instText.textContent = `Continue straight along campus concourse toward ${this.destLabel.split('(')[0].trim()}.`;
      if (turnIcon) turnIcon.textContent = '🚶';
    }

    if (subMeta) {
      subMeta.textContent = `Destination: ${this.destLabel} • ${distRemaining}m to go`;
    }

    // Synchronize Floating Nav Banner
    const bInst = document.getElementById('cn-banner-instruction');
    const bIcon = document.getElementById('cn-banner-turn-icon');
    const bSub = document.getElementById('cn-banner-sub');
    const bDist = document.getElementById('cn-banner-dist');
    const bEta = document.getElementById('cn-banner-eta');
    if (bInst && instText) bInst.textContent = instText.textContent;
    if (bIcon && turnIcon) bIcon.textContent = turnIcon.textContent;
    if (bSub && subMeta) bSub.textContent = subMeta.textContent;
    if (bDist && remEl) bDist.textContent = remEl.textContent;
    if (bEta && etaEl) bEta.textContent = etaEl.textContent;
  },

  calculateDistance: function(coord1, coord2) {
    const R = 6371e3; // metres
    const lat1 = coord1[1] * Math.PI / 180;
    const lat2 = coord2[1] * Math.PI / 180;
    const dLat = (coord2[1] - coord1[1]) * Math.PI / 180;
    const dLon = (coord2[0] - coord1[0]) * Math.PI / 180;

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1) * Math.cos(lat2) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  },

  simulateCampusGps: function(coordKey = 'gate1') {
    this.isGpsSimulated = true;
    this.isLiveGps = false;
    const coords = coordKey === 'bh1' ? [75.70750, 31.25850] : [75.70250, 31.25050];
    const name = coordKey === 'bh1' ? 'Boys Hostel 1' : 'Main Gate 1 (Block 1 Entrance)';

    this.userCoordinates = coords;
    this.currentAccuracy = 12;
    this.gpsStatus = 'locked';

    const statusPill = document.getElementById('cn-gps-status-pill');
    if (statusPill) {
      statusPill.className = 'gps-status-pill active';
      statusPill.textContent = `GPS: Sim [${name.split('(')[0].trim()}]`;
    }

    this.plotUserLocationPuck(coords, 12);

    if (this.map) {
      this.map.flyTo({ center: coords, zoom: 17, pitch: 40, essential: true });
    }

    this.setStartLocation('gps', `📍 Simulated: ${name.split('(')[0].trim()}`);
    this.calculateRoute();

    showToast(`Simulated test GPS placed at ${name}.`, 'info');
  },

  plotUserLocationPuck: function(coords, accuracy = 15) {
    if (!this.map) return;

    if (this.userLocationMarker) {
      this.userLocationMarker.setLngLat(coords);
    } else {
      const el = document.createElement('div');
      el.className = 'user-puck-container';
      el.innerHTML = `
        <div class="user-puck-halo"></div>
        <div class="user-puck-core"></div>
      `;

      this.userLocationMarker = new maplibregl.Marker({ element: el })
        .setLngLat(coords)
        .addTo(this.map);
    }

    // Update or create accuracy circle GeoJSON polygon
    this.renderAccuracyCircle(coords, accuracy);
  },

  renderAccuracyCircle: function(coords, radiusMeters) {
    if (!this.map || !this.map.getSource) return;
    const source = this.map.getSource('accuracy-circle-source');
    if (!source) return;

    const circleGeoJson = this.createGeoJsonCircle(coords, Math.max(8, radiusMeters));
    source.setData(circleGeoJson);
  },

  createGeoJsonCircle: function(center, radiusInMeters, points = 32) {
    const coords = {
      latitude: center[1],
      longitude: center[0]
    };

    const km = radiusInMeters / 1000;
    const ret = [];
    const distanceX = km / (111.320 * Math.cos(coords.latitude * Math.PI / 180));
    const distanceY = km / 110.574;

    let theta, x, y;
    for (let i = 0; i < points; i++) {
      theta = (i / points) * (2 * Math.PI);
      x = distanceX * Math.cos(theta);
      y = distanceY * Math.sin(theta);
      ret.push([coords.longitude + x, coords.latitude + y]);
    }
    ret.push(ret[0]);

    return {
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [ret]
      }
    };
  },

  // -------------------------------------------------------------------------
  // MODULE 4: OPENROUTESERVICE & PEDESTRIAN ROUTING ENGINE
  // -------------------------------------------------------------------------
  initRouteLayers: function() {
    if (!this.map || !this.map.getSource) return;

    // Accuracy Circle Source
    if (!this.map.getSource('accuracy-circle-source')) {
      this.map.addSource('accuracy-circle-source', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] }
      });

      this.map.addLayer({
        id: this.accuracyCircleLayerId,
        type: 'fill',
        source: 'accuracy-circle-source',
        paint: {
          'fill-color': '#00f2fe',
          'fill-opacity': 0.08
        }
      });

      this.map.addLayer({
        id: this.accuracyCircleStrokeLayerId,
        type: 'line',
        source: 'accuracy-circle-source',
        paint: {
          'line-color': '#00f2fe',
          'line-width': 1.5,
          'line-opacity': 0.35
        }
      });
    }

    // Alternative Route Source
    if (!this.map.getSource('active-alt-route-source')) {
      this.map.addSource('active-alt-route-source', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] }
      });

      this.map.addLayer({
        id: this.routeAltLayerId,
        type: 'line',
        source: 'active-alt-route-source',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': '#a855f7',
          'line-width': 3.5,
          'line-dasharray': [2, 2],
          'line-opacity': 0.7
        }
      });
    }

    // Active Route Source
    if (!this.map.getSource('active-route-source')) {
      this.map.addSource('active-route-source', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] }
      });

      // Dark Casing Glow
      this.map.addLayer({
        id: this.routeCasingLayerId,
        type: 'line',
        source: 'active-route-source',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': '#030712',
          'line-width': 8,
          'line-opacity': 0.85
        }
      });

      // Neon Cyan Walking Path
      this.map.addLayer({
        id: this.routeLayerId,
        type: 'line',
        source: 'active-route-source',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': '#00f2fe',
          'line-width': 4.5,
          'line-opacity': 0.95
        }
      });
    }
  },

  updateOrsConfigBanner: function() {
    const banner = document.getElementById('cn-ors-config-banner');
    const badge = document.getElementById('cn-ors-mode-badge');
    const savedKey = localStorage.getItem(this.ORS_KEY_STORAGE_KEY);

    if (!banner) return;

    if (!savedKey || savedKey.trim().length < 10) {
      banner.classList.remove('hidden');
      banner.className = 'cn-config-alert info';
      banner.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <strong>ℹ️ OpenRouteService Live API Not Configured</strong>
            <p style="margin:2px 0 0 0; font-size:0.75rem; color:#cbd5e1;">
              Live walking routing requires a free API key from openrouteservice.org. Currently operating on the local Campus Concourse Pathfinder.
            </p>
          </div>
          <button type="button" class="btn btn-xs btn-primary" id="btn-banner-config-ors">
            ⚙️ Configure Key
          </button>
        </div>
      `;

      if (badge) {
        badge.textContent = 'CAMPUS PREVIEW (KEY NOT SET)';
        badge.style.background = 'rgba(245,158,11,0.15)';
        badge.style.color = '#f59e0b';
        badge.style.border = '1px solid rgba(245,158,11,0.3)';
      }

      const cfgBtn = document.getElementById('btn-banner-config-ors');
      if (cfgBtn) {
        cfgBtn.addEventListener('click', () => {
          const modal = document.getElementById('modal-routing-config');
          if (modal) modal.classList.remove('hidden');
        });
      }

    } else {
      banner.classList.remove('hidden');
      banner.className = 'cn-config-alert success';
      banner.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <strong>🟢 OpenRouteService Live API Connected</strong>
            <p style="margin:2px 0 0 0; font-size:0.75rem; color:#cbd5e1;">
              Live pedestrian routing enabled using your saved OpenRouteService credentials.
            </p>
          </div>
          <button type="button" class="btn btn-xs btn-glass" id="btn-banner-edit-ors">
            Key Settings
          </button>
        </div>
      `;

      if (badge) {
        badge.textContent = 'OPENROUTESERVICE LIVE';
        badge.style.background = 'rgba(16,185,129,0.15)';
        badge.style.color = '#10b981';
        badge.style.border = '1px solid rgba(16,185,129,0.3)';
      }

      const editBtn = document.getElementById('btn-banner-edit-ors');
      if (editBtn) {
        editBtn.addEventListener('click', () => {
          const modal = document.getElementById('modal-routing-config');
          if (modal) modal.classList.remove('hidden');
        });
      }
    }
  },

    calculateRoute: async function(showRouteCard = true) {
    let startCoords = [75.70250, 31.25050]; // Default Gate 1
    let startName = 'Main Gate 1 (Block 1 Entrance)';

    if (this.startVal === 'gps') {
      if (this.userCoordinates) {
        startCoords = this.userCoordinates;
        startName = this.isLiveGps ? 'My Current Location' : 'Simulated GPS Location';
      } else {
        startCoords = [75.70250, 31.25050];
        startName = 'Main Gate 1 (GPS Standby)';
      }
    } else {
      const sb = this.verifiedBuildings.find(b => b.id === this.startVal);
      if (sb) {
        startCoords = sb.coordinates;
        startName = sb.name;
      }
    }

    let destCoords = [75.70550, 31.25650]; // Default Block 34
    let destName = 'Block 34 (School of Computer Science & Engg)';
    const db = this.verifiedBuildings.find(b => b.id === this.destVal);
    if (db) {
      destCoords = db.coordinates;
      destName = db.name;
    }

    let primaryRoute = null;
    let altRoute = null;
    let distanceMeters = 0;
    let durationSec = 0;
    let parsedSteps = [];
    this.alternativeRoutes = [];

    // 1. Query Real OpenStreetMap Footpath Router via /api/route local proxy
    try {
      const proxyUrl = `/api/route?startLng=${startCoords[0]}&startLat=${startCoords[1]}&destLng=${destCoords[0]}&destLat=${destCoords[1]}&profile=foot`;
      const res = await fetch(proxyUrl);
      if (res.ok) {
        const data = await res.json();
        if (data.routes && data.routes.length > 0) {
          const r = data.routes[0];
          const isExternalDetour = r.distance > 2400 || (r.legs && r.legs[0] && r.legs[0].steps && r.legs[0].steps.some(s => (s.name && s.name.toLowerCase().includes('link road')) || (s.name && s.name.toLowerCase().includes('khusropur'))));

          if (!isExternalDetour) {
            primaryRoute = {
              type: 'Feature',
              geometry: r.geometry,
              properties: { name: 'Real OSM Campus Footway' }
            };
            distanceMeters = Math.round(r.distance);
            const realisticWalkSec = Math.round(distanceMeters / 1.3);
            durationSec = Math.max(Math.round(r.duration), realisticWalkSec);

            if (r.legs && r.legs[0] && r.legs[0].steps) {
              parsedSteps = r.legs[0].steps.map((s, idx) => {
                const type = s.maneuver.type;
                const mod = s.maneuver.modifier || '';
                const name = s.name || (idx === 0 ? 'Main University Concourse' : 'Campus Walkway');
                const dist = Math.round(s.distance);
                let icon = '🚶';
                let instruction = '';

                if (type === 'depart') {
                  icon = '🏁';
                  instruction = `Start at ${startName} and follow ${name}`;
                } else if (type === 'arrive') {
                  icon = '🎯';
                  instruction = `Arrive at ${destName}`;
                } else if (type === 'turn') {
                  icon = mod.includes('right') ? '↱' : (mod.includes('left') ? '↰' : '⬆');
                  instruction = `Turn ${mod} onto ${name}`;
                } else {
                  icon = '⬆';
                  instruction = `Continue ${mod ? mod + ' ' : ''}on ${name}`;
                }
                return {
                  icon,
                  instruction,
                  distance: dist,
                  modifier: mod,
                  location: s.maneuver.location
                };
              });
            }

            if (data.routes.length > 1) {
              const a = data.routes[1];
              altRoute = {
                type: 'Feature',
                geometry: a.geometry,
                properties: { name: 'Alternative Campus Path' }
              };
              this.alternativeRoutes = [
                { name: 'Primary Walking Route', geojson: primaryRoute, distance: distanceMeters, duration: durationSec, steps: parsedSteps },
                { name: 'Alternative Concourse', geojson: altRoute, distance: Math.round(a.distance), duration: Math.round(a.duration), steps: [] }
              ];
            }
          } else {
            console.log('OSRM external link road detour detected. Utilizing direct campus concourse walkway.');
          }
        }
      }
    } catch (e) {
      console.warn('OSRM router error, utilizing topological concourse graph:', e);
    }

    // 2. Fallback: High-Fidelity Campus Concourse Network Graph (Strictly on paved roads)
    if (!primaryRoute) {
      const pathData = this.generateTopologicalConcourseRoute(startCoords, destCoords, startName, destName);
      primaryRoute = pathData.geojson;
      distanceMeters = pathData.distance;
      durationSec = pathData.duration;
      parsedSteps = pathData.steps;
    }

    this.activeRouteGeoJson = primaryRoute;
    this.navTotalDistance = distanceMeters;
    this.navRemainingDistance = distanceMeters;
    this.navDurationSec = durationSec;
    this.routeCoordinates = primaryRoute.geometry ? primaryRoute.geometry.coordinates : [];
    this.activeManeuverSteps = parsedSteps;

    // Render route on map
    this.renderRouteOnMap(primaryRoute, altRoute);

    // Show Google Maps Route Preview Summary Card when explicitly requested
    if (showRouteCard) {
      this.renderGoogleMapsRouteCard(distanceMeters, durationSec, startName, destName);
    }

    // Update Drawer Route Planner UI
    const timeEl = document.getElementById('cn-metric-time');
    const distEl = document.getElementById('cn-metric-dist');
    const stepsEl = document.getElementById('cn-route-steps');
    const stepsCount = document.getElementById('cn-route-steps-count');
    const etaEl = document.getElementById('cn-metric-eta');

    const mins = Math.max(1, Math.round(durationSec / 60));
    if (timeEl) timeEl.textContent = `~${mins} min${mins !== 1 ? 's' : ''}`;
    if (distEl) distEl.textContent = distanceMeters > 1000 ? `${(distanceMeters / 1000).toFixed(1)} km` : `${distanceMeters} m`;

    const now = new Date();
    const etaDate = new Date(now.getTime() + (durationSec * 1000));
    const etaClock = `${((etaDate.getHours() + 11) % 12) + 1}:${String(etaDate.getMinutes()).padStart(2, '0')} ${etaDate.getHours() >= 12 ? 'PM' : 'AM'}`;
    if (etaEl) etaEl.textContent = etaClock;

    if (stepsCount) stepsCount.textContent = `${parsedSteps.length} Steps`;
    if (stepsEl) {
      stepsEl.innerHTML = parsedSteps.map((st, i) => `
        <li class="step-item">
          <span class="step-num">${st.icon || (i + 1)}</span>
          <span style="flex:1; line-height: 1.4;">${escapeHtml(st.instruction)} ${st.distance ? `(${st.distance}m)` : ''}</span>
        </li>
      `).join('');
    }
  },

  renderAlternativeRoutesPills: function() {
    const row = document.getElementById('cn-alt-routes-row');
    const pills = document.getElementById('cn-alt-routes-pills');
    if (!row || !pills) return;

    if (!this.alternativeRoutes || this.alternativeRoutes.length < 2) {
      row.classList.add('hidden');
      return;
    }

    row.classList.remove('hidden');
    pills.innerHTML = this.alternativeRoutes.map((rt, idx) => {
      const isAlt = idx > 0;
      const label = rt.name || (idx === 0 ? 'Route 1: Primary Walk' : `Route ${idx + 1}: Alternative`);
      const dist = rt.distance ? (rt.distance > 1000 ? `${(rt.distance / 1000).toFixed(1)}km` : `${rt.distance}m`) : '';
      const dur = rt.duration ? `~${Math.max(1, Math.round(rt.duration / 60))}m` : '';
      return `
        <button type="button" class="alt-route-pill ${idx === this.activeRouteIndex ? 'active' : ''}" data-route-index="${idx}">
          ${escapeHtml(label)} ${dist ? `(${dist}, ${dur})` : ''}
        </button>
      `;
    }).join('');

    pills.querySelectorAll('.alt-route-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const idx = parseInt(pill.getAttribute('data-route-index'), 10);
        this.selectAlternativeRoute(idx);
      });
    });
  },

  selectAlternativeRoute: function(index) {
    if (!this.alternativeRoutes || !this.alternativeRoutes[index]) return;
    this.activeRouteIndex = index;
    const selected = this.alternativeRoutes[index];
    const geojson = selected.geojson || selected;
    this.activeRouteGeoJson = geojson;

    this.renderRouteOnMap(geojson);
    this.renderAlternativeRoutesPills();

    if (selected.steps && selected.steps.length > 0) {
      const stepsEl = document.getElementById('cn-route-steps');
      if (stepsEl) {
        stepsEl.innerHTML = selected.steps.map((st, i) => `
          <li class="step-item">
            <span class="step-num">${i + 1}</span>
            <span style="flex:1; line-height: 1.4;">${escapeHtml(st)}</span>
          </li>
        `).join('');
      }
    }

    showToast(`Switched to Alternative Route ${index + 1}.`, 'info');
  },

  generateCampusWalkwayPath: function(startCoord, endCoord, startName, destName, isAlternative = false) {
    const waypoints = [startCoord];

    // Arterial Campus Concourse Network Points
    const GATE_1_CONCOURSE = [75.70200, 31.24950];
    const UNIMALL_CENTRAL_HUB = [75.70300, 31.25310];
    const LIBRARY_SPINE = [75.70320, 31.25410];
    const CSE_LAWN_JUNCTION = [75.70180, 31.25580];
    const EAST_HOSTEL_CORRIDOR = [75.70660, 31.25700];

    if (!isAlternative) {
      // Primary concourse routing
      if (startCoord[1] < 31.2520 && endCoord[1] > 31.2530) {
        waypoints.push(GATE_1_CONCOURSE);
      }
      if (startCoord[1] < 31.2540 && endCoord[1] > 31.2540) {
        waypoints.push(UNIMALL_CENTRAL_HUB);
      }
      if (endCoord[1] >= 31.2550) {
        waypoints.push(LIBRARY_SPINE);
        waypoints.push(CSE_LAWN_JUNCTION);
      }
    } else {
      // Alternative peripheral route through east hostel corridor
      waypoints.push([75.70420, 31.25200]);
      waypoints.push(EAST_HOSTEL_CORRIDOR);
      waypoints.push([75.70650, 31.25620]);
    }

    waypoints.push(endCoord);

    // Calculate total distance
    let totalDist = 0;
    for (let i = 0; i < waypoints.length - 1; i++) {
      totalDist += this.calculateDistance(waypoints[i], waypoints[i + 1]);
    }
    totalDist = Math.round(totalDist);

    const walkingSpeed = 1.25; // 4.5 km/h
    const duration = Math.round(totalDist / walkingSpeed);

    const steps = [
      `Start at ${startName} and head toward Central Boulevard.`,
      isAlternative ? 'Proceed along the East Sector concourse walkway.' : 'Continue past Lovely Mall (Uni-Mall) toward University Central Library.',
      `Turn slightly onto the north plaza approach leading to ${destName}.`,
      `Arrive at ${destName} entrance.`
    ];

    return {
      distance: totalDist,
      duration: duration,
      steps: steps,
      geojson: {
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: waypoints
        },
        properties: { name: 'Campus Concourse Walkway' }
      }
    };
  },

  renderRouteOnMap: function(geojson, altGeojson = null) {
    // Render route on illustrated site plan SVG layer
    this.renderSitePlanRoute();

    if (!this.map || !this.map.getSource) return;

    const source = this.map.getSource('active-route-source');
    if (source && geojson) {
      source.setData(geojson);
    }

    const altSource = this.map.getSource('active-alt-route-source');
    if (altSource) {
      if (altGeojson) {
        altSource.setData(altGeojson);
      } else {
        altSource.setData({ type: 'FeatureCollection', features: [] });
      }
    }

    // Fit bounds to show entire route only when map viewport is actually visible
    const coords = geojson.geometry ? geojson.geometry.coordinates : [];
    const containerEl = this.map.getContainer ? this.map.getContainer() : null;
    if (coords.length > 1 && containerEl && containerEl.clientWidth > 0 && containerEl.clientHeight > 0) {
      const bounds = coords.reduce((b, coord) => b.extend(coord), new maplibregl.LngLatBounds(coords[0], coords[0]));
      this.map.fitBounds(bounds, {
        padding: { top: 120, bottom: 70, left: 120, right: 80 },
        maxZoom: 16.8,
        duration: 600
      });
    }
  },

  clearRoute: function() {
    this.stopNavigation();

    const siteSvg = document.getElementById('cn-site-plan-route-svg');
    if (siteSvg) siteSvg.innerHTML = '';

    if (this.map && this.map.getSource) {
      const source = this.map.getSource('active-route-source');
      if (source) source.setData({ type: 'FeatureCollection', features: [] });

      const altSource = this.map.getSource('active-alt-route-source');
      if (altSource) altSource.setData({ type: 'FeatureCollection', features: [] });
    }

    this.activeRouteGeoJson = null;
    this.alternativeRoutes = [];

    const altRow = document.getElementById('cn-alt-routes-row');
    if (altRow) altRow.classList.add('hidden');

    const stepsEl = document.getElementById('cn-route-steps');
    if (stepsEl) {
      stepsEl.innerHTML = '<li class="step-item"><span style="color:var(--text-dim);">No active route. Search starting location and destination above.</span></li>';
    }

    const distEl = document.getElementById('cn-metric-dist');
    const timeEl = document.getElementById('cn-metric-time');
    const etaEl = document.getElementById('cn-metric-eta');
    if (distEl) distEl.textContent = '0 m';
    if (timeEl) timeEl.textContent = '--';
    if (etaEl) etaEl.textContent = '--:--';

    showToast('Active pedestrian route cleared.', 'info');
  },

  swapRoute: function() {
    const tempVal = this.startVal;
    const tempLabel = this.startLabel;

    this.startVal = this.destVal;
    this.startLabel = this.destLabel;

    this.destVal = tempVal;
    this.destLabel = tempLabel;

    const startInput = document.getElementById('cn-nav-start-input');
    const startValHidden = document.getElementById('cn-nav-start-val');
    const destInput = document.getElementById('cn-nav-dest-input');
    const destValHidden = document.getElementById('cn-nav-dest-val');

    if (startInput) startInput.value = this.startLabel;
    if (startValHidden) startValHidden.value = this.startVal;

    if (destInput) destInput.value = this.destLabel;
    if (destValHidden) destValHidden.value = this.destVal;

    this.calculateRoute();
    showToast('Start and destination swapped.', 'info');
  },

  setStartLocation: function(val, label) {
    this.startVal = val;
    this.startLabel = label;
    const startInput = document.getElementById('cn-nav-start-input');
    const startValHidden = document.getElementById('cn-nav-start-val');
    const clearBtn = document.getElementById('cn-btn-start-clear');

    if (startInput) startInput.value = label;
    if (startValHidden) startValHidden.value = val;
    if (clearBtn) clearBtn.classList.remove('hidden');

    const startSelect = document.getElementById('cn-nav-start-select');
    if (startSelect) startSelect.value = val;
  },

  setDestLocation: function(val, label) {
    this.destVal = val;
    this.destLabel = label;
    const destInput = document.getElementById('cn-nav-dest-input');
    const destValHidden = document.getElementById('cn-nav-dest-val');
    const clearBtn = document.getElementById('cn-btn-dest-clear');

    if (destInput) destInput.value = label;
    if (destValHidden) destValHidden.value = val;
    if (clearBtn) clearBtn.classList.remove('hidden');

    const destSelect = document.getElementById('cn-nav-dest-select');
    if (destSelect) destSelect.value = val;
  },

  initRoutePlannerInputs: function() {
    const startInput = document.getElementById('cn-nav-start-input');
    const destInput = document.getElementById('cn-nav-dest-input');
    const startClear = document.getElementById('cn-btn-start-clear');
    const destClear = document.getElementById('cn-btn-dest-clear');
    const startGpsBtn = document.getElementById('cn-btn-start-gps');

    // Start Input Autocomplete
    if (startInput) {
      startInput.addEventListener('focus', () => {
        this.renderRouteInputDropdown('start', startInput.value);
      });
      startInput.addEventListener('input', (e) => {
        if (startClear) startClear.classList.toggle('hidden', !e.target.value);
        this.renderRouteInputDropdown('start', e.target.value);
      });
    }

    // Destination Input Autocomplete
    if (destInput) {
      destInput.addEventListener('focus', () => {
        this.renderRouteInputDropdown('dest', destInput.value);
      });
      destInput.addEventListener('input', (e) => {
        if (destClear) destClear.classList.toggle('hidden', !e.target.value);
        this.renderRouteInputDropdown('dest', e.target.value);
      });
    }

    // Clear buttons
    if (startClear) {
      startClear.addEventListener('click', () => {
        if (startInput) { startInput.value = ''; startInput.focus(); }
        startClear.classList.add('hidden');
        this.renderRouteInputDropdown('start', '');
      });
    }

    if (destClear) {
      destClear.addEventListener('click', () => {
        if (destInput) { destInput.value = ''; destInput.focus(); }
        destClear.classList.add('hidden');
        this.renderRouteInputDropdown('dest', '');
      });
    }

    // GPS Button on Start field
    if (startGpsBtn) {
      startGpsBtn.addEventListener('click', () => {
        this.requestUserLocation();
      });
    }

    // Close route dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      const startWrap = document.getElementById('cn-start-field-wrap');
      const destWrap = document.getElementById('cn-dest-field-wrap');
      const startDropdown = document.getElementById('cn-start-autocomplete-dropdown');
      const destDropdown = document.getElementById('cn-dest-autocomplete-dropdown');

      if (startWrap && startDropdown && !startWrap.contains(e.target)) {
        startDropdown.classList.add('hidden');
      }
      if (destWrap && destDropdown && !destWrap.contains(e.target)) {
        destDropdown.classList.add('hidden');
      }
    });
  },

  renderRouteInputDropdown: function(type, rawQuery) {
    const dropdown = document.getElementById(type === 'start' ? 'cn-start-autocomplete-dropdown' : 'cn-dest-autocomplete-dropdown');
    if (!dropdown) return;

    const query = (rawQuery || '').trim().toLowerCase();
    const items = [];

    // If start input, include "My Current GPS Location"
    if (type === 'start') {
      const isSelected = this.startVal === 'gps';
      items.push({
        id: 'gps',
        title: '📍 My Current Location (GPS)',
        sub: this.userCoordinates ? `Coordinates: ${this.userCoordinates[0].toFixed(4)}, ${this.userCoordinates[1].toFixed(4)}` : 'Browser Geolocation API',
        icon: '🛰️'
      });
    }

    // Filter campus buildings
    this.verifiedBuildings.forEach(b => {
      const matchCode = b.code.toLowerCase().includes(query);
      const matchName = b.name.toLowerCase().includes(query);
      const matchCat = b.category.toLowerCase().includes(query);
      if (!query || matchCode || matchName || matchCat) {
        items.push({
          id: b.id,
          title: `${b.code} - ${b.name}`,
          sub: `${b.category} • ${b.location}`,
          icon: '🏛️'
        });
      }
    });

    if (items.length === 0) {
      dropdown.innerHTML = '<div style="padding:10px 14px; font-size:0.75rem; color:#94a3b8;">No matching buildings found</div>';
      dropdown.classList.remove('hidden');
      return;
    }

    dropdown.innerHTML = items.map(item => `
      <div class="cn-route-ac-item" data-id="${item.id}" data-title="${escapeHtml(item.title)}">
        <span class="cn-route-ac-icon">${item.icon}</span>
        <div>
          <div class="cn-route-ac-title">${escapeHtml(item.title)}</div>
          <div class="cn-route-ac-sub">${escapeHtml(item.sub)}</div>
        </div>
      </div>
    `).join('');

    dropdown.classList.remove('hidden');

    dropdown.querySelectorAll('.cn-route-ac-item').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-id');
        const title = el.getAttribute('data-title');

        if (type === 'start') {
          if (id === 'gps' && !this.userCoordinates) {
            this.requestUserLocation();
          } else {
            this.setStartLocation(id, title);
            this.calculateRoute();
          }
        } else {
          this.setDestLocation(id, title);
          this.calculateRoute();
        }

        dropdown.classList.add('hidden');
      });
    });
  },

  // -------------------------------------------------------------------------
  // MODULE 5: STREET-LEVEL IMAGERY (PANORAMAX)
  // -------------------------------------------------------------------------
  inspectPanoramax: function(buildingId) {
    const modal = document.getElementById('modal-panoramax-viewer');
    if (!modal) return;

    let targetName = 'LPU Campus Perimeter';
    let targetCoords = '31.2536° N, 75.7037° E';

    if (buildingId) {
      const b = this.verifiedBuildings.find(item => item.id === buildingId);
      if (b) {
        targetName = b.name;
        targetCoords = `${b.coordinates[1].toFixed(5)}° N, ${b.coordinates[0].toFixed(5)}° E`;
      }
    }

    const titleEl = document.getElementById('modal-panoramax-title');
    if (titleEl) {
      titleEl.textContent = `Panoramax Street Coverage: ${targetName}`;
    }

    const statusText = document.getElementById('panoramax-status-text');
    if (statusText) {
      statusText.textContent = `Coverage Unavailable at ${targetCoords} (0 Photos)`;
    }

    modal.classList.remove('hidden');
  },

  // -------------------------------------------------------------------------
  // MODULE 6: CAMPUS BUILDING SELECTION & DIRECTORY
  // -------------------------------------------------------------------------

  // -------------------------------------------------------------------------
  // GOOGLE MAPS FULL-SCREEN INTERFACE METHODS
  // -------------------------------------------------------------------------
  toggleNavDrawer: function(forceOpen) {
    const drawer = document.getElementById('cn-nav-drawer');
    const restoreTab = document.getElementById('cn-btn-drawer-tab');
    if (!drawer) return;
    const isCollapsed = drawer.classList.contains('collapsed');
    const shouldOpen = (forceOpen !== undefined) ? !!forceOpen : isCollapsed;
    drawer.classList.toggle('collapsed', !shouldOpen);
    if (restoreTab) {
      restoreTab.classList.toggle('hidden', shouldOpen);
    }
    // Prevent overlapping bottom-left route card while full drawer is open
    if (shouldOpen) {
      const routeCard = document.getElementById('gmaps-route-card');
      if (routeCard) routeCard.classList.add('hidden');
      const placeCard = document.getElementById('gmaps-place-card');
      if (placeCard) placeCard.classList.add('hidden');
    }
    if (this.map) {
      setTimeout(() => this.map.resize(), 320);
    }
  },

  switchDrawerTab: function(paneId) {
    this.toggleNavDrawer(true);
    const tabDirections = document.getElementById('cn-tab-btn-directions');
    const tabDirectory = document.getElementById('cn-tab-btn-directory');
    const tabPlace = document.getElementById('cn-tab-btn-place');
    const panePlanner = document.getElementById('cn-drawer-pane-planner');
    const paneDirectory = document.getElementById('cn-drawer-pane-directory');
    const paneDetails = document.getElementById('cn-drawer-pane-details');

    const isPlanner = paneId === 'planner';
    const isDirectory = paneId === 'directory';
    const isDetails = paneId === 'details';

    if (tabDirections) { tabDirections.classList.toggle('active', isPlanner); tabDirections.setAttribute('aria-selected', isPlanner ? 'true' : 'false'); }
    if (tabDirectory) { tabDirectory.classList.toggle('active', isDirectory); tabDirectory.setAttribute('aria-selected', isDirectory ? 'true' : 'false'); }
    if (tabPlace) { tabPlace.classList.toggle('active', isDetails); tabPlace.setAttribute('aria-selected', isDetails ? 'true' : 'false'); }

    if (panePlanner) panePlanner.classList.toggle('active', isPlanner);
    if (paneDirectory) paneDirectory.classList.toggle('active', isDirectory);
    if (paneDetails) paneDetails.classList.toggle('active', isDetails);
  },

  renderPlaceDetails: function(bldg) {
    const card = document.getElementById('cn-place-details-card');
    if (!card || !bldg) return;

    card.innerHTML = `
      <div class="cn-pd-hero">
        <div class="cn-pd-badge-row" style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
          <span class="bldg-code-badge" style="background:var(--neon-cyan); color:#030712; font-weight:800; font-size:0.75rem; padding:2px 8px; border-radius:6px;">${escapeHtml(bldg.code)}</span>
          <span class="badge" style="background:rgba(0,242,254,0.12); color:var(--neon-cyan); border:1px solid rgba(0,242,254,0.25); font-size:0.68rem; padding:2px 8px; border-radius:12px;">${escapeHtml(bldg.category)}</span>
        </div>
        <h3 class="cn-pd-title" style="margin:0 0 6px 0; font-size:1.15rem; font-weight:700; color:#f8fafc;">${escapeHtml(bldg.name)}</h3>
        <div class="cn-pd-location" style="display:flex; align-items:center; gap:6px; font-size:0.76rem; color:#94a3b8;">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          <span>${escapeHtml(bldg.location)} • ${bldg.coordinates[1].toFixed(5)}°N, ${bldg.coordinates[0].toFixed(5)}°E</span>
        </div>
      </div>
      <p class="cn-pd-desc" style="font-size:0.82rem; color:#cbd5e1; line-height:1.5; margin:10px 0 12px 0;">${escapeHtml(bldg.description)}</p>
      ${(bldg.amenities && bldg.amenities.length > 0) ? `
        <div class="cn-pd-amenities" style="margin-bottom:12px;">
          <h5 class="cn-pd-section-sub" style="font-size:0.72rem; text-transform:uppercase; color:var(--neon-cyan); letter-spacing:0.5px; margin:12px 0 6px 0;">Key Facilities &amp; Services</h5>
          <div class="amenities-wrap" style="display:flex; flex-wrap:wrap; gap:6px; margin-top:4px;">
            ${bldg.amenities.map(a => `<span class="amenity-chip" style="font-size:0.72rem; padding:3px 8px; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:8px; color:#cbd5e1;">✓ ${escapeHtml(a)}</span>`).join('')}
          </div>
        </div>
      ` : ''}
      ${(bldg.floors && bldg.floors.length > 0) ? `
        <div class="cn-pd-floors" style="margin-bottom:14px;">
          <h5 class="cn-pd-section-sub" style="font-size:0.72rem; text-transform:uppercase; color:var(--neon-cyan); letter-spacing:0.5px; margin:12px 0 6px 0;">Floor &amp; Department Directory</h5>
          <div class="floor-rows-list" style="display:flex; flex-direction:column; gap:6px; margin-top:4px;">
            ${bldg.floors.map(f => `
              <div class="floor-level-row" style="display:flex; align-items:flex-start; gap:8px; padding:6px 8px; background:rgba(255,255,255,0.02); border-radius:6px;">
                <span class="floor-tag" style="font-size:0.68rem; font-weight:700; color:var(--neon-cyan); background:rgba(0,242,254,0.1); padding:2px 6px; border-radius:4px; white-space:nowrap;">${escapeHtml(f.level)}</span>
                <span class="floor-desc-text" style="font-size:0.74rem; color:#94a3b8; line-height:1.3;">${escapeHtml(f.description)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
      <div class="cn-pd-actions" style="display:flex; flex-direction:column; gap:8px; margin-top:16px;">
        <button type="button" class="btn btn-sm btn-primary btn-block btn-pd-route" data-bldg-id="${bldg.id}">
          <span>🚶 Directions to here</span>
        </button>
        <button type="button" class="btn btn-sm btn-glass btn-block btn-pd-tour" data-bldg-id="${bldg.id}">
          <span>📸 360° Virtual Tour / Street View</span>
        </button>
      </div>
    `;

    const routeBtn = card.querySelector('.btn-pd-route');
    if (routeBtn) {
      routeBtn.addEventListener('click', () => {
        this.setDestLocation(bldg.id, `${bldg.code} - ${bldg.name}`);
        this.calculateRoute();
        this.switchDrawerTab('planner');
        showToast(`Route destination set to ${bldg.name}.`, 'success');
      });
    }

    const tourBtn = card.querySelector('.btn-pd-tour');
    if (tourBtn) {
      tourBtn.addEventListener('click', () => {
        this.openStreetViewModal(bldg);
      });
    }

    this.switchDrawerTab('details');
  },

  openStreetViewModal: function(bldg) {
    const modal = document.getElementById('modal-street-view');
    if (!modal) {
      this.inspectPanoramax(bldg ? bldg.id : null);
      return;
    }
    const titleEl = document.getElementById('modal-street-view-title');
    if (titleEl && bldg) {
      titleEl.textContent = `Campus 360° Tour: ${bldg.name}`;
    }
    modal.classList.remove('hidden');
  },


  // -------------------------------------------------------------------------
  // REAL GOOGLE MAPS ROUTE CARD & PLACE CARD CONTROLLERS
  // -------------------------------------------------------------------------
  renderGoogleMapsRouteCard: function(distanceMeters, durationSec, startName, destName) {
    const card = document.getElementById('gmaps-route-card');
    if (!card) return;

    // Collapse side drawer if open so route card never stacks on top of drawer
    const drawer = document.getElementById('cn-nav-drawer');
    if (drawer && !drawer.classList.contains('collapsed')) {
      drawer.classList.add('collapsed');
      const restoreTab = document.getElementById('cn-btn-drawer-tab');
      if (restoreTab) restoreTab.classList.remove('hidden');
    }

    const timeEl = document.getElementById('gmaps-route-time');
    const distEl = document.getElementById('gmaps-route-dist');
    const viaEl = document.getElementById('gmaps-route-via');

    const mins = Math.max(1, Math.round(durationSec / 60));
    if (timeEl) timeEl.textContent = `${mins} min`;
    if (distEl) distEl.textContent = `(${distanceMeters > 1000 ? (distanceMeters / 1000).toFixed(1) + ' km' : distanceMeters + ' m'})`;
    if (viaEl) viaEl.textContent = `via Central Boulevard & Walkway Axis • Fastest route along OpenStreetMap footways`;

    card.classList.remove('hidden');

    // Hide place card while in route preview
    const placeCard = document.getElementById('gmaps-place-card');
    if (placeCard) placeCard.classList.add('hidden');
  },

  renderGoogleMapsPlaceCard: function(bldg) {
    const card = document.getElementById('gmaps-place-card');
    if (!card || !bldg) return;

    const codeEl = document.getElementById('gmaps-place-code');
    const catEl = document.getElementById('gmaps-place-category');
    const titleEl = document.getElementById('gmaps-place-title');
    const descEl = document.getElementById('gmaps-place-desc');
    const amenitiesEl = document.getElementById('gmaps-place-amenities');

    if (codeEl) codeEl.textContent = bldg.code;
    if (catEl) catEl.textContent = bldg.category;
    if (titleEl) titleEl.textContent = bldg.name;
    if (descEl) descEl.textContent = bldg.description;

    if (amenitiesEl) {
      amenitiesEl.innerHTML = (bldg.amenities || []).slice(0, 4).map(a => `
        <span class="amenity-chip" style="font-size:0.72rem; padding:3px 8px; background:rgba(255,255,255,0.06); border-radius:12px; margin-right:4px;">✓ ${escapeHtml(a)}</span>
      `).join('');
    }

    card.classList.remove('hidden');

    // Wire action buttons
    const dirBtn = document.getElementById('gmaps-action-directions');
    if (dirBtn) {
      dirBtn.onclick = () => {
        this.setDestLocation(bldg.id, `${bldg.code} - ${bldg.name}`);
        this.calculateRoute();
        card.classList.add('hidden');
      };
    }

    const startBtn = document.getElementById('gmaps-action-start');
    if (startBtn) {
      startBtn.onclick = () => {
        this.setDestLocation(bldg.id, `${bldg.code} - ${bldg.name}`);
        this.calculateRoute().then(() => {
          card.classList.add('hidden');
          this.startRealGoogleNavigation();
        });
      };
    }

    const tourBtn = document.getElementById('gmaps-action-tour');
    if (tourBtn) {
      tourBtn.onclick = () => {
        this.openStreetViewModal(bldg);
      };
    }

    const closeBtn = document.getElementById('gmaps-place-close');
    if (closeBtn) {
      closeBtn.onclick = () => card.classList.add('hidden');
    }
  },

  // -------------------------------------------------------------------------
  // REAL GOOGLE MAPS LIVE TURN-BY-TURN IN-WALK NAVIGATION HUD
  // -------------------------------------------------------------------------
  startRealGoogleNavigation: function(isDemo = true) {
    if (!this.activeRouteGeoJson || !this.routeCoordinates || this.routeCoordinates.length < 2) {
      this.calculateRoute().then(() => this.startRealGoogleNavigation(isDemo));
      return;
    }

    this.activeNavigation = true;
    this.activeManeuverIndex = 0;

    // 1. Hide preview cards and top bar
    const routeCard = document.getElementById('gmaps-route-card');
    const placeCard = document.getElementById('gmaps-place-card');
    const drawer = document.getElementById('cn-nav-drawer');
    const topBar = document.getElementById('cn-floating-top-bar');

    if (routeCard) routeCard.classList.add('hidden');
    if (placeCard) placeCard.classList.add('hidden');
    if (drawer) drawer.classList.add('collapsed');
    if (topBar) topBar.classList.add('hidden');

    // 2. Show Google Maps Navigation HUD
    const navTopBar = document.getElementById('gmaps-nav-top-bar');
    const navBottomBar = document.getElementById('gmaps-nav-bottom-bar');
    if (navTopBar) navTopBar.classList.remove('hidden');
    if (navBottomBar) navBottomBar.classList.remove('hidden');

    // 3. Camera Swoop into Navigation Perspective (Google Maps style)
    const startCoord = this.routeCoordinates[0];
    const secondCoord = this.routeCoordinates[1];
    const initialBearing = this.calculateBearing(startCoord, secondCoord);

    if (this.map) {
      this.map.flyTo({
        center: startCoord,
        zoom: 18.2,
        pitch: 62,
        bearing: initialBearing,
        essential: true,
        duration: 1200
      });
    }

    // 4. Update HUD with first maneuver and speak instruction
    const firstStep = (this.activeManeuverSteps && this.activeManeuverSteps[0]) 
      ? this.activeManeuverSteps[0].instruction 
      : 'Head northeast on University Boulevard';

    this.updateGoogleNavHud(firstStep, 'In 50 m', 'Toward Central Campus Concourse', '↱');
    this.speakGuidance(`Starting navigation. ${firstStep}`);

    // 5. Start smooth pedestrian walk simulation
    this.startGoogleWalkSimulation();
    showToast('Entered Real Google Maps Turn-by-Turn Navigation.', 'success');
  },

  updateGoogleNavHud: function(instruction, distText, subText, maneuverIcon = '↱') {
    const instEl = document.getElementById('gmaps-turn-instruction');
    const distEl = document.getElementById('gmaps-turn-dist');
    const subEl = document.getElementById('gmaps-turn-sub');
    const iconEl = document.getElementById('gmaps-maneuver-icon');
    const timeEl = document.getElementById('gmaps-nav-time');
    const remDistEl = document.getElementById('gmaps-nav-dist');
    const clockEl = document.getElementById('gmaps-nav-clock');

    if (instEl) instEl.textContent = instruction;
    if (distEl) distEl.textContent = distText;
    if (subEl) subEl.textContent = subText;
    if (iconEl) iconEl.innerHTML = maneuverIcon.length > 2 ? maneuverIcon : `<span style="font-size:26px;">${maneuverIcon}</span>`;

    const mins = Math.max(1, Math.round(this.navRemainingDistance / 1.25 / 60));
    if (timeEl) timeEl.textContent = `${mins} min`;
    if (remDistEl) remDistEl.textContent = this.navRemainingDistance > 1000 
      ? `${(this.navRemainingDistance / 1000).toFixed(1)} km` 
      : `${Math.round(this.navRemainingDistance)} m`;

    const now = new Date();
    const etaDate = new Date(now.getTime() + (this.navRemainingDistance / 1.25 * 1000));
    const etaClock = `${((etaDate.getHours() + 11) % 12) + 1}:${String(etaDate.getMinutes()).padStart(2, '0')} ${etaDate.getHours() >= 12 ? 'PM' : 'AM'}`;
    if (clockEl) clockEl.textContent = etaClock;
  },

  startGoogleWalkSimulation: function() {
    if (this.demoSimulationTimer) clearInterval(this.demoSimulationTimer);
    if (!this.routeCoordinates || this.routeCoordinates.length < 2) return;

    let coordIdx = 0;
    const totalPoints = this.routeCoordinates.length;

    this.demoSimulationTimer = setInterval(() => {
      if (!this.activeNavigation || coordIdx >= totalPoints) {
        clearInterval(this.demoSimulationTimer);
        this.demoSimulationTimer = null;
        if (coordIdx >= totalPoints) {
          this.updateGoogleNavHud('You have arrived at your destination', '0 m', 'Welcome to ' + this.destLabel, '🏁');
          this.speakGuidance('You have arrived at your destination: ' + this.destLabel);
        }
        return;
      }

      const curr = this.routeCoordinates[coordIdx];
      const next = this.routeCoordinates[Math.min(coordIdx + 1, totalPoints - 1)];
      const bearing = this.calculateBearing(curr, next);

      // Update user marker
      this.setUserLocationMarker(curr, 5);

      // Remaining distance countdown
      const dest = this.routeCoordinates[totalPoints - 1];
      this.navRemainingDistance = this.calculateDistance(curr, dest);

      // Determine active maneuver step
      const stepIdx = Math.min(
        this.activeManeuverSteps ? this.activeManeuverSteps.length - 1 : 0,
        Math.floor((coordIdx / totalPoints) * (this.activeManeuverSteps ? this.activeManeuverSteps.length : 1))
      );

      const step = (this.activeManeuverSteps && this.activeManeuverSteps[stepIdx])
        ? this.activeManeuverSteps[stepIdx]
        : { instruction: 'Continue on Campus Walkway', icon: '🚶' };

      const distToNextManeuver = Math.max(10, Math.round((1 - (coordIdx / totalPoints)) * (this.navTotalDistance / (this.activeManeuverSteps ? this.activeManeuverSteps.length : 1))));

      this.updateGoogleNavHud(
        step.instruction,
        `In ${distToNextManeuver} m`,
        'Toward ' + this.destLabel.split('(')[0].trim(),
        step.icon || '↱'
      );

      // Smooth camera follow
      if (this.map && this.autoRecenterNav) {
        this.map.easeTo({
          center: curr,
          bearing: bearing,
          pitch: 62,
          zoom: 18.2,
          duration: 900
        });
      }

      coordIdx++;
    }, 1000);
  },

  exitGoogleNavigation: function() {
    this.activeNavigation = false;
    if (this.demoSimulationTimer) {
      clearInterval(this.demoSimulationTimer);
      this.demoSimulationTimer = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    const navTopBar = document.getElementById('gmaps-nav-top-bar');
    const navBottomBar = document.getElementById('gmaps-nav-bottom-bar');
    const topBar = document.getElementById('cn-floating-top-bar');

    if (navTopBar) navTopBar.classList.add('hidden');
    if (navBottomBar) navBottomBar.classList.add('hidden');
    if (topBar) topBar.classList.remove('hidden');

    // Reset camera to standard perspective
    if (this.map) {
      this.map.easeTo({
        pitch: 28,
        bearing: 0,
        zoom: 16.2,
        duration: 800
      });
    }

    showToast('Exited navigation mode.', 'info');
  },

  calculateBearing: function(start, end) {
    const lat1 = start[1] * Math.PI / 180;
    const lat2 = end[1] * Math.PI / 180;
    const dLon = (end[0] - start[0]) * Math.PI / 180;
    const y = Math.sin(dLon) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  },

  generateTopologicalConcourseRoute: function(startCoord, endCoord, startName, destName) {
    // Verified internal Campus Concourse Spine: runs from National Highway 1 entrance (Block 1) to Charitable Hospital (in last)
    const spineNodes = [
      { coord: [75.70673, 31.26055], name: 'National Highway Entrance & Block 01 (LIM)' },
      { coord: [75.70745, 31.26005], name: 'Campus Café (Block 02)' },
      { coord: [75.70750, 31.25910], name: 'Auditorium (Block 03)' },
      { coord: [75.70694, 31.25792], name: 'LIT Engineering & Pharmacy (Blocks 04-05)' },
      { coord: [75.70660, 31.25645], name: 'LIT Architecture & Mittal Hospital (Blocks 06-08)' },
      { coord: [75.70520, 31.25576], name: 'Lovely Mall / Uni-Mall (Block 15)' },
      { coord: [75.70450, 31.25440], name: 'Mall - II Plaza & Central Lawn (Blocks 17-18)' },
      { coord: [75.70459, 31.25261], name: 'Chancellor Office & Admin Blocks (30-32)' },
      { coord: [75.70483, 31.25106], name: 'Engineering Crescent Quad (Block 34)' },
      { coord: [75.70310, 31.25040], name: 'STP & Store Logistics (Blocks 39-40)' },
      { coord: [75.70355, 31.24855], name: 'Boys Hostels & Gurudwara Sahib (Blocks 51-52)' },
      { coord: [75.70376, 31.24671], name: 'Academic Blocks 1-3 Crescent (Blocks 53-55)' },
      { coord: [75.70139, 31.24585], name: 'Charitable Hospital (Campus South End)' }
    ];

    let startIdx = 0, minDistStart = Infinity;
    let endIdx = spineNodes.length - 1, minDistEnd = Infinity;
    spineNodes.forEach((node, i) => {
      const ds = Math.hypot(node.coord[0] - startCoord[0], node.coord[1] - startCoord[1]);
      if (ds < minDistStart) { minDistStart = ds; startIdx = i; }
      const de = Math.hypot(node.coord[0] - endCoord[0], node.coord[1] - endCoord[1]);
      if (de < minDistEnd) { minDistEnd = de; endIdx = i; }
    });

    let spineSegment = [];
    if (startIdx <= endIdx) {
      spineSegment = spineNodes.slice(startIdx, endIdx + 1);
    } else {
      spineSegment = spineNodes.slice(endIdx, startIdx + 1).reverse();
    }

    const waypoints = [startCoord];
    spineSegment.forEach(n => waypoints.push(n.coord));
    waypoints.push(endCoord);

    let totalDist = 0;
    for (let i = 0; i < waypoints.length - 1; i++) {
      totalDist += this.calculateDistance(waypoints[i], waypoints[i + 1]);
    }
    totalDist = Math.max(80, Math.round(totalDist));
    const duration = Math.max(60, Math.round(totalDist / 1.3));

    const steps = [
      { icon: '🏁', instruction: `Start at ${startName} and follow Central Campus Boulevard`, distance: Math.round(totalDist * 0.25) }
    ];

    if (spineSegment.length > 2) {
      const midNode = spineSegment[Math.floor(spineSegment.length / 2)];
      steps.push({ icon: '⬆', instruction: `Walk straight along University Concourse past ${midNode.name}`, distance: Math.round(totalDist * 0.45) });
    }
    if (spineSegment.length > 1) {
      const nearDest = spineSegment[spineSegment.length - 1];
      steps.push({ icon: '🚶', instruction: `Follow walkway toward ${nearDest.name}`, distance: Math.round(totalDist * 0.3) });
    }
    steps.push({ icon: '🎯', instruction: `Arrive at destination: ${destName}`, distance: 0 });

    return {
      distance: totalDist,
      duration: duration,
      steps: steps,
      geojson: {
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: waypoints },
        properties: { name: 'Direct Campus Concourse Walkway' }
      }
    };
  },

  renderSitePlanRoute: function(startBldg, destBldg) {
    const svg = document.getElementById('cn-site-plan-route-svg');
    if (!svg) return;

    if (!startBldg) startBldg = this.verifiedBuildings.find(b => b.id === this.startVal) || this.verifiedBuildings[0];
    if (!destBldg) destBldg = this.verifiedBuildings.find(b => b.id === this.destVal) || this.verifiedBuildings.find(b => b.id === 'b34');
    if (!startBldg || !destBldg) return;

    // Road spine coordinates on the illustrated site plan (763 x 1024)
    // Runs from National Highway 1 entrance (near Block 1) up to Charitable Hospital (in last)
    const siteSpine = [
      { id: 'b01', x: 215, y: 948, name: '01 - LIM (near Highway Entrance)' },
      { id: 'b02', x: 235, y: 905, name: '02 - Campus Café' },
      { id: 'b03', x: 255, y: 850, name: '03 - Auditorium' },
      { id: 'b04', x: 265, y: 805, name: '04 - LIT Engineering' },
      { id: 'roundabout', x: 240, y: 780, name: 'Health Roundabout' },
      { id: 'b08', x: 235, y: 715, name: '08 - Shri Baldev Raj Mittal Hospital' },
      { id: 'b15', x: 255, y: 660, name: '15 - Lovely Mall' },
      { id: 'b17', x: 270, y: 600, name: '17 - Mall - II Plaza' },
      { id: 'fan_entry', x: 280, y: 545, name: 'Engineering Crescent Entrance' },
      { id: 'fan_inner', x: 240, y: 510, name: 'Inner Crescent Stage' },
      { id: 'b34', x: 170, y: 475, name: '34 - Engineering' },
      { id: 'b39', x: 230, y: 420, name: '39 - STP & Store' },
      { id: 'b51', x: 210, y: 340, name: '51 - Boys Hostel & Gurudwara' },
      { id: 'b53', x: 150, y: 240, name: '53 - Academic Block 1' },
      { id: 'b55', x: 150, y: 110, name: '55 - Academic Block 3' },
      { id: 'charitable_hosp', x: 165, y: 60, name: 'Charitable Hospital (in last)' }
    ];

    const getPixelPos = (b) => {
      if (!b || !b.sitePlanPos) return null;
      const leftPct = parseFloat(b.sitePlanPos.left) || 50;
      const topPct = parseFloat(b.sitePlanPos.top) || 50;
      return { x: (leftPct / 100) * 763, y: (topPct / 100) * 1024 };
    };

    const startPos = getPixelPos(startBldg);
    const destPos = getPixelPos(destBldg);
    if (!startPos || !destPos) return;

    let sIdx = 0, minDistS = Infinity;
    let dIdx = siteSpine.length - 1, minDistD = Infinity;

    siteSpine.forEach((pt, i) => {
      const ds = Math.hypot(pt.x - startPos.x, pt.y - startPos.y);
      if (ds < minDistS) { minDistS = ds; sIdx = i; }
      const dd = Math.hypot(pt.x - destPos.x, pt.y - destPos.y);
      if (dd < minDistD) { minDistD = dd; dIdx = i; }
    });

    let seg = [];
    if (sIdx <= dIdx) {
      seg = siteSpine.slice(sIdx, dIdx + 1);
    } else {
      seg = siteSpine.slice(dIdx, sIdx + 1).reverse();
    }

    const pathPts = [startPos, ...seg, destPos];
    const dStr = pathPts.map((p, idx) => (idx === 0 ? `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}` : `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)).join(' ');

    svg.innerHTML = `
      <defs>
        <linearGradient id="cn-site-route-gradient" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#00f2fe" stop-opacity="0.95" />
          <stop offset="50%" stop-color="#38ef7d" stop-opacity="0.95" />
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.95" />
        </linearGradient>
        <filter id="cn-site-route-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="glow" />
          <feComposite in="SourceGraphic" in2="glow" operator="over" />
        </filter>
      </defs>
      <path d="${dStr}" fill="none" stroke="rgba(0, 242, 254, 0.45)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" />
      <path d="${dStr}" fill="none" stroke="url(#cn-site-route-gradient)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 6" filter="url(#cn-site-route-glow)">
        <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" repeatCount="indefinite" />
      </path>
      <circle cx="${startPos.x.toFixed(1)}" cy="${startPos.y.toFixed(1)}" r="10" fill="#00f2fe" stroke="#ffffff" stroke-width="2.5" />
      <circle cx="${destPos.x.toFixed(1)}" cy="${destPos.y.toFixed(1)}" r="10" fill="#f59e0b" stroke="#ffffff" stroke-width="2.5" />
    `;
  },

  selectBuilding: function(bldgId, flyTo = true) {
    const b = this.verifiedBuildings.find(item => item.id === bldgId);
    if (!b) return;

    this.selectedBuilding = b;
    this.highlightMarker(bldgId);
    this.renderPlaceDetails(b);
    this.renderGoogleMapsPlaceCard(b);

    if (window.AdminMapEditor && window.AdminMapEditor.isAdminMode && window.AdminMapEditor.selectedBuildingId !== bldgId) {
      window.AdminMapEditor.selectBuilding(bldgId, false);
    }

    if (flyTo && this.map) {
      this.map.flyTo({
        center: b.coordinates,
        zoom: 17.5,
        pitch: 45,
        essential: true
      });
    }

    // In real Google Maps mode, place details are shown in the bottom sheet place card
    if (!document.body.classList.contains('campus-navigator-active')) {
      this.openBuildingModal(b);
    }
  },

  navigateToClassroom: function(classroom) {
    if (!classroom) return;

    let targetBldg = null;
    const bldgCode = (classroom.buildingCode || classroom.block || classroom.blockName || classroom.code || '').toLowerCase().trim();

    targetBldg = this.verifiedBuildings.find(b => {
      const c = (b.code || '').toLowerCase().trim();
      const id = (b.id || '').toLowerCase().trim();
      const n = (b.name || '').toLowerCase().trim();
      const num = String(b.blockNumber || '');
      return (c && (bldgCode.includes(c) || c.includes(bldgCode))) ||
             (id && bldgCode.includes(id)) ||
             (n && (bldgCode.includes(n) || n.includes(bldgCode))) ||
             (num && (bldgCode.includes(`block ${num}`) || bldgCode.startsWith(`${num}-`) || bldgCode === num));
    });

    if (!targetBldg) {
      targetBldg = this.verifiedBuildings.find(b => b.id === 'b34') || this.verifiedBuildings[0];
    }

    if (targetBldg) {
      switchTab('tab-campus-navigator');

      setTimeout(() => {
        this.selectBuilding(targetBldg.id, true);
        this.setDestLocation(targetBldg.id, `${targetBldg.code} - ${targetBldg.name}`);
        this.calculateRoute();

        const card = document.getElementById('cn-map-card');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });

        showToast(`Navigating to ${classroom.roomNumber} in ${targetBldg.name}. Floor: ${classroom.floor || '4'}`, 'success');
      }, 350);
    }
  },

  getCampusPhoto: function(bldg) {
    if (!bldg) return 'assets/images/campus/lpu-academic-blocks.jpg';
    const c = (bldg.code || bldg.id || '').toLowerCase();
    const n = (bldg.name || '').toLowerCase();
    if (c.includes('34') || c.includes('33') || c.includes('35') || c.includes('36') || c.includes('37') || c.includes('38') || n.includes('engineering') || n.includes('computer')) {
      return 'assets/images/campus/lpu-academic-blocks.jpg';
    }
    if (c.includes('31') || c.includes('32') || c.includes('30') || n.includes('admin') || n.includes('chancellor')) {
      return 'assets/images/campus/lpu-admission-block.jpg';
    }
    if (c.includes('15') || c.includes('17') || n.includes('mall') || n.includes('café') || n.includes('cafe')) {
      return 'assets/images/campus/lpu-student-plaza.jpg';
    }
    if (n.includes('library') || n.includes('fashion') || n.includes('education') || n.includes('lim')) {
      return 'assets/images/campus/lpu-campus-lawns.jpg';
    }
    if (n.includes('audi') || n.includes('auditorium')) {
      return 'assets/images/campus/lpu-campus-panorama.jpg';
    }
    if (n.includes('hostel')) {
      return 'assets/images/campus/lpu-campus-aerial.jpg';
    }
    if (n.includes('hospital') || n.includes('pharmacy') || n.includes('medical')) {
      return 'assets/images/campus/lpu-admission-block.jpg';
    }
    if (c.includes('01') || n.includes('gate') || n.includes('highway')) {
      return 'assets/images/campus/lpu-main-facade.jpg';
    }
    return 'assets/images/campus/lpu-building-arch.jpg';
  },

  openBuildingModal: function(bldg) {
    const modal = document.getElementById('modal-building-detail');
    if (!modal) return;

    this.selectedBuilding = bldg;

    const title = document.getElementById('modal-bldg-title') || document.getElementById('cn-bldg-modal-title');
    const badge = document.getElementById('modal-bldg-category') || document.getElementById('cn-bldg-modal-badge');
    const body = document.getElementById('cn-bldg-modal-body') || modal.querySelector('.modal-body');

    if (title) title.textContent = `${bldg.code || bldg.id} - ${bldg.name}`;
    if (badge) badge.textContent = bldg.category || 'CAMPUS LANDMARK';

    const photoUrl = bldg.image || this.getCampusPhoto(bldg);

    if (body) {
      const amenitiesHtml = (bldg.amenities || ['High-speed Wi-Fi', 'Air Conditioned', 'Accessible Entry']).map(a => `
        <span class="amenity-chip">✓ ${escapeHtml(a)}</span>
      `).join('');

      let floorsHtml = '';
      if (bldg.floors && bldg.floors.length > 0) {
        floorsHtml = `
          <div class="bldg-floors-container" style="margin-top: 14px;">
            <h4 style="font-size:0.8rem; text-transform:uppercase; color:var(--neon-cyan); letter-spacing:0.5px; margin: 12px 0 8px 0;">Floor Directory &amp; Lifts</h4>
            <div class="floor-rows-list">
              ${bldg.floors.map(f => `
                <div class="floor-level-row">
                  <span class="floor-tag">${escapeHtml(f.level || f.floor)}</span>
                  <span class="floor-desc-text">${escapeHtml(f.description || f.info)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      body.innerHTML = `
        <div class="modal-bldg-hero-banner" style="background-image: url('${photoUrl}');">
          <div class="modal-bldg-hero-overlay"></div>
          <span class="modal-bldg-hero-tag">${escapeHtml(bldg.category || 'Landmark')}</span>
          <span class="modal-bldg-hero-code">${escapeHtml(bldg.code || bldg.id)}</span>
        </div>
        <div class="modal-bldg-meta-grid" style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
          <div class="meta-item-box" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 8px 12px;">
            <span style="font-size:0.65rem; color:#94a3b8; text-transform:uppercase; display:block;">Campus Sector</span>
            <span style="font-size:0.82rem; font-weight:600; color:#fff;">${escapeHtml(bldg.location || 'Central Corridor')}</span>
          </div>
          <div class="meta-item-box" style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 8px 12px;">
            <span style="font-size:0.65rem; color:#94a3b8; text-transform:uppercase; display:block;">GPS Coordinates</span>
            <span style="font-size:0.82rem; font-weight:600; color:var(--neon-cyan); font-family:var(--font-mono);">${bldg.coordinates ? bldg.coordinates[1].toFixed(4) + '° N' : '31.2536° N'}</span>
          </div>
        </div>
        <p style="font-size:0.84rem; color:#cbd5e1; line-height:1.5; margin-bottom: 12px;">${escapeHtml(bldg.description || bldg.info || 'Official academic and student services building at Lovely Professional University.')}</p>
        <div class="bldg-amenities-wrap" style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;">
          ${amenitiesHtml}
        </div>
        ${floorsHtml}
      `;
    }

    modal.classList.remove('hidden');
  },

  renderBuildings: function() {
    const container = document.getElementById('cn-buildings-container');
    if (!container) return;

    const filtered = this.verifiedBuildings.filter(b => {
      const matchCat = this.categoryFilter === 'all' || b.category === this.categoryFilter;
      const q = (this.searchQuery || '').toLowerCase();
      const matchSearch = !q || 
        b.name.toLowerCase().includes(q) || 
        b.code.toLowerCase().includes(q) ||
        (b.officialName && b.officialName.toLowerCase().includes(q)) ||
        b.location.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state-card" style="grid-column: 1 / -1; padding: 24px; text-align: center;">
          <p style="color:var(--text-dim); font-size:0.85rem;">No campus buildings match your search.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(b => `
      <div class="glass-card cn-building-card" data-bldg-id="${b.id}">
        <div class="bldg-card-header">
          <span class="bldg-code-badge">${escapeHtml(b.code)}</span>
          <span class="bldg-tag">${escapeHtml(b.tag || 'Campus Node')}</span>
        </div>
        <h4 class="bldg-name">${escapeHtml(b.name)}</h4>
        <div class="bldg-location">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          <span>${escapeHtml(b.location)}</span>
        </div>
        <p class="bldg-desc">${escapeHtml(b.description)}</p>
        <div class="bldg-card-footer">
          <button type="button" class="btn btn-xs btn-glass btn-view-building" data-bldg-id="${b.id}">
            <span>Inspect Node</span>
          </button>
          <button type="button" class="btn btn-xs btn-accent-outline btn-route-to-bldg" data-bldg-id="${b.id}">
            <span>🚶 Route Here</span>
          </button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.btn-view-building').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-bldg-id');
        this.selectBuilding(id, true);
      });
    });

    container.querySelectorAll('.btn-route-to-bldg').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-bldg-id');
        const b = this.verifiedBuildings.find(item => item.id === id);
        if (b) {
          this.setDestLocation(b.id, `${b.code} - ${b.name}`);
          this.calculateRoute();
          const planner = document.querySelector('.cn-nav-planner-section');
          if (planner) planner.scrollIntoView({ behavior: 'smooth', block: 'start' });
          showToast(`Route destination set to ${b.name}.`, 'success');
        }
      });
    });

    container.querySelectorAll('.cn-building-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-bldg-id');
        this.selectBuilding(id, true);
      });
    });
  },

  populateDestinationDropdown: function() {
    const destSelect = document.getElementById('cn-nav-dest-select');
    if (!destSelect) return;

    destSelect.innerHTML = this.verifiedBuildings.map(b => `
      <option value="${b.id}" ${b.id === 'b34' ? 'selected' : ''}>
        ${escapeHtml(b.code)} - ${escapeHtml(b.name)}
      </option>
    `).join('');
  },

  renderSitePlanMarkers: function() {
    const markersLayer = document.getElementById('cn-markers-layer');
    if (!markersLayer) return;

    markersLayer.innerHTML = this.verifiedBuildings.map(b => {
      const top = b.sitePlanPos ? b.sitePlanPos.top : '50%';
      const left = b.sitePlanPos ? b.sitePlanPos.left : '50%';
      const badgeText = b.pinBadge || b.shortCode || (b.blockNumber ? String(b.blockNumber) : b.code);
      return `
        <div class="cn-site-pin" style="top:${top}; left:${left};" data-bldg-id="${b.id}" title="${escapeHtml(b.name)}">
          <div class="site-pin-pulse"></div>
          <div class="site-pin-badge">${escapeHtml(badgeText)}</div>
        </div>
      `;
    }).join('');

    markersLayer.querySelectorAll('.cn-site-pin').forEach(pin => {
      pin.addEventListener('click', () => {
        const id = pin.getAttribute('data-bldg-id');
        this.selectBuilding(id, false);
      });
    });
  },

  // -------------------------------------------------------------------------
  // EVENT BINDINGS
  // -------------------------------------------------------------------------
  bindEvents: function() {

    // Fullscreen Google Maps Layout Controls
    const toggleSidebarBtn = document.getElementById('cn-btn-toggle-sidebar');
    if (toggleSidebarBtn) {
      toggleSidebarBtn.addEventListener('click', () => this.toggleNavDrawer());
    }

    const closeDrawerBtn = document.getElementById('cn-btn-close-drawer');
    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener('click', () => this.toggleNavDrawer(false));
    }

    const drawerTabBtn = document.getElementById('cn-btn-drawer-tab');
    if (drawerTabBtn) {
      drawerTabBtn.addEventListener('click', () => this.toggleNavDrawer(true));
    }

    const openDirectionsBtn = document.getElementById('cn-btn-open-directions');
    if (openDirectionsBtn) {
      openDirectionsBtn.addEventListener('click', () => this.switchDrawerTab('planner'));
    }

    const tabBtnDirections = document.getElementById('cn-tab-btn-directions');
    if (tabBtnDirections) {
      tabBtnDirections.addEventListener('click', () => this.switchDrawerTab('planner'));
    }

    const tabBtnDirectory = document.getElementById('cn-tab-btn-directory');
    if (tabBtnDirectory) {
      tabBtnDirectory.addEventListener('click', () => this.switchDrawerTab('directory'));
    }

    const tabBtnPlace = document.getElementById('cn-tab-btn-place');
    if (tabBtnPlace) {
      tabBtnPlace.addEventListener('click', () => this.switchDrawerTab('details'));
    }

    // Floating Mode Buttons
    const btnStandardMode = document.getElementById('btn-mode-standard');
    if (btnStandardMode) {
      btnStandardMode.addEventListener('click', () => this.switchMapMode('standard'));
    }

    const btnSatelliteMode = document.getElementById('btn-mode-satellite');
    if (btnSatelliteMode) {
      btnSatelliteMode.addEventListener('click', () => this.switchMapMode('satellite'));
    }

    const btn3DMode = document.getElementById('btn-mode-3d');
    if (btn3DMode) {
      btn3DMode.addEventListener('click', () => this.switchMapMode('3d'));
    }

    // Street View & Virtual Tour Modal Trigger
    const btnStreetView = document.getElementById('cn-btn-street-view');
    if (btnStreetView) {
      btnStreetView.addEventListener('click', () => this.openStreetViewModal(this.selectedBuilding));
    }

    const btnOpenPanoFromModal = document.getElementById('cn-btn-open-panoramax-modal');
    if (btnOpenPanoFromModal) {
      btnOpenPanoFromModal.addEventListener('click', () => {
        const streetModal = document.getElementById('modal-street-view');
        if (streetModal) streetModal.classList.add('hidden');
        this.inspectPanoramax(this.selectedBuilding ? this.selectedBuilding.id : null);
      });
    }

    // Floating Nav Banner End Button
    const bannerEndNavBtn = document.getElementById('cn-banner-end-nav');
    if (bannerEndNavBtn) {
      bannerEndNavBtn.addEventListener('click', () => this.stopNavigation());
    }

    
    // Real Google Maps Route & In-Nav Action Listeners
    const btnStartGoogleNav = document.getElementById('gmaps-btn-start-nav');
    if (btnStartGoogleNav) {
      btnStartGoogleNav.onclick = () => this.startRealGoogleNavigation(true);
    }

    const btnViewSteps = document.getElementById('gmaps-btn-view-steps');
    if (btnViewSteps) {
      btnViewSteps.onclick = () => this.switchDrawerTab('planner');
    }

    const btnCloseRoute = document.getElementById('gmaps-btn-close-route');
    if (btnCloseRoute) {
      btnCloseRoute.onclick = () => {
        const rc = document.getElementById('gmaps-route-card');
        if (rc) rc.classList.add('hidden');
        this.clearRoute();
      };
    }

    const btnExitNav = document.getElementById('gmaps-nav-exit-btn');
    if (btnExitNav) {
      btnExitNav.onclick = () => this.exitGoogleNavigation();
    }

    const btnVoiceToggle = document.getElementById('gmaps-btn-voice-toggle');
    if (btnVoiceToggle) {
      btnVoiceToggle.onclick = () => {
        this.isVoiceGuidanceEnabled = !this.isVoiceGuidanceEnabled;
        const icon = document.getElementById('gmaps-voice-icon');
        if (icon) icon.textContent = this.isVoiceGuidanceEnabled ? '🔊' : '🔇';
        showToast(this.isVoiceGuidanceEnabled ? 'Voice Guidance Unmuted.' : 'Voice Guidance Muted.', 'info');
      };
    }

    const btnRecenterGmaps = document.getElementById('gmaps-btn-recenter');
    if (btnRecenterGmaps) {
      btnRecenterGmaps.onclick = () => {
        if (this.routeCoordinates && this.routeCoordinates.length > 0 && this.map) {
          this.map.easeTo({ center: this.userCoordinates || this.routeCoordinates[0], zoom: 18.2, pitch: 62, duration: 400 });
          showToast('Camera re-centered on your position.', 'info');
        }
      };
    }

    const modeWalkBtn = document.getElementById('gmaps-mode-walk');
    const modeShuttleBtn = document.getElementById('gmaps-mode-shuttle');
    if (modeWalkBtn && modeShuttleBtn) {
      modeWalkBtn.onclick = () => {
        modeWalkBtn.classList.add('active');
        modeShuttleBtn.classList.remove('active');
        this.calculateRoute();
      };
      modeShuttleBtn.onclick = () => {
        modeShuttleBtn.classList.add('active');
        modeWalkBtn.classList.remove('active');
        showToast('Campus Eco-S1 Shuttle Schedule: Departing Gate 1 every 10 mins.', 'info');
      };
    }

    // 1. Back button
    const backBtn = document.getElementById('cn-back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        switchTab('tab-home');
      });
    }

    // 2. Fullscreen toggle
    const fullBtn = document.getElementById('cn-fullscreen-btn');
    if (fullBtn) {
      fullBtn.addEventListener('click', () => {
        this.toggleFullscreen();
      });
    }

    // 3. Map Mode Switchers
    const btnLiberty = document.getElementById('btn-mode-liberty');
    if (btnLiberty) {
      btnLiberty.addEventListener('click', () => this.switchMapMode('liberty'));
    }

    const btnPositron = document.getElementById('btn-mode-positron');
    if (btnPositron) {
      btnPositron.addEventListener('click', () => this.switchMapMode('positron'));
    }

    const btnOsm = document.getElementById('btn-mode-osm');
    if (btnOsm) {
      btnOsm.addEventListener('click', () => this.switchMapMode('osm'));
    }

    const btnSite = document.getElementById('btn-mode-site-plan');
    if (btnSite) {
      btnSite.addEventListener('click', () => this.switchMapMode('site-plan'));
    }

    // 4. Map Viewport Controls
    const gpsBtn = document.getElementById('cn-btn-gps');
    if (gpsBtn) {
      gpsBtn.addEventListener('click', () => this.requestUserLocation());
    }

    const tiltBtn = document.getElementById('cn-btn-tilt');
    if (tiltBtn) {
      tiltBtn.addEventListener('click', () => this.toggleTilt());
    }

    const compassBtn = document.getElementById('cn-btn-compass');
    if (compassBtn) {
      compassBtn.addEventListener('click', () => this.resetCompass());
    }

    const zoomIn = document.getElementById('cn-zoom-in');
    if (zoomIn) {
      zoomIn.addEventListener('click', () => this.setZoom(0.8));
    }

    const zoomOut = document.getElementById('cn-zoom-out');
    if (zoomOut) {
      zoomOut.addEventListener('click', () => this.setZoom(-0.8));
    }

    const resetBtn = document.getElementById('cn-reset-map');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.resetMap());
    }

    // 5. Panoramax Street View Button
    const panoBtn = document.getElementById('cn-btn-panoramax');
    if (panoBtn) {
      panoBtn.addEventListener('click', () => {
        const currentBldg = this.selectedBuilding ? this.selectedBuilding.id : 'b01';
        this.inspectPanoramax(currentBldg);
      });
    }

    const bldgPanoBtn = document.getElementById('cn-btn-bldg-streetview');
    if (bldgPanoBtn) {
      bldgPanoBtn.addEventListener('click', () => {
        const modal = document.getElementById('modal-building-detail');
        if (modal) modal.classList.add('hidden');
        this.inspectPanoramax(this.selectedBuilding ? this.selectedBuilding.id : null);
      });
    }

    // 6. Routing API Settings Button
    const routeSettingsBtn = document.getElementById('cn-btn-routing-settings');
    if (routeSettingsBtn) {
      routeSettingsBtn.addEventListener('click', () => {
        const modal = document.getElementById('modal-routing-config');
        if (modal) {
          const input = document.getElementById('ors-api-key-input');
          if (input) {
            input.value = localStorage.getItem(this.ORS_KEY_STORAGE_KEY) || '';
          }
          modal.classList.remove('hidden');
        }
      });
    }

    // 7. ORS Key Actions in Modal
    const btnSaveOrsKey = document.getElementById('btn-save-ors-key');
    if (btnSaveOrsKey) {
      btnSaveOrsKey.addEventListener('click', () => {
        const input = document.getElementById('ors-api-key-input');
        if (input) {
          const val = input.value.trim();
          if (val) {
            localStorage.setItem(this.ORS_KEY_STORAGE_KEY, val);
            showToast('OpenRouteService API key saved to local session.', 'success');
            this.updateOrsConfigBanner();
            this.calculateRoute();
          } else {
            localStorage.removeItem(this.ORS_KEY_STORAGE_KEY);
            showToast('OpenRouteService API key cleared. Using Campus Pathfinder.', 'info');
            this.updateOrsConfigBanner();
            this.calculateRoute();
          }
        }
      });
    }

    const btnClearOrsKey = document.getElementById('btn-clear-ors-key');
    if (btnClearOrsKey) {
      btnClearOrsKey.addEventListener('click', () => {
        const input = document.getElementById('ors-api-key-input');
        if (input) input.value = '';
        localStorage.removeItem(this.ORS_KEY_STORAGE_KEY);
        showToast('OpenRouteService API key removed.', 'info');
        this.updateOrsConfigBanner();
        this.calculateRoute();
      });
    }

    const btnTestOrsKey = document.getElementById('btn-test-ors-key');
    if (btnTestOrsKey) {
      btnTestOrsKey.addEventListener('click', async () => {
        const input = document.getElementById('ors-api-key-input');
        const key = input ? input.value.trim() : '';
        if (!key) {
          showToast('Please enter an API key to test.', 'error');
          return;
        }
        showToast('Testing OpenRouteService connection...', 'info');
        try {
          const res = await fetch('https://api.openrouteservice.org/v2/directions/foot-walking/geojson', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': key
            },
            body: JSON.stringify({
              coordinates: [[75.70250, 31.25050], [75.70550, 31.25650]]
            })
          });
          if (res.ok) {
            showToast('OpenRouteService connection verified successfully!', 'success');
          } else {
            showToast(`ORS API returned status ${res.status}. Check key permissions.`, 'error');
          }
        } catch (e) {
          showToast('Connection test failed. Network or CORS blocked.', 'error');
        }
      });
    }

    const btnToggleOrsVisibility = document.getElementById('btn-toggle-ors-key-visibility');
    if (btnToggleOrsVisibility) {
      btnToggleOrsVisibility.addEventListener('click', () => {
        const input = document.getElementById('ors-api-key-input');
        if (input) {
          input.type = input.type === 'password' ? 'text' : 'password';
        }
      });
    }

    // 8. Search Input & Autocomplete
    const searchInput = document.getElementById('cn-building-search-input');
    const clearBtn = document.getElementById('cn-search-clear-btn');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const val = e.target.value;
        if (clearBtn) clearBtn.classList.toggle('hidden', !val);
        this.handleSearchInput(val);
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const dropdown = document.getElementById('cn-search-autocomplete-dropdown');
          if (dropdown) dropdown.classList.add('hidden');
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        clearBtn.classList.add('hidden');
        this.handleSearchInput('');
      });
    }

    // Clear search history button
    const clearHistoryBtn = document.getElementById('cn-btn-clear-search-history');
    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener('click', () => this.clearSearchHistory());
    }

    // Close autocomplete on click outside
    document.addEventListener('click', (e) => {
      const dropdown = document.getElementById('cn-search-autocomplete-dropdown');
      const searchBox = document.querySelector('.cn-search-box');
      if (dropdown && searchBox && !searchBox.contains(e.target)) {
        dropdown.classList.add('hidden');
      }
    });

    // 9. Category chips
    const chips = document.querySelectorAll('#cn-category-chips .chip');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.categoryFilter = chip.getAttribute('data-category') || 'all';
        this.renderBuildings();
      });
    });

    // 10. Route Actions Toolbar Buttons
    const generateRouteBtn = document.getElementById('cn-btn-generate-route');
    if (generateRouteBtn) {
      generateRouteBtn.addEventListener('click', () => this.calculateRoute());
    }

    const startLiveNavBtn = document.getElementById('cn-btn-start-live-nav');
    if (startLiveNavBtn) {
      startLiveNavBtn.addEventListener('click', () => this.startLiveGpsNavigation());
    }

    const simulateNavBtn = document.getElementById('cn-btn-simulate-nav');
    if (simulateNavBtn) {
      simulateNavBtn.addEventListener('click', () => this.simulateDemoNavigation());
    }

    const swapBtn = document.getElementById('cn-btn-swap-route');
    if (swapBtn) {
      swapBtn.addEventListener('click', () => this.swapRoute());
    }

    const simGpsBtn = document.getElementById('cn-btn-simulate-gps');
    if (simGpsBtn) {
      simGpsBtn.addEventListener('click', () => this.simulateCampusGps('gate1'));
    }

    const clearRouteBtn = document.getElementById('cn-btn-clear-route');
    if (clearRouteBtn) {
      clearRouteBtn.addEventListener('click', () => this.clearRoute());
    }

    const recenterRouteBtn = document.getElementById('cn-btn-recenter-route');
    if (recenterRouteBtn) {
      recenterRouteBtn.addEventListener('click', () => {
        if (this.activeRouteGeoJson) {
          this.renderRouteOnMap(this.activeRouteGeoJson);
          showToast('Map framed to route extent.', 'info');
        } else {
          this.calculateRoute();
        }
      });
    }

    // HUD Actions
    const hudRecenterBtn = document.getElementById('cn-btn-hud-recenter');
    if (hudRecenterBtn) {
      hudRecenterBtn.addEventListener('click', () => {
        if (this.userCoordinates && this.map) {
          this.map.easeTo({
            center: this.userCoordinates,
            zoom: 18,
            pitch: 45,
            duration: 500
          });
          showToast('Camera locked to your position.', 'info');
        }
      });
    }

    const hudEndBtn = document.getElementById('cn-btn-hud-end');
    if (hudEndBtn) {
      hudEndBtn.addEventListener('click', () => {
        this.stopNavigation();
      });
    }

    // 11. Building modal actions
    const showOnMapBtn = document.getElementById('cn-btn-show-on-map');
    if (showOnMapBtn) {
      showOnMapBtn.addEventListener('click', () => {
        const modal = document.getElementById('modal-building-detail');
        if (modal) modal.classList.add('hidden');
        if (this.selectedBuilding) {
          if (this.currentMode !== 'site-plan' && this.map) {
            this.map.flyTo({ center: this.selectedBuilding.coordinates, zoom: 17.5, pitch: 45, essential: true });
            this.highlightMarker(this.selectedBuilding.id);
          }
          const card = document.getElementById('cn-map-card');
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          showToast(`Focused on ${this.selectedBuilding.name} on map.`, 'info');
        }
      });
    }

    const setDestBtn = document.getElementById('cn-btn-set-destination');
    if (setDestBtn) {
      setDestBtn.addEventListener('click', () => {
        const modal = document.getElementById('modal-building-detail');
        if (modal) modal.classList.add('hidden');
        if (this.selectedBuilding) {
          this.setDestLocation(this.selectedBuilding.id, `${this.selectedBuilding.code} - ${this.selectedBuilding.name}`);
          this.calculateRoute();
          const planner = document.querySelector('.cn-nav-planner-section');
          if (planner) planner.scrollIntoView({ behavior: 'smooth', block: 'start' });
          showToast(`Route destination set to ${this.selectedBuilding.name}.`, 'success');
        }
      });
    }
  }
};

  const IntegratedAppModule = {
    init: function() {
      this.initSavedDestinations();
      this.renderDashboardSuite();
      this.bindEvents();
      this.syncAllBadges();
    },

    initSavedDestinations: function() {
      try {
        const saved = localStorage.getItem('lpu_navkit_saved_destinations_v1');
        if (saved) {
          state.savedDestinations = JSON.parse(saved);
        } else {
          state.savedDestinations = [
            { id: 'b34', name: 'Block 34 (Computer Science)', type: 'academic', room: '34-402' },
            { id: 'library', name: 'University Central Library', type: 'facilities', room: 'Floor 1' },
            { id: 'unimall', name: 'Uni-Mall Central Hub', type: 'amenities', room: 'Floor 3 Food Court' }
          ];
          localStorage.setItem('lpu_navkit_saved_destinations_v1', JSON.stringify(state.savedDestinations));
        }
      } catch (e) {
        console.warn('Could not load saved destinations:', e);
      }
    },

    renderDashboardSuite: function() {
      this.renderWelcomeHero();
      this.renderRecentSearchesBar();
      this.renderRecentAnnouncements();
      this.renderFrequentlyAccessedServices();
      this.syncAllBadges();
    },

    renderWelcomeHero: function() {
      const user = state.currentUser || {};
      const hour = new Date().getHours();
      let greeting = 'Good Morning';
      if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';
      else if (hour >= 17) greeting = 'Good Evening';

      if (DOM.homeWelcomeTimeGreeting) DOM.homeWelcomeTimeGreeting.textContent = greeting;
      if (DOM.greetingText) DOM.greetingText.textContent = `${greeting},`;

      const name = user.name || 'Aarav Sharma';
      if (DOM.homeWelcomeName) DOM.homeWelcomeName.textContent = name;
      if (DOM.displayUserName) DOM.displayUserName.textContent = name.split(' ')[0] || name;
      if (DOM.sidebarUserName) DOM.sidebarUserName.textContent = name;

      const reg = user.regNumber ? `Reg: ${user.regNumber}` : 'Reg: 12214589';
      if (DOM.sidebarUserReg) DOM.sidebarUserReg.textContent = reg;

      const program = user.program || 'B.Tech (CSE - AI & ML)';
      const sem = user.semester || 'Semester 3';
      const residence = user.residence === 'day-scholar' ? 'Day Scholar' : 'Hosteller (BH-4)';
      const programMeta = `${program} • ${sem} • ${residence}`;
      if (DOM.homeWelcomeProgram) DOM.homeWelcomeProgram.textContent = programMeta;
      if (DOM.sidebarUserProgram) DOM.sidebarUserProgram.textContent = `${program} • ${sem}`;

      const avatar = user.avatar || 'assets/images/student-avatar.svg';
      if (DOM.homeWelcomeAvatarImg) DOM.homeWelcomeAvatarImg.src = avatar;
      if (DOM.sidebarUserAvatar) DOM.sidebarUserAvatar.src = avatar;
      if (DOM.topbarProfileTrigger) {
        const topImg = DOM.topbarProfileTrigger.querySelector('img');
        if (topImg) topImg.src = avatar;
      }
      if (DOM.topbarQuickAvatarImg) DOM.topbarQuickAvatarImg.src = avatar;
    },

    renderRecentSearchesBar: function() {
      if (!DOM.homeRecentSearchesChips) return;

      let searches = [];
      if (typeof GlobalSearchModule !== 'undefined' && Array.isArray(GlobalSearchModule.recentSearches) && GlobalSearchModule.recentSearches.length > 0) {
        searches = GlobalSearchModule.recentSearches;
      } else {
        searches = ['34-402', 'Central Library', 'Uni-Mall', 'Block 34', 'Wi-Fi Setup'];
      }

      const topSearches = searches.slice(0, 5);
      DOM.homeRecentSearchesChips.innerHTML = topSearches.map(query => {
        const clean = (typeof query === 'string') ? query : (query.title || 'Campus Search');
        return `<button type="button" class="home-recent-search-chip" data-search-query="${escapeHtml(clean)}">${escapeHtml(clean)}</button>`;
      }).join('');

      // Bind chip clicks
      const chips = DOM.homeRecentSearchesChips.querySelectorAll('.home-recent-search-chip');
      chips.forEach(chip => {
        chip.addEventListener('click', () => {
          const query = chip.getAttribute('data-search-query');
          if (DOM.searchInput) {
            DOM.searchInput.value = query;
            DOM.searchInput.focus();
          }
          if (typeof GlobalSearchModule !== 'undefined') {
            GlobalSearchModule.handleSearch(query);
          }
        });
      });
    },

    renderRecentAnnouncements: function() {
      if (!DOM.homeAnnouncementsGrid) return;

      const announcements = (typeof CAMPUS_ANNOUNCEMENTS !== 'undefined') ? CAMPUS_ANNOUNCEMENTS.slice(0, 2) : [];
      if (announcements.length === 0) {
        DOM.homeAnnouncementsGrid.innerHTML = `<p class="empty-sub">No recent broadcasts recorded.</p>`;
        return;
      }

      DOM.homeAnnouncementsGrid.innerHTML = announcements.map(ann => {
        const catClass = ann.category ? ann.category.toLowerCase() : 'general';
        const catLabel = ann.category ? ann.category.toUpperCase() : 'ANNOUNCEMENT';
        const priorityClass = ann.priority ? ann.priority.toLowerCase() : 'medium';
        const priorityLabel = ann.priority ? ann.priority.toUpperCase() : 'NORMAL';

        return `
          <div class="home-announcement-card glass-card" data-announcement-id="${ann.id}" role="button" tabindex="0">
            <div class="home-ann-header">
              <span class="home-ann-cat-pill ${catClass}">${catLabel}</span>
              <span class="home-ann-date">${escapeHtml(ann.date || 'Today')}</span>
            </div>
            <h4 class="home-ann-title">${escapeHtml(ann.title)}</h4>
            <p class="home-ann-desc">${escapeHtml(ann.description)}</p>
            <div class="home-ann-footer">
              <span class="home-ann-priority ${priorityClass}">● ${priorityLabel} PRIORITY</span>
              <span class="home-ann-action-hint">Read Broadcast →</span>
            </div>
          </div>
        `;
      }).join('');

      // Bind announcement card clicks
      const cards = DOM.homeAnnouncementsGrid.querySelectorAll('.home-announcement-card');
      cards.forEach(card => {
        card.addEventListener('click', () => {
          const annId = card.getAttribute('data-announcement-id');
          if (typeof NotificationModule !== 'undefined') {
            NotificationModule.openAnnouncementModal(annId);
          }
        });
      });
    },

    renderFrequentlyAccessedServices: function() {
      if (!DOM.homeFrequentServicesGrid) return;

      // Pick top 4 services from SUPPORT_SERVICES
      let topServices = [];
      if (typeof SUPPORT_SERVICES !== 'undefined' && Array.isArray(SUPPORT_SERVICES)) {
        const targetIds = ['dsw-welfare', 'lib-central', 'clinic-emergency', 'it-ums'];
        topServices = targetIds.map(id => SUPPORT_SERVICES.find(s => s.id === id)).filter(Boolean);
        if (topServices.length < 4) {
          topServices = SUPPORT_SERVICES.slice(0, 4);
        }
      }

      if (topServices.length === 0) {
        DOM.homeFrequentServicesGrid.innerHTML = `<p class="empty-sub">No frequent service desks available.</p>`;
        return;
      }

      DOM.homeFrequentServicesGrid.innerHTML = topServices.map(service => {
        const icon = service.icon || '🏢';
        const name = service.name || 'Campus Service';
        const loc = service.location || 'Main Campus';
        const desc = service.description || 'Student support and assistance desk.';

        return `
          <div class="frequent-service-card glass-card">
            <div class="frequent-service-top">
              <div class="frequent-service-icon">${icon}</div>
              <div class="frequent-service-meta">
                <span class="frequent-service-name">${escapeHtml(name)}</span>
                <span class="frequent-service-loc">📍 ${escapeHtml(loc)}</span>
              </div>
            </div>
            <p class="frequent-service-desc">${escapeHtml(desc)}</p>
            <button type="button" class="frequent-service-btn" data-service-id="${service.id}">
              <span>Access Desk</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        `;
      }).join('');

      // Bind frequent service clicks
      const btns = DOM.homeFrequentServicesGrid.querySelectorAll('.frequent-service-btn');
      btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const serviceId = btn.getAttribute('data-service-id');
          if (typeof SUPPORT_SERVICES !== 'undefined') {
            const s = SUPPORT_SERVICES.find(item => item.id === serviceId);
            if (s && typeof HelpCentreModule !== 'undefined') {
              HelpCentreModule.openServiceModal(s);
            }
          }
        });
      });
    },

    syncAllBadges: function() {
      // 1. Notification count sync
      let unreadCount = 3;
      if (typeof NotificationModule !== 'undefined' && typeof NotificationModule.getUnreadCount === 'function') {
        unreadCount = NotificationModule.getUnreadCount();
      }
      if (DOM.notifCountBadge) {
        DOM.notifCountBadge.textContent = unreadCount;
        DOM.notifCountBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
      }
      if (DOM.bottomNavNotifBadge) {
        DOM.bottomNavNotifBadge.textContent = unreadCount;
        DOM.bottomNavNotifBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
      }
      if (DOM.sidebarNotifBadge) {
        DOM.sidebarNotifBadge.textContent = unreadCount;
        DOM.sidebarNotifBadge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
      }
      if (DOM.welcomeNotifStatText) {
        DOM.welcomeNotifStatText.textContent = unreadCount > 0 ? `${unreadCount} Unread` : '0 New';
      }

      // 2. Onboarding progress sync
      let onbDay = 1;
      let onbPercent = 0;
      if (typeof OnboardingModule !== 'undefined' && typeof OnboardingModule.calculateStats === 'function') {
        const stats = OnboardingModule.calculateStats();
        onbDay = OnboardingModule.activeDay || 1;
        onbPercent = stats.percent || 0;
      }
      if (DOM.sidebarOnbBadge) {
        DOM.sidebarOnbBadge.textContent = `Day ${onbDay}`;
      }
      if (DOM.welcomeOnbStatText) {
        DOM.welcomeOnbStatText.textContent = `Day ${onbDay} • ${onbPercent}% Done`;
      }
    },

    openMoreNavModal: function() {
      if (DOM.modalMoreNav) {
        DOM.modalMoreNav.classList.remove('hidden');
      }
    },

    closeMoreNavModal: function() {
      if (DOM.modalMoreNav) {
        DOM.modalMoreNav.classList.add('hidden');
      }
    },

    bindEvents: function() {
      // Desktop sidebar navigation buttons
      if (DOM.sidebarNavBtns) {
        DOM.sidebarNavBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const tab = btn.getAttribute('data-tab');
            if (tab) {
              switchTab(tab);
            }
          });
        });
      }

      // Sidebar student card -> Profile
      if (DOM.sidebarStudentCard) {
        DOM.sidebarStudentCard.addEventListener('click', () => {
          switchTab('tab-profile');
        });
      }

      // Sidebar Building Directory
      if (DOM.btnSidebarBuildingDir) {
        DOM.btnSidebarBuildingDir.addEventListener('click', () => {
          switchTab('tab-explore');
          showToast('Displaying Building Directory & Blocks.', 'info');
        });
      }

      // Sidebar Settings
      if (DOM.btnSidebarSettings) {
        DOM.btnSidebarSettings.addEventListener('click', () => {
          switchTab('tab-profile');
          if (typeof ProfileModule !== 'undefined' && typeof ProfileModule.openPreferencesModal === 'function') {
            ProfileModule.openPreferencesModal();
          }
        });
      }

      // Sidebar Logout
      if (DOM.btnSidebarLogout) {
        DOM.btnSidebarLogout.addEventListener('click', () => {
          if (typeof ProfileModule !== 'undefined' && typeof ProfileModule.openLogoutConfirmModal === 'function') {
            ProfileModule.openLogoutConfirmModal();
          } else {
            switchScreen('login-screen');
            showToast('Session logged out successfully.', 'info');
          }
        });
      }

      // Welcome hero clicks
      if (DOM.homeWelcomeAvatarWrap) {
        DOM.homeWelcomeAvatarWrap.addEventListener('click', () => {
          switchTab('tab-profile');
        });
      }
      if (DOM.btnWelcomeOnbStat) {
        DOM.btnWelcomeOnbStat.addEventListener('click', () => {
          switchTab('tab-onboarding');
        });
      }
      if (DOM.btnWelcomeScheduleStat) {
        DOM.btnWelcomeScheduleStat.addEventListener('click', () => {
          switchTab('tab-schedule');
        });
      }
      if (DOM.btnWelcomeNotifsStat) {
        DOM.btnWelcomeNotifsStat.addEventListener('click', () => {
          switchTab('tab-notifications');
        });
      }

      // Quick action shortcuts
      if (DOM.qaCampusNav) {
        DOM.qaCampusNav.addEventListener('click', () => {
          switchTab('tab-campus-navigator');
        });
      }
      if (DOM.qaMoreServices) {
        DOM.qaMoreServices.addEventListener('click', () => {
          this.openMoreNavModal();
        });
      }

      // Mobile Bottom Nav "More" button
      if (DOM.btnBottomNavMore) {
        DOM.btnBottomNavMore.addEventListener('click', () => {
          this.openMoreNavModal();
        });
      }

      // More Navigation Modal close buttons
      if (DOM.btnCloseMoreNav) {
        DOM.btnCloseMoreNav.addEventListener('click', () => {
          this.closeMoreNavModal();
        });
      }
      if (DOM.btnCloseMoreNavFooter) {
        DOM.btnCloseMoreNavFooter.addEventListener('click', () => {
          this.closeMoreNavModal();
        });
      }
      if (DOM.modalMoreNav) {
        DOM.modalMoreNav.addEventListener('click', (e) => {
          if (e.target === DOM.modalMoreNav) {
            this.closeMoreNavModal();
          }
        });
      }

      // More Navigation Tiles
      const moreTiles = document.querySelectorAll('.more-nav-tile');
      moreTiles.forEach(tile => {
        tile.addEventListener('click', () => {
          const target = tile.getAttribute('data-nav-target');
          this.closeMoreNavModal();

          if (target === 'building-directory') {
            switchTab('tab-explore');
            showToast('Displaying Building Directory & Blocks.', 'info');
          } else if (target === 'settings') {
            switchTab('tab-profile');
            if (typeof ProfileModule !== 'undefined' && typeof ProfileModule.openPreferencesModal === 'function') {
              ProfileModule.openPreferencesModal();
            }
          } else if (target) {
            switchTab(target);
          }
        });
      });

      // View All Announcements on Home
      if (DOM.btnHomeViewAllAnnouncements) {
        DOM.btnHomeViewAllAnnouncements.addEventListener('click', () => {
          switchTab('tab-notifications');
          if (typeof NotificationModule !== 'undefined' && typeof NotificationModule.switchSegment === 'function') {
            NotificationModule.switchSegment('announcements');
          }
        });
      }

      // Full Support Directory on Home
      if (DOM.btnHomeOpenSupportDir) {
        DOM.btnHomeOpenSupportDir.addEventListener('click', () => {
          switchTab('tab-help-centre');
        });
      }
    }
  };

  // =========================================================================
  // 15. BOOTSTRAP APPLICATION
  // =========================================================================
  function init() {
    updateLiveClock();
    setInterval(updateLiveClock, 1000);

    initSplashScreen();
    initLogin();
    initSearch();
    renderSchedule(state.selectedDay);
    renderDirectory('all');
    initClassroomFinder();
    OnboardingModule.init();
    if (typeof HelpCentreModule !== 'undefined') {
      HelpCentreModule.init();
    }
    if (typeof ProfileModule !== 'undefined') {
      ProfileModule.init();
    }
    if (typeof NotificationModule !== 'undefined') {
      NotificationModule.init();
    }
    if (typeof CampusNavigatorModule !== 'undefined') {
      CampusNavigatorModule.init();
    }

    // Land on the full interactive Dashboard matrix with complete navigation
    if (typeof switchScreen === 'function') {
      switchScreen('dashboard-screen');
    }
    if (typeof switchTab === 'function') {
      switchTab('tab-home');
    }

    if (typeof IntegratedAppModule !== 'undefined') {
      IntegratedAppModule.init();
    }
    initEventListeners();
  }

  // Expose global NavKit interface for cross-module integration and testing
  window.NavKit = {
    state,
    DOM,
    DEMO_CAMPUS_DATA,
    switchTab,
    switchScreen,
    decodeRoomCode,
    runClassroomSearch,
    OnboardingModule,
    HelpCentreModule,
    ProfileModule,
    NotificationModule,
    GlobalSearchModule,
    IntegratedAppModule
  };
  window.DEMO_CAMPUS_DATA = DEMO_CAMPUS_DATA;
  window.decodeRoomCode = decodeRoomCode;
  window.switchTab = switchTab;
  window.switchScreen = switchScreen;
  window.runClassroomSearch = runClassroomSearch;
  window.OnboardingModule = OnboardingModule;
  window.HelpCentreModule = HelpCentreModule;
  window.ProfileModule = ProfileModule;
  window.NotificationModule = NotificationModule;
  window.GlobalSearchModule = GlobalSearchModule;
  window.CampusNavigatorModule = CampusNavigatorModule;
  window.IntegratedAppModule = IntegratedAppModule;
  window.refreshCampusBlocks = function() {
    DEMO_CAMPUS_DATA.blocks = getUnifiedCampusBlocks();
    if (typeof renderAllBlocksDirectory === 'function') {
      const activeChip = document.querySelector('#directory-category-chips .chip.active');
      const cat = activeChip ? activeChip.getAttribute('data-category') : 'all';
      renderAllBlocksDirectory(cat);
    }
  };

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
