/**
 * LPU NavKit — Student Support Directory & Help Centre Dataset
 * Contains standardized demonstration support categories, university services,
 * campus emergency protocols, and frequently asked questions.
 * 
 * DISCLAIMER:
 * All contact details, operational hours, and procedural guidance are demonstration
 * prototype data to assist student orientation. Official contact numbers, emails,
 * and office timings must be verified with university administration prior to production deployment.
 */

const SUPPORT_CATEGORIES = [
  {
    id: 'academic',
    name: 'Academic Support',
    icon: '🎓',
    desc: 'Course advising, grade evaluations, DSW mentorship & exam grievances',
    badge: 'ACADEMICS',
    color: '#00f2fe'
  },
  {
    id: 'hostel',
    name: 'Hostel Support',
    icon: '🛏️',
    desc: 'Warden approvals, room maintenance, mess queries & hostel administration',
    badge: 'RESIDENCE',
    color: '#8b5cf6'
  },
  {
    id: 'transport',
    name: 'Transport Support',
    icon: '🚌',
    desc: 'Campus EV shuttles, regional bus passes, parking permits & cycling bays',
    badge: 'TRANSIT',
    color: '#10b981'
  },
  {
    id: 'medical',
    name: 'Medical Support',
    icon: '🩺',
    desc: 'Uni-Hospital 24/7 first aid, student counseling, pharmacy & diagnostics',
    badge: 'HEALTH',
    color: '#f43f5e'
  },
  {
    id: 'it-tech',
    name: 'IT and Technical Support',
    icon: '💻',
    desc: 'UMS portal assistance, campus Wi-Fi access, student email & Oasis issues',
    badge: 'DIGITAL',
    color: '#38bdf8'
  },
  {
    id: 'admin',
    name: 'Administrative Support',
    icon: '🏛️',
    desc: 'Fee receipts, certificate verifications, RFID Smart IDs & document submissions',
    badge: 'OFFICES',
    color: '#f59e0b'
  },
  {
    id: 'library',
    name: 'Library Support',
    icon: '📚',
    desc: 'Central Library quiet pods, reference research, book loans & IEEE digital access',
    badge: 'RESEARCH',
    color: '#a78bfa'
  },
  {
    id: 'facilities',
    name: 'Campus Facilities',
    icon: '🏢',
    desc: 'Uni-Mall shopping, banking counters, postal couriers & power backup',
    badge: 'UTILITIES',
    color: '#06b6d4'
  },
  {
    id: 'activities',
    name: 'Student Activities',
    icon: '🎭',
    desc: 'Student organizations, cultural festivals, indoor sports & community clubs',
    badge: 'STUDENT LIFE',
    color: '#ec4899'
  }
];

