/**
 * LPU NavKit — Notifications & Campus Announcements Dataset
 * 
 * Provides structured demonstration notifications, campus announcements,
 * categories, priority definitions, and onboarding reminder templates.
 * 
 * DISCLAIMER:
 * All notifications and announcements are curated demonstration prototypes
 * designed for spatial navigation, student orientation, and interaction testing.
 * Official university notices, schedules, and alerts are communicated exclusively
 * through the university administration and the official UMS student portal.
 */

const NOTIFICATION_CATEGORIES = [
  {
    id: 'academic',
    name: 'Academic Updates',
    icon: '🎓',
    color: '#00f2fe',
    badge: 'ACADEMIC'
  },
  {
    id: 'classroom',
    name: 'Classroom Updates',
    icon: '🚪',
    color: '#8b5cf6',
    badge: 'ROOM UPDATE'
  },
  {
    id: 'onboarding',
    name: 'Onboarding Reminders',
    icon: '🚀',
    color: '#10b981',
    badge: 'ORIENTATION'
  },
  {
    id: 'announcements',
    name: 'Campus Announcements',
    icon: '📢',
    color: '#f59e0b',
    badge: 'BROADCAST'
  },
  {
    id: 'support',
    name: 'Student Support',
    icon: '🤝',
    color: '#f43f5e',
    badge: 'SUPPORT'
  },
  {
    id: 'general',
    name: 'General Notifications',
    icon: '⚡',
    color: '#38bdf8',
    badge: 'CAMPUS'
  }
];

const NOTIFICATION_PRIORITIES = {
  high: {
    label: 'High Priority',
    badgeClass: 'priority-high',
    color: '#f43f5e'
  },
  medium: {
    label: 'Medium',
    badgeClass: 'priority-med',
    color: '#f59e0b'
  },
  low: {
    label: 'Informational',
    badgeClass: 'priority-low',
    color: '#00f2fe'
  }
};

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Room Change: CSE316 Operating Systems',
    description: 'Lecture relocated to Block 34, Room 402 due to interactive lab setup.',
    detail: 'CSE316 Operating Systems scheduled at 10:00 AM has been shifted to Block 34, Room 402 (Floor 4, Sector B). Please use the Classroom Finder to decode the room vector and calculate optimal walking routes.',
    category: 'classroom',
    priority: 'high',
    timestamp: Date.now() - 1000 * 60 * 25, // 25 mins ago (Today)
    isRead: false,
    group: 'today',
    actionText: 'Decode Room 34-402',
    actionType: 'navigate_tab',
    actionTab: 'tab-classroom-finder',
    actionParam: '34-402'
  },
  {
    id: 'notif-2',
    title: 'First 15 Days Checklist: Academic Induction',
    description: 'Complete pending document verification and Wi-Fi security profile enrollment.',
    detail: 'Your onboarding progress is currently active. Access your 15-day student timeline to complete document verification and register your Mac address with the central university wireless network.',
    category: 'onboarding',
    priority: 'high',
    timestamp: Date.now() - 1000 * 60 * 90, // 1.5 hrs ago (Today)
    isRead: false,
    group: 'today',
    actionText: 'View Onboarding',
    actionType: 'navigate_tab',
    actionTab: 'tab-onboarding'
  },
  {
    id: 'notif-3',
    title: 'Electric Shuttle Pulse: Uni-Mall Express',
    description: 'Route S-1 arriving at Uni-Mall Terminal in approximately 3 minutes.',
    detail: 'Shuttle vehicle S-1 (Eco-Transit Green Fleet) has departed Central Boulevard Hub and is approaching Uni-Mall Station. Capacity status: Moderate (14 seats available).',
    category: 'general',
    priority: 'medium',
    timestamp: Date.now() - 1000 * 60 * 180, // 3 hrs ago (Today)
    isRead: false,
    group: 'today',
    actionText: 'Check Transit Hub',
    actionType: 'navigate_tab',
    actionTab: 'tab-campus-navigator'
  },
  {
    id: 'notif-4',
    title: 'Annual CyberHack 2026 Registration Open',
    description: 'Department of Computer Science invites team registrations for 48h hackathon.',
    detail: 'Official team registrations for the National CyberHack 2026 are now open at Baldev Raj Mittal Unipolis. Mentorship tracks include AI/ML Systems, Campus Spatial Intelligence, and Autonomous Robotics.',
    category: 'announcements',
    priority: 'medium',
    timestamp: Date.now() - 1000 * 60 * 60 * 5, // 5 hrs ago (Today)
    isRead: true,
    group: 'today',
    actionText: 'Read Announcement',
    actionType: 'view_announcement',
    actionParam: 'ann-1'
  },
  {
    id: 'notif-5',
    title: 'Division of Academic Affairs: Course Add/Drop',
    description: 'Elective course add/drop revision window open through end of current week.',
    detail: 'Students wishing to adjust elective basket allocations or laboratory slots can submit academic request tickets through the Central Support Desk at Block 32 or via Division of Academic Affairs.',
    category: 'academic',
    priority: 'high',
    timestamp: Date.now() - 1000 * 60 * 60 * 26, // Yesterday (Earlier)
    isRead: false,
    group: 'earlier',
    actionText: 'Contact Academic Desk',
    actionType: 'navigate_tab',
    actionTab: 'tab-help-centre'
  },
  {
    id: 'notif-6',
    title: 'Central Library Extended Night Reading Hours',
    description: 'Blocks 25–28 Reference Hall now operational until 2:00 AM daily with student ID pass.',
    detail: 'To support upcoming mid-term assessments and research submissions, Central Library Reading Halls have extended operational timings. Digital entry pass required at turnstiles after 10:00 PM.',
    category: 'general',
    priority: 'low',
    timestamp: Date.now() - 1000 * 60 * 60 * 48, // 2 days ago (Earlier)
    isRead: true,
    group: 'earlier',
    actionText: 'View Library Info',
    actionType: 'navigate_tab',
    actionTab: 'tab-help-centre'
  },
  {
    id: 'notif-7',
    title: 'Student Support: Uni-Hospital Health Checkup',
    description: 'Complimentary annual wellness and vision screenings available at Uni-Hospital.',
    detail: 'The Department of Medical Services is conducting student wellness screenings. All newly admitted hostellers and day-scholars are encouraged to complete preventive basic vitals verification.',
    category: 'support',
    priority: 'low',
    timestamp: Date.now() - 1000 * 60 * 60 * 72, // 3 days ago (Earlier)
    isRead: true,
    group: 'earlier',
    actionText: 'Open Medical Support',
    actionType: 'navigate_tab',
    actionTab: 'tab-help-centre'
  }
];