const SUPPORT_SERVICES = [
  // 1. ACADEMIC SUPPORT
  {
    id: 'srv-acad-1',
    category: 'Academic Support',
    name: 'Division of Academic Affairs & Student Grievances',
    shortDesc: 'Curriculum queries, grade transcript verifications, re-evaluation petitions, and official academic appeals.',
    fullDesc: 'The Division of Academic Affairs coordinates student academic records, curriculum frameworks, and official grievance redressal. Students can apply here for subject corrections, grade transcript verification, credit transfers, and special remedial class allocations.',
    location: 'Block 32, Ground Floor (Academic Block)',
    buildingCode: '32',
    phone: '[Official phone pending verification - Inquire at Block 32 reception]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Fri 09:00 AM – 05:00 PM (Standard University Hours)',
    isVerified: false,
    tags: ['academic', 'grades', 'grievance', 'transcript', 're-evaluation', 'credits', 'courses', 'block 32'],
    badge: 'CORE ACADEMIC',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-acad-2',
    category: 'Academic Support',
    name: 'Dean of Student Welfare (DSW) Academic Guidance Cell',
    shortDesc: 'Dedicated faculty mentorship, peer tutoring networks, and personal academic advisement for freshers.',
    fullDesc: 'Provides personalized academic guidance for students adjusting to university semester workloads. Coordinates remedial sessions, senior peer tutoring networks, and student academic welfare programs.',
    location: 'Block 13, 2nd Floor (DSW Complex)',
    buildingCode: '13',
    phone: '[Official phone pending verification - Inquire at Block 13 DSW desk]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Fri 09:30 AM – 04:30 PM (Official timings pending verification)',
    isVerified: false,
    tags: ['mentorship', 'dsw', 'tutoring', 'advising', 'freshers', 'remedial', 'block 13'],
    badge: 'STUDENT WELFARE',
    isPopular: true,
    isFrequent: false
  },
  {
    id: 'srv-acad-3',
    category: 'Academic Support',
    name: 'Central Examination & CA Evaluation Cell',
    shortDesc: 'Continuous Assessment (CA) tracking, midterm/endterm schedules, and hall ticket discrepancy corrections.',
    fullDesc: 'Handles all examination logistics including CA upload audits, exam hall seat allocations, admit card generation, and evaluation queries.',
    location: 'Block 29, 1st Floor (Examination Wing)',
    buildingCode: '29',
    phone: '[Official phone pending verification - Inquire at Block 29 counter]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Sat 09:00 AM – 04:00 PM (Official timings pending verification)',
    isVerified: false,
    tags: ['exam', 'ca', 'hall ticket', 'midterm', 'endterm', 'results', 'block 29'],
    badge: 'EXAMINATIONS',
    isPopular: false,
    isFrequent: true
  },

  // 2. HOSTEL SUPPORT
  {
    id: 'srv-hostel-1',
    category: 'Hostel Support',
    name: 'Chief Warden Central Administration (Boys & Girls)',
    shortDesc: 'Hostel room allotments, room change petitions, night curfew clearance, and student security welfare.',
    fullDesc: 'The central hostel administrative unit coordinating room possessions, hostel fee clearance, room exchange requests, and student residential welfare.',
    location: 'Central Hostel Office (Between BH-3 and GH Complex)',
    buildingCode: 'BH-3',
    phone: '[Official phone pending verification - Check hostel reception bulletin]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Sat 09:00 AM – 06:00 PM • 24/7 Duty Warden on Call (Pending Verification)',
    isVerified: false,
    tags: ['warden', 'hostel', 'room change', 'allotment', 'curfew', 'bh', 'gh'],
    badge: 'CHIEF WARDEN',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-hostel-2',
    category: 'Hostel Support',
    name: 'Hostel Maintenance & Electrical Facility Desk',
    shortDesc: 'Rapid response for room fixture repairs, Wi-Fi router rebooting, electrical faults, and water supply issues.',
    fullDesc: 'Log maintenance tickets for plumbing, light fixture replacements, air conditioning servicing, bed repairs, and Wi-Fi access point resets in residential halls.',
    location: 'Ground Floor Facility Booths (Every BH and GH building)',
    buildingCode: 'BH-4',
    phone: '[Official phone pending verification - Log ticket via UMS / Caretaker]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Daily 08:00 AM – 08:00 PM (Emergency facility line 24/7 pending verification)',
    isVerified: false,
    tags: ['maintenance', 'repairs', 'fan', 'ac', 'water', 'electricity', 'plumbing', 'caretaker'],
    badge: 'MAINTENANCE',
    isPopular: false,
    isFrequent: true
  },
  {
    id: 'srv-hostel-3',
    category: 'Hostel Support',
    name: 'Hostel Mess & Dining Nutrition Committee',
    shortDesc: 'Special dietary meal requests, mess rebate applications, dining hygienic inspections, and weekend meal passes.',
    fullDesc: 'Oversees university hostel food quality, vegetarian/dietary provisions, weekend meal coupons, and mess change requests between meal zones.',
    location: 'Central Mess Complex 1 & Uni-Mall Dining Wing',
    buildingCode: 'Uni-Mall',
    phone: '[Official phone pending verification - Contact Mess Manager counter]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Daily 07:00 AM – 10:00 PM (Meal Timings)',
    isVerified: false,
    tags: ['mess', 'food', 'dining', 'diet', 'meal pass', 'rebate'],
    badge: 'DINING & MESS',
    isPopular: true,
    isFrequent: false
  },

  // 3. TRANSPORT SUPPORT
  {
    id: 'srv-trans-1',
    category: 'Transport Support',
    name: 'Campus EV Shuttle Transit Operations',
    shortDesc: 'Electric shuttle routes (S-1, S-2, S-3, S-4), schedule updates, lost property on transit, and frequency inquiries.',
    fullDesc: 'Coordinates circular campus EV shuttles operating between residential hostels, academic blocks 32–38, Central Library, and campus exit gates.',
    location: 'Central Shuttle Hub (Gate 1 Depot & Uni-Mall Transit Stop)',
    buildingCode: 'Gate-1',
    phone: '[Official phone pending verification - Verify at Gate 1 transit counter]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Daily 07:30 AM – 09:30 PM (Frequency every 5–10 mins)',
    isVerified: false,
    tags: ['shuttle', 'bus', 'ev', 'transport', 'gate 1', 'transit', 'route'],
    badge: 'EV TRANSIT',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-trans-2',
    category: 'Transport Support',
    name: 'Regional University Bus Pass & Route Section',
    shortDesc: 'Semester bus passes for daily day-scholars travelling from Jalandhar, Phagwara, Ludhiana, and Amritsar.',
    fullDesc: 'Issues daily commuter bus passes, route maps, pick-up point changes, and lost pass replacements for off-campus day scholars.',
    location: 'Block 30, Counter 4 (Transport Division)',
    buildingCode: '30',
    phone: '[Official phone pending verification - Visit Block 30 transport counter]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Fri 09:00 AM – 04:30 PM (Official timings pending verification)',
    isVerified: false,
    tags: ['bus pass', 'day scholar', 'phagwara', 'jalandhar', 'transport pass', 'block 30'],
    badge: 'DAY SCHOLAR',
    isPopular: false,
    isFrequent: true
  },
  {
    id: 'srv-trans-3',
    category: 'Transport Support',
    name: 'Campus Smart Cycling Bays & E-Scooter Share',
    shortDesc: 'Smart bicycle check-out bays, registered student cycling permits, and campus bike maintenance stalls.',
    fullDesc: 'Green transit initiative providing bicycle docking bays across residential halls, academic zones, and sports facilities for low-carbon intra-campus movement.',
    location: 'Uni-Mall Cycling Bay & Block 34 Parking Bay',
    buildingCode: '34',
    phone: '[Official phone pending verification - Check bay automated kiosk]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Daily 06:00 AM – 10:00 PM (Automated Kiosk)',
    isVerified: false,
    tags: ['cycle', 'bicycle', 'e-scooter', 'bike', 'parking', 'eco transport'],
    badge: 'ECO CYCLING',
    isPopular: false,
    isFrequent: false
  },

  // 4. MEDICAL SUPPORT
  {
    id: 'srv-med-1',
    category: 'Medical Support',
    name: 'Uni-Hospital 24/7 First Aid & Emergency Wing',
    shortDesc: 'Round-the-clock emergency medical triage, inpatient observation beds, doctor consultations, and campus ambulance.',
    fullDesc: 'Fully operational university healthcare facility with emergency trauma care, ambulance dispatch, primary physician consultations, and free first-aid assistance for students.',
    location: 'Uni-Hospital Healthcare Complex (Near Main Gate 2)',
    buildingCode: 'Uni-Hospital',
    phone: '[Official phone pending verification - Emergency duty counter staffed 24/7]',
    email: '[Official email pending verification - Medical administration]',
    hours: 'Open 24 Hours • 7 Days a Week (Emergency Wing)',
    isVerified: false,
    tags: ['hospital', 'doctor', 'emergency', 'ambulance', 'medical', 'first aid', 'clinic'],
    badge: '24/7 EMERGENCY',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-med-2',
    category: 'Medical Support',
    name: 'Student Mental Health & Psychological Wellness Pods',
    shortDesc: 'Confidential one-on-one psychological counseling, homesickness support, exam stress relief, and group therapy.',
    fullDesc: 'Licensed professional psychologists and counselors providing private, confidential sessions to help students manage stress, emotional adjustment, anxiety, and campus transition.',
    location: 'Block 13, 1st Floor (Quiet Wellness Wing)',
    buildingCode: '13',
    phone: '[Official phone pending verification - Book confidential slot via UMS]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Sat 09:30 AM – 05:30 PM (Strictly Confidential)',
    isVerified: false,
    tags: ['counseling', 'mental health', 'psychologist', 'stress', 'wellness', 'therapy'],
    badge: 'WELLNESS',
    isPopular: true,
    isFrequent: false
  },
  {
    id: 'srv-med-3',
    category: 'Medical Support',
    name: 'Campus Diagnostic Lab & Uni-Pharmacy',
    shortDesc: 'Subsidized student prescriptions, over-the-counter medication, basic pathology blood tests, and first-aid supplies.',
    fullDesc: 'Convenient pharmacy and diagnostic collection center stocked with essential medications, bandaging supplies, health supplements, and routine diagnostic tests.',
    location: 'Uni-Mall Ground Floor, East Wing',
    buildingCode: 'Uni-Mall',
    phone: '[Official phone pending verification - Uni-Mall pharmacy counter]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Daily 08:00 AM – 11:00 PM',
    isVerified: false,
    tags: ['pharmacy', 'medicine', 'diagnostic', 'blood test', 'tablets', 'uni-mall'],
    badge: 'PHARMACY',
    isPopular: false,
    isFrequent: true
  },

  // 5. IT AND TECHNICAL SUPPORT
  {
    id: 'srv-it-1',
    category: 'IT and Technical Support',
    name: 'Central UMS (University Management System) Helpdesk',
    shortDesc: 'Password recovery, course registration errors, timetable desyncs, and attendance dispute logging.',
    fullDesc: 'Primary technology service point for all UMS portal issues, mobile app synchronization, student credential resets, and fee receipt ledger updates.',
    location: 'Block 34, Ground Floor (ICT Hub)',
    buildingCode: '34',
    phone: '[Official phone pending verification - Inquire at Block 34 ICT counter]',
    email: '[Official email pending verification - Log ticket via UMS Helpdesk]',
    hours: 'Mon–Sat 09:00 AM – 05:00 PM (Standard University Hours)',
    isVerified: false,
    tags: ['ums', 'password', 'portal', 'attendance', 'login', 'timetable error', 'block 34'],
    badge: 'UMS ICT',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-it-2',
    category: 'IT and Technical Support',
    name: 'Campus Wi-Fi & Network Cyber Cell',
    shortDesc: 'Hostel and academic high-speed Wi-Fi onboarding, MAC address registration, and VPN access assistance.',
    fullDesc: 'Assists students in authenticating laptops and mobile devices on LPU-Secure wireless networks, registering up to 3 authorized MAC addresses per student.',
    location: 'Block 28, Room 102 (Network Operations Center)',
    buildingCode: '28',
    phone: '[Official phone pending verification - Visit Block 28 NOC desk]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Fri 09:30 AM – 05:30 PM (Online ticket desk active)',
    isVerified: false,
    tags: ['wifi', 'wi-fi', 'internet', 'mac address', 'network', 'lpu-secure', 'block 28'],
    badge: 'NETWORK NOC',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-it-3',
    category: 'IT and Technical Support',
    name: 'Oasis Student Cloud & Email Administration',
    shortDesc: 'Official student Google Workspace (@lpu.in email), cloud storage quotas, and MS Teams class links.',
    fullDesc: 'Resolves student university email provisioning, Google Classroom integration, Multi-Factor Authentication (MFA) resets, and student software licenses.',
    location: 'Online Support Portal / Block 34 Level 1',
    buildingCode: '34',
    phone: '[Official phone pending verification - Submit ticket through student portal]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Fri 09:00 AM – 05:00 PM',
    isVerified: false,
    tags: ['email', 'oasis', 'google workspace', 'mfa', 'cloud', 'teams'],
    badge: 'CLOUD SERVICES',
    isPopular: false,
    isFrequent: false
  },

  // 6. ADMINISTRATIVE SUPPORT
  {
    id: 'srv-admin-1',
    category: 'Administrative Support',
    name: 'Student Accounts & Fee Clearance Department',
    shortDesc: 'Fee payment receipts, installment approvals, scholarship adjustments, and no-dues clearance certificates.',
    fullDesc: 'Assists students and parents with tuition fees, hostel installments, bank DD verifications, education loan documentation, and semester fee receipts.',
    location: 'Block 32, Counters 7–12 (Student Resource Hall)',
    buildingCode: '32',
    phone: '[Official phone pending verification - Visit Block 32 Accounts Hall]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Sat 09:00 AM – 04:30 PM (Official timings pending verification)',
    isVerified: false,
    tags: ['fees', 'accounts', 'scholarship', 'challan', 'installment', 'receipt', 'block 32'],
    badge: 'FINANCE & ACCOUNTS',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-admin-2',
    category: 'Administrative Support',
    name: 'RFID Smart ID Card & Biometric Center',
    shortDesc: 'Issuance of fresh student RFID identity cards, replacement of damaged or lost cards, and biometric re-scans.',
    fullDesc: 'Official photo ID and smart card facility. Generates NFC-enabled cards required for hostel biometric gates, turnstiles, and library check-outs.',
    location: 'Block 30, Ground Floor (Identity Kiosk)',
    buildingCode: '30',
    phone: '[Official phone pending verification - Visit Block 30 ID counter]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Fri 09:00 AM – 05:00 PM (Official timings pending verification)',
    isVerified: false,
    tags: ['id card', 'smart id', 'rfid', 'lost card', 'biometrics', 'block 30'],
    badge: 'SMART ID DESK',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-admin-3',
    category: 'Administrative Support',
    name: 'Admissions Document Verification & Migration Desk',
    shortDesc: 'Original certificate verification, migration certificates, character certificates, and bona fide letters.',
    fullDesc: 'Processes matriculation, +2 certificates, undergraduate degrees, state migration documents, gap certificates, and official bona fide student verification letters.',
    location: 'Block 32, Central Admissions Auditorium',
    buildingCode: '32',
    phone: '[Official phone pending verification - Inquire at Block 32 admission hall]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Sat 09:00 AM – 05:00 PM',
    isVerified: false,
    tags: ['admission', 'documents', 'migration', 'certificate', 'bonafide', 'verification'],
    badge: 'VERIFICATION',
    isPopular: false,
    isFrequent: false
  },

  // 7. LIBRARY SUPPORT
  {
    id: 'srv-lib-1',
    category: 'Library Support',
    name: 'Central University Library Circulation & Desk',
    shortDesc: 'Book check-outs, return extensions, lost book penalties, and textbook reservation for semester exams.',
    fullDesc: 'Main circulation counter managing physical book borrowing with student Smart ID, inter-library transfers, and course reserve textbooks.',
    location: 'Central Library (Blocks 33–34, Ground Floor)',
    buildingCode: '34',
    phone: '[Official phone pending verification - Inquire at Library ground floor]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Daily 08:00 AM – 11:00 PM (Extended hours during exams)',
    isVerified: false,
    tags: ['library', 'books', 'circulation', 'borrow', 'return', 'textbook', 'block 34'],
    badge: 'CIRCULATION',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-lib-2',
    category: 'Library Support',
    name: 'Digital Research, IEEE & E-Resource Pods',
    shortDesc: 'Access to Scopus, IEEE Xplore, ScienceDirect, Springer, and institutional repository terminals.',
    fullDesc: 'Dedicated high-speed workstations providing full-text scientific paper downloads, patent searches, anti-plagiarism Turnitin checks, and citation tools.',
    location: 'Central Library, Floor 2 (Research Wing)',
    buildingCode: '34',
    phone: '[Official phone pending verification - Inquire at Library 2nd floor desk]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Sat 08:30 AM – 09:00 PM',
    isVerified: false,
    tags: ['ieee', 'research', 'journals', 'scopus', 'turnitin', 'digital library'],
    badge: 'E-RESOURCES',
    isPopular: true,
    isFrequent: false
  },
  {
    id: 'srv-lib-3',
    category: 'Library Support',
    name: 'Late Night Reading Hall & Silent Study Pods',
    shortDesc: 'Acoustically insulated individual study pods, air-conditioned night reading spaces, and laptop charging docks.',
    fullDesc: 'Quiet study environment accommodating over 1,500 students with high-speed power outlets, ergonomic chairs, and 24-hour reading privileges during exam periods.',
    location: 'Central Library Building, Wings A & B',
    buildingCode: '34',
    phone: '[Official phone pending verification - Security post at Library main door]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Open 24/7 during Midterm & Endterm examination weeks',
    isVerified: false,
    tags: ['study', 'reading room', 'night hall', 'silent pod', 'quiet', 'exams'],
    badge: 'STUDY PODS',
    isPopular: false,
    isFrequent: false
  },

  // 8. CAMPUS FACILITIES
  {
    id: 'srv-fac-1',
    category: 'Campus Facilities',
    name: 'Uni-Mall Commercial, Retail & Banking Center',
    shortDesc: 'Student stationery stores, nationalized banks (SBI, PNB), multi-bank ATMs, salons, and clothing outlets.',
    fullDesc: 'Multi-storey commercial hub serving all daily student needs including textbook shops, banking branches, mobile repair kiosks, salons, and food courts.',
    location: 'Uni-Mall Complex (Central Spine of Campus)',
    buildingCode: 'Uni-Mall',
    phone: '[Official phone pending verification - Visit individual Uni-Mall outlets]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Daily 09:00 AM – 10:30 PM',
    isVerified: false,
    tags: ['uni-mall', 'bank', 'atm', 'stationery', 'shops', 'commercial', 'salon'],
    badge: 'COMMERCIAL',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-fac-2',
    category: 'Campus Facilities',
    name: 'Campus Postal & Parcel Courier Receiving Bay',
    shortDesc: 'Collection point for Amazon, Flipkart, India Post, and private parcel deliveries for campus residents.',
    fullDesc: 'Central distribution depot where courier vehicles deliver parcels for students living in campus hostels. Verified with OTP and student Smart ID.',
    location: 'Behind Boys Hostel 4 (BH-4 Service Yard)',
    buildingCode: 'BH-4',
    phone: '[Official phone pending verification - Visit courier bay reception]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Daily 10:00 AM – 07:00 PM',
    isVerified: false,
    tags: ['post', 'courier', 'parcel', 'amazon', 'delivery', 'mail', 'bh-4'],
    badge: 'COURIER HUB',
    isPopular: false,
    isFrequent: true
  },
  {
    id: 'srv-fac-3',
    category: 'Campus Facilities',
    name: 'Campus Utility & Lost-and-Found Central Post',
    shortDesc: 'Central registry for lost belongings, keys, electronic items, bags, and student cards found on campus.',
    fullDesc: 'All unattended items found in classrooms, auditoriums, shuttles, or dining areas are turned into this post. Claimed by verifying ownership and student credentials.',
    location: 'Block 30, Room 104 (Campus Estate Operations)',
    buildingCode: '30',
    phone: '[Official phone pending verification - Inquire at Block 30 security gate]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Sat 09:00 AM – 06:00 PM',
    isVerified: false,
    tags: ['lost and found', 'lost item', 'keys', 'wallet', 'bag', 'estate', 'block 30'],
    badge: 'LOST & FOUND',
    isPopular: false,
    isFrequent: false
  },

  // 9. STUDENT ACTIVITIES
  {
    id: 'srv-act-1',
    category: 'Student Activities',
    name: 'Department of Youth Capital & Student Clubs (DSW)',
    shortDesc: 'Registration for technical, cultural, literacy, robotics, coding, drama, and photography student clubs.',
    fullDesc: 'Coordinates over 120 recognized student clubs and university festivals (One World, YouthVibe). Students can register new clubs or participate in university-level teams.',
    location: 'Block 13, Ground Floor (Youth Centre)',
    buildingCode: '13',
    phone: '[Official phone pending verification - Inquire at Block 13 DSW desk]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Fri 10:00 AM – 06:30 PM',
    isVerified: false,
    tags: ['clubs', 'dsw', 'cultural', 'robotics', 'festivals', 'youthvibe', 'block 13'],
    badge: 'CLUBS & DSW',
    isPopular: true,
    isFrequent: true
  },
  {
    id: 'srv-act-2',
    category: 'Student Activities',
    name: 'Shanti Devi Mittal Indoor Sports Arena & Olympic Gym',
    shortDesc: 'Olympic swimming pool, badminton courts, basketball arena, squash courts, and student fitness gymnasium.',
    fullDesc: 'World-class indoor sports complex offering badminton, basketball, table tennis, wrestling, shooting ranges, Olympic swimming, and daily gym memberships for students.',
    location: 'Sports Complex (Near Boys Hostel 1)',
    buildingCode: 'Sports Complex',
    phone: '[Official phone pending verification - Sports complex reception counter]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Daily 06:00 AM – 09:00 AM • 04:30 PM – 09:00 PM',
    isVerified: false,
    tags: ['sports', 'gym', 'badminton', 'swimming', 'basketball', 'fitness', 'arena'],
    badge: 'SPORTS & ARENA',
    isPopular: true,
    isFrequent: false
  },
  {
    id: 'srv-act-3',
    category: 'Student Activities',
    name: 'Community Outreach, NCC & NSS Headquarters',
    shortDesc: 'National Cadet Corps (NCC), National Service Scheme (NSS), blood donation drives, and village development programs.',
    fullDesc: 'Platform for community leadership, rural literacy drives, social welfare activities, disaster management volunteer training, and NCC army/air wings.',
    location: 'Block 13, Room 108 (Social Initiatives Cell)',
    buildingCode: '13',
    phone: '[Official phone pending verification - Inquire at Block 13]',
    email: '[Official email pending verification - Inquire via UMS]',
    hours: 'Mon–Fri 09:30 AM – 05:00 PM',
    isVerified: false,
    tags: ['ncc', 'nss', 'volunteering', 'blood donation', 'community', 'social work'],
    badge: 'OUTREACH',
    isPopular: false,
    isFrequent: false
  }
];

const SUPPORT_FAQS = [
  {
    id: 'faq-1',
    category: 'Classrooms & Navigation',
    question: 'How do I locate my assigned lecture hall or lab?',
    answer: 'LPU classrooms follow a standardized Block-Floor-Room coding system (e.g., 34-402 is Block 34, 4th Floor, Room 02). You can use the built-in **Room Decoder** in LPU NavKit to instantly search room numbers, view floor plans, and receive walking turn-by-turn directions directly to the room door.'
  },
  {
    id: 'faq-2',
    category: 'Room Codes',
    question: 'How does the LPU room numbering format work?',
    answer: 'The room code format is [Block Number]-[Floor Number][Two-Digit Room Number]. For example: in code 38-205, "38" represents Block 38, "2" is the 2nd floor, and "05" is Room number 05. Basement rooms are designated with a "B" prefix (e.g. 34-B01).'
  },
  {
    id: 'faq-3',
    category: 'Campus Navigation',
    question: 'How do I navigate campus using EV shuttles or walking routes?',
    answer: 'Campus EV Shuttles (routes S-1, S-2, S-3, S-4) run circular loops every 5 to 10 minutes between major residential hostels, Uni-Mall, Central Library, and Academic Blocks 32–38. Use the **Campus Navigator** in LPU NavKit to inspect live shuttle routes, walking paths, and estimated travel times.'
  },
  {
    id: 'faq-4',
    category: 'Onboarding Checklist',
    question: 'How can I track my first 15 days onboarding checklist?',
    answer: 'Switch to the **First 15 Days** tab from the bottom navigation or home dashboard shortcut. The assistant organizes 35 curated tasks across three weeks (Days 1–5: Settling in, Days 6–10: Academic Flow, Days 11–15: Integration). You can tick tasks off, add personal notes, set reminders, and create custom tasks.'
  },
  {
    id: 'faq-5',
    category: 'Student Support',
    question: 'Where do I go if I have a fee issue, hostel concern, or IT glitch?',
    answer: 'For fee questions, visit Student Accounts in **Block 32 Counters 7–12**. For hostel room maintenance or warden queries, visit your hostel caretaker booth or Central Warden office at BH-3. For UMS or Wi-Fi connectivity, visit the ICT Helpdesk on the **Block 34 Ground Floor** or log an online ticket via UMS.'
  },
  {
    id: 'faq-6',
    category: 'Emergency Assistance',
    question: 'What should I do in an urgent medical or safety emergency?',
    answer: 'In a medical emergency, visit or send word to the 24/7 **Uni-Hospital** near Gate 2. For security incidents, notify the nearest campus security post or hostel warden immediately. You can also trigger the **Campus SOS Desk** from the top action bar in this app for immediate protocols.'
  }
];