const CAMPUS_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: 'CyberHack 2026: 48-Hour Innovation Hackathon',
    department: 'Division of Student Welfare & School of CSE',
    date: 'Published Today • 09:30 AM',
    category: 'Technology & Hackathon',
    priority: 'PINNED',
    badgeClass: 'badge-pinned',
    icon: '⚡',
    excerpt: 'Join over 1,500 student engineers at Unipolis for Northern India\'s largest campus hackathon.',
    content: `
      <p>The School of Computer Science & Engineering in association with the Division of Student Welfare proudly presents <strong>CyberHack 2026</strong>, a 48-hour student sprint dedicated to building next-generation campus technology.</p>
      
      <h4>Core Tracks</h4>
      <ul>
        <li><strong>Campus Spatial AI:</strong> Indoor positioning, route optimization, and beacon mapping.</li>
        <li><strong>Smart Clean Energy:</strong> EV fleet management, micro-grid monitoring, and hostel power reduction.</li>
        <li><strong>Student Health & Wellness:</strong> Automated triage, stress reduction, and mental health telemetry.</li>
      </ul>

      <p><strong>Prizes & Grants:</strong> ₹5,00,000 prototype incubation fund and direct fast-track interview opportunities with premier tech incubators.</p>
      <p><em>Demonstration Notice: Event registration details and schedules are demonstration placeholders for the NavKit prototype.</em></p>
    `,
    imageTag: 'assets/images/announcement-hackathon.svg'
  },
  {
    id: 'ann-2',
    title: 'Green Campus Initiative: 100% Electric Shuttle Fleet Expansion',
    department: 'Department of Transport & Sustainability',
    date: 'Published Yesterday • 02:15 PM',
    category: 'Campus Transit',
    priority: 'OFFICIAL',
    badgeClass: 'badge-official',
    icon: '🌱',
    excerpt: '8 new zero-emission EV shuttles deployed across Uni-Mall, BH-8, and Main Gate 1 loops.',
    content: `
      <p>In accordance with LPU\'s zero-carbon sustainable campus vision, the Department of Transport has introduced <strong>8 new high-capacity Electric Multi-Utility Vehicles (EVs)</strong> to reduce campus transit times between student residences and academic blocks.</p>

      <h4>Operational Upgrades</h4>
      <ul>
        <li>Headway times on the primary Outer Ring Road reduced from 7 minutes to <strong>3.5 minutes</strong> during peak morning class periods.</li>
        <li>Dedicated accessible low-floor boarding for students with physical mobility limitations.</li>
        <li>Live telemetry integrated directly into the NavKit <em>Shuttle Pulse</em> map tracker.</li>
      </ul>

      <p><em>Notice: Fleet expansion announcements are curated student simulation data for university application prototyping.</em></p>
    `,
    imageTag: 'assets/images/announcement-transit.svg'
  },
  {
    id: 'ann-3',
    title: 'International Student Cultural Carnival "One World 2026"',
    department: 'Division of International Affairs',
    date: 'Published 2 Days Ago',
    category: 'Culture & Arts',
    priority: 'GENERAL',
    badgeClass: 'badge-general',
    icon: '🌍',
    excerpt: 'Experience diverse culinary exhibits, musical showcases, and cultural pavilions representing 40+ countries.',
    content: `
      <p>The flagship celebration of international diversity, <strong>One World 2026</strong>, will transform the Grand Uni-Mall Walkway and Central Amphitheatre into a vibrant global festival.</p>

      <h4>Event Highlights</h4>
      <ul>
        <li>Global Food Alley featuring traditional delicacies prepared by international student associations.</li>
        <li>Folk dance, instrumental performances, and fashion exhibitions representing 40+ nations.</li>
        <li>Student photography gallery and cultural exchange symposiums.</li>
      </ul>

      <p>Free entry with active Student Digital Holographic ID pass across all access gates.</p>
    `
  },
  {
    id: 'ann-4',
    title: 'Semester Mid-Term Practical Evaluation Guidelines',
    department: 'Office of the Controller of Examinations',
    date: 'Published 3 Days Ago',
    category: 'Examinations',
    priority: 'OFFICIAL',
    badgeClass: 'badge-official',
    icon: '📝',
    excerpt: 'Detailed schedules, laboratory dress regulations, and digital submission timelines for Fall 2026.',
    content: `
      <p>The Controller of Examinations has published standardized guidelines governing all engineering and science continuous assessment lab examinations for the current academic session.</p>

      <h4>Mandatory Protocols</h4>
      <ul>
        <li>Entry permitted only with verified physical or digital Student Holographic ID.</li>
        <li>Students must report to designated block lab halls 15 minutes prior to session start.</li>
        <li>Digital code submissions will be validated through automated automated anti-plagiarism engines.</li>
      </ul>
      <p><em>Demonstration Notice: Exam dates and procedures are demonstration samples for interface testing. Official schedules appear on official UMS.</em></p>
    `
  }
];

const DEFAULT_NOTIF_PREFERENCES = {
  academic: true,
  onboarding: true,
  announcements: true,
  general: true,
  shuttle: true,
  soundAlerts: false
};