const EMERGENCY_SERVICES = [
  {
    id: 'em-1',
    type: 'Medical Emergency',
    name: 'Uni-Hospital 24/7 First Aid & Ambulance Post',
    location: 'Near Gate 2 Healthcare Complex',
    timing: 'Open 24/7',
    icon: '🩺',
    desc: 'On-campus emergency triage, emergency physician on duty, basic trauma care, and ambulance transport.'
  },
  {
    id: 'em-2',
    type: 'Campus Security',
    name: 'Central Security Control Room & Main Gates',
    location: 'Security HQ (Gate 1 & Gate 2)',
    timing: 'Active 24/7',
    icon: '🛡️',
    desc: 'Campus surveillance, incident reporting, lost-and-found escort, and round-the-clock patrol units.'
  },
  {
    id: 'em-3',
    type: 'Hostel Emergency',
    name: 'Chief Hostel Warden & Night Response Team',
    location: 'Central BH & GH Complex Desks',
    timing: 'Duty Warden 24/7',
    icon: '🛏️',
    desc: 'Hostel medical evacuation, midnight sick leave, room safety verification, and emergency caretaker assistance.'
  },
  {
    id: 'em-4',
    type: 'General Assistance',
    name: 'Central Information & Student Helpline Desk',
    location: 'Block 30 & Block 32 Entrances',
    timing: '08:00 AM – 08:00 PM',
    icon: 'ℹ️',
    desc: 'Campus wayfinding, lost student identification, emergency campus communications, and visitor reception.'
  }
];

const POPULAR_HELP_TOPICS = [
  { label: 'Lost Smart ID Card', query: 'Smart ID' },
  { label: 'Wi-Fi & Oasis Portal', query: 'Wi-Fi' },
  { label: 'Hostel Maintenance', query: 'Maintenance' },
  { label: 'Fee Payment Receipts', query: 'Fee' },
  { label: 'Uni-Hospital First Aid', query: 'Hospital' },
  { label: 'Campus Shuttle Pass', query: 'Shuttle' }
];

// Export to window if in browser
if (typeof window !== 'undefined') {
  window.SUPPORT_CATEGORIES = SUPPORT_CATEGORIES;
  window.SUPPORT_SERVICES = SUPPORT_SERVICES;
  window.SUPPORT_FAQS = SUPPORT_FAQS;
  window.EMERGENCY_SERVICES = EMERGENCY_SERVICES;
  window.POPULAR_HELP_TOPICS = POPULAR_HELP_TOPICS;
}
