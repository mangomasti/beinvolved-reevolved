export const TODAY = "2026-12-03";
export const INTERESTS = [
  "Music",
  "Sports",
  "Career",
  "Culture",
  "Service",
  "Gaming",
  "Arts",
  "Tech",
  "Food",
  "Outdoors",
  "Film",
  "Dance",
  "Academic",
] as const;
export type Interest = (typeof INTERESTS)[number];
export type JoinType = "Open" | "Application" | "Interview";
export interface Club {
  id: number;
  name: string;
  initials: string;
  category: string;
  interests: Interest[];
  activityType: "Social" | "Academic" | "Service" | "Competitive";
  meetsDay: string;
  meetsTime: string;
  room: string;
  hoursPerWeek: number;
  dues: number;
  size: "Small" | "Medium" | "Large";
  memberCount: number;
  joinType: JoinType;
  format: "In person" | "Hybrid" | "Online";
  lastUpdated: string;
  accepting: boolean;
  president: { name: string; email: string };
  cardDescription: string;
  whatWeDo: string;
  recentActivity: { date: string; text: string }[];
  links: { Instagram: string; GroupMe: string; Email: string };
}
export interface ClubEvent {
  id: number;
  clubId: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  cost: number;
}
export function daysSinceUpdate(date: string): number {
  return Math.floor(
    (Date.parse(`${TODAY}T00:00:00Z`) - Date.parse(`${date}T00:00:00Z`)) / 86400000,
  );
}
export function isActive(club: Pick<Club, "lastUpdated">): boolean {
  return daysSinceUpdate(club.lastUpdated) <= 30;
}
export const JOIN_RULES: Record<JoinType, { requirements: string; steps: string[] }> = {
  Open: {
    requirements: "None",
    steps: ["Come to any meeting", "Fill out the 1-minute interest form", "Join the GroupMe"],
  },
  Application: {
    requirements: "Short application (3 questions)",
    steps: [
      "Submit the application by the posted deadline",
      "Attend an info session",
      "Hear back within 1 week",
    ],
  },
  Interview: {
    requirements: "Call-out attendance and a 10-minute interview (or audition for dance)",
    steps: ["Attend a call-out", "Sign up for an interview slot", "Results emailed within 3 days"],
  },
};

export const clubs: Club[] = [
  {
    id: 1,
    name: "Crimson Tabletop Collective",
    initials: "CTC",
    category: "Hobby & Gaming",
    interests: ["Gaming", "Culture"],
    activityType: "Social",
    meetsDay: "Tue",
    meetsTime: "7:00 PM",
    room: "Maple Hall 204",
    hoursPerWeek: 2,
    dues: 0,
    size: "Medium",
    memberCount: 60,
    joinType: "Open",
    format: "In person",
    lastUpdated: "2026-11-30",
    accepting: true,
    president: {
      name: "Maya Brooks",
      email: "maya.brooks@example.edu",
    },
    cardDescription:
      "Weekly board and card game nights for beginners and veterans. We teach every game, so no experience needed.",
    whatWeDo:
      "Every Tuesday we set up 6 to 8 tables with strategy games, party games and a rotating campaign table. Once a month we run a tournament with small prizes, and twice a semester we host a 12-hour game marathon. New members are paired with a game guide for their first two meetings.",
    recentActivity: [
      {
        date: "2026-11-30",
        text: "Ran the fall Catan tournament with 32 players",
      },
      {
        date: "2026-11-16",
        text: "Welcomed 9 new members at game night",
      },
      {
        date: "2026-11-02",
        text: "Started a new Tuesday campaign table",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/1",
      GroupMe: "https://example.com/groupme/1",
      Email: "maya.brooks@example.edu",
    },
  },
  {
    id: 2,
    name: "Circuit & Code Society",
    initials: "CC",
    category: "Tech",
    interests: ["Tech", "Career"],
    activityType: "Academic",
    meetsDay: "Wed",
    meetsTime: "6:30 PM",
    room: "Oak Lab 110",
    hoursPerWeek: 3,
    dues: 20,
    size: "Large",
    memberCount: 120,
    joinType: "Application",
    format: "Hybrid",
    lastUpdated: "2026-11-24",
    accepting: true,
    president: {
      name: "Devon Patel",
      email: "devon.patel@example.edu",
    },
    cardDescription:
      "Build practical coding skills with student-led workshops and collaborative projects. Beginners can learn alongside experienced programmers.",
    whatWeDo:
      "We meet weekly for hands-on workshops in web development, data analysis and software design. Small project teams build tools for everyday campus life over the semester. Members share code reviews and practice technical interviews with alumni mentors.",
    recentActivity: [
      {
        date: "2026-11-24",
        text: "Completed a campus study-space finder prototype",
      },
      {
        date: "2026-11-20",
        text: "Hosted a hackathon preparation workshop for 28 students",
      },
      {
        date: "2026-11-11",
        text: "Practiced technical interviews with three alumni",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/2",
      GroupMe: "https://example.com/groupme/2",
      Email: "devon.patel@example.edu",
    },
  },
  {
    id: 3,
    name: "Bloomington Trail Runners",
    initials: "BTR",
    category: "Sports & Recreation",
    interests: ["Sports", "Outdoors"],
    activityType: "Social",
    meetsDay: "Sat",
    meetsTime: "8:00 AM",
    room: "Arboretum Gate",
    hoursPerWeek: 3,
    dues: 0,
    size: "Large",
    memberCount: 95,
    joinType: "Open",
    format: "In person",
    lastUpdated: "2026-12-01",
    accepting: true,
    president: {
      name: "Jordan Lee",
      email: "jordan.lee@example.edu",
    },
    cardDescription:
      "Explore Bloomington trails with a welcoming group of runners. Every Saturday includes pace groups and a no-drop route.",
    whatWeDo:
      "We run local trails every Saturday morning and split into beginner, easy and steady pace groups. Each route has a volunteer leader who makes sure nobody is left behind. Monthly trips take us to nearby parks, and members can opt into friendly community races.",
    recentActivity: [
      {
        date: "2026-12-01",
        text: "Mapped three pace-group routes for the holiday 5K",
      },
      {
        date: "2026-11-21",
        text: "Ran the lakeside loop with 26 members",
      },
      {
        date: "2026-11-14",
        text: "Held a beginner trail-safety session",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/3",
      GroupMe: "https://example.com/groupme/3",
      Email: "jordan.lee@example.edu",
    },
  },
  {
    id: 4,
    name: "Campus Cooks Guild",
    initials: "CCG",
    category: "Culture & Food",
    interests: ["Culture", "Food"],
    activityType: "Social",
    meetsDay: "Thu",
    meetsTime: "6:00 PM",
    room: "Birch Kitchen",
    hoursPerWeek: 2,
    dues: 35,
    size: "Small",
    memberCount: 22,
    joinType: "Application",
    format: "In person",
    lastUpdated: "2026-11-18",
    accepting: true,
    president: {
      name: "Priya Raman",
      email: "priya.raman@example.edu",
    },
    cardDescription:
      "Share recipes, cook together and explore food traditions. Small-group kitchen sessions make room for curious first-time cooks.",
    whatWeDo:
      "We cook a shared meal each Thursday, rotating recipes suggested by members. Kitchen teams learn preparation skills, food safety and budget-friendly shopping. Semester dues cover ingredients and shared equipment, and members label allergens for every dish.",
    recentActivity: [
      {
        date: "2026-11-18",
        text: "Prepared a community dinner with 18 student cooks",
      },
      {
        date: "2026-11-12",
        text: "Tested six cookie recipes for the December swap",
      },
      {
        date: "2026-11-05",
        text: "Learned knife skills during a beginner kitchen session",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/4",
      GroupMe: "https://example.com/groupme/4",
      Email: "priya.raman@example.edu",
    },
  },
  {
    id: 5,
    name: "Midnight Film Society",
    initials: "MFS",
    category: "Arts & Media",
    interests: ["Arts", "Film"],
    activityType: "Social",
    meetsDay: "Fri",
    meetsTime: "9:00 PM",
    room: "Cedar Theater",
    hoursPerWeek: 3,
    dues: 0,
    size: "Medium",
    memberCount: 48,
    joinType: "Open",
    format: "In person",
    lastUpdated: "2026-10-20",
    accepting: true,
    president: {
      name: "Sam Whitaker",
      email: "sam.whitaker@example.edu",
    },
    cardDescription:
      "Discover independent films, cult favorites and student shorts. Friday screenings end with relaxed, open conversations.",
    whatWeDo:
      "We host Friday-night screenings with a mix of international cinema, short films and member picks. A student moderator leads an optional discussion after each film. Members also organize small filmmaking teams and share their work at semester showcases.",
    recentActivity: [
      {
        date: "2026-10-20",
        text: "Selected four short films for the winter program",
      },
      {
        date: "2026-10-16",
        text: "Screened a member-made documentary for 30 students",
      },
      {
        date: "2026-10-09",
        text: "Held a discussion on practical effects in classic cinema",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/5",
      GroupMe: "https://example.com/groupme/5",
      Email: "sam.whitaker@example.edu",
    },
  },
  {
    id: 6,
    name: "Lotus Dance Collective",
    initials: "LDC",
    category: "Arts & Media",
    interests: ["Arts", "Dance", "Culture"],
    activityType: "Competitive",
    meetsDay: "Mon and Wed",
    meetsTime: "8:00 PM",
    room: "Studio B",
    hoursPerWeek: 5,
    dues: 40,
    size: "Medium",
    memberCount: 55,
    joinType: "Interview",
    format: "In person",
    lastUpdated: "2026-11-29",
    accepting: false,
    president: {
      name: "Elena Cruz",
      email: "elena.cruz@example.edu",
    },
    cardDescription:
      "Learn contemporary and fusion choreography with a student performance team. Auditions are closed until spring.",
    whatWeDo:
      "We rehearse twice a week, combining contemporary movement with styles brought by our members. The team performs at campus showcases and regional student competitions. New dancers join through a call-out and audition, with spring audition dates announced after winter break.",
    recentActivity: [
      {
        date: "2026-11-29",
        text: "Finished the opening routine for the Winter Showcase",
      },
      {
        date: "2026-11-23",
        text: "Ran a full-stage rehearsal with 42 dancers",
      },
      {
        date: "2026-11-16",
        text: "Recorded practice videos for the ensemble",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/6",
      GroupMe: "https://example.com/groupme/6",
      Email: "elena.cruz@example.edu",
    },
  },
  {
    id: 7,
    name: "Peer Tutors United",
    initials: "PTU",
    category: "Service",
    interests: ["Service", "Academic", "Career"],
    activityType: "Service",
    meetsDay: "Sun",
    meetsTime: "4:00 PM",
    room: "Learning Commons",
    hoursPerWeek: 2,
    dues: 0,
    size: "Medium",
    memberCount: 40,
    joinType: "Application",
    format: "Hybrid",
    lastUpdated: "2026-11-22",
    accepting: true,
    president: {
      name: "Marcus Hill",
      email: "marcus.hill@example.edu",
    },
    cardDescription:
      "Help fellow students study with confidence through peer-led tutoring. Volunteers receive training and choose subjects they know well.",
    whatWeDo:
      "We pair trained volunteers with students seeking support in introductory courses. Sunday meetings include lesson planning, tutoring practice and reflections on the week. Volunteers can tutor in person or online, and no one is expected to cover material outside their comfort zone.",
    recentActivity: [
      {
        date: "2026-11-22",
        text: "Trained eight new volunteers in tutoring techniques",
      },
      {
        date: "2026-11-15",
        text: "Supported 34 students at a drop-in study session",
      },
      {
        date: "2026-11-08",
        text: "Built a shared set of introductory math practice sheets",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/7",
      GroupMe: "https://example.com/groupme/7",
      Email: "marcus.hill@example.edu",
    },
  },
  {
    id: 8,
    name: "Green Quad Gardeners",
    initials: "GQG",
    category: "Service",
    interests: ["Service", "Outdoors"],
    activityType: "Service",
    meetsDay: "Sat",
    meetsTime: "10:00 AM",
    room: "Quad Garden",
    hoursPerWeek: 2,
    dues: 0,
    size: "Small",
    memberCount: 18,
    joinType: "Open",
    format: "In person",
    lastUpdated: "2026-08-15",
    accepting: true,
    president: {
      name: "Hannah Kim",
      email: "hannah.kim@example.edu",
    },
    cardDescription:
      "Grow vegetables and friendships in the campus quad garden. Weekend work sessions welcome gardeners of every experience level.",
    whatWeDo:
      "We care for shared vegetable beds and a small pollinator patch in the quad. Saturday sessions combine planting, watering and seasonal maintenance with practical gardening lessons. Harvests are shared with volunteers and a local food pantry whenever supplies allow.",
    recentActivity: [
      {
        date: "2026-08-15",
        text: "Harvested tomatoes and donated six produce boxes",
      },
      {
        date: "2026-08-08",
        text: "Repaired the watering line for the herb beds",
      },
      {
        date: "2026-08-01",
        text: "Planted late-summer greens with 12 volunteers",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/8",
      GroupMe: "https://example.com/groupme/8",
      Email: "hannah.kim@example.edu",
    },
  },
  {
    id: 9,
    name: "Indie Beats Radio",
    initials: "IBR",
    category: "Music",
    interests: ["Music", "Arts"],
    activityType: "Social",
    meetsDay: "Thu",
    meetsTime: "7:30 PM",
    room: "Studio 3",
    hoursPerWeek: 3,
    dues: 0,
    size: "Small",
    memberCount: 24,
    joinType: "Open",
    format: "In person",
    lastUpdated: "2026-11-26",
    accepting: true,
    president: {
      name: "Theo Nguyen",
      email: "theo.nguyen@example.edu",
    },
    cardDescription:
      "Make student radio, discover new music and support local performers. No broadcasting experience is needed to get behind the mic.",
    whatWeDo:
      "We produce weekly student-hosted music shows and interviews in Studio 3. New members learn audio mixing, recording and on-air presentation with a partner. Our monthly open mic gives campus musicians a low-pressure place to perform original work.",
    recentActivity: [
      {
        date: "2026-11-26",
        text: "Recorded a live session with three student musicians",
      },
      {
        date: "2026-11-19",
        text: "Trained five new hosts on the studio mixing board",
      },
      {
        date: "2026-11-12",
        text: "Published a member-curated local music playlist",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/9",
      GroupMe: "https://example.com/groupme/9",
      Email: "theo.nguyen@example.edu",
    },
  },
  {
    id: 10,
    name: "Lakeside Debate Union",
    initials: "LDU",
    category: "Academic",
    interests: ["Career", "Academic"],
    activityType: "Competitive",
    meetsDay: "Tue",
    meetsTime: "6:00 PM",
    room: "Hall 302",
    hoursPerWeek: 4,
    dues: 25,
    size: "Medium",
    memberCount: 36,
    joinType: "Interview",
    format: "In person",
    lastUpdated: "2026-11-12",
    accepting: true,
    president: {
      name: "Aisha Khan",
      email: "aisha.khan@example.edu",
    },
    cardDescription:
      "Practice persuasive speaking through lively debates and friendly feedback. Members can join social rounds or prepare for competitions.",
    whatWeDo:
      "We meet on Tuesdays to discuss current issues and practice structured debate rounds. Returning members coach newcomers on evidence, argument building and respectful rebuttals. Students interested in competition can join a tournament team after a short interview.",
    recentActivity: [
      {
        date: "2026-11-12",
        text: "Hosted a practice round on public transportation policy",
      },
      {
        date: "2026-11-05",
        text: "Sent two teams to a regional student tournament",
      },
      {
        date: "2026-10-29",
        text: "Ran a public-speaking clinic for first-year students",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/10",
      GroupMe: "https://example.com/groupme/10",
      Email: "aisha.khan@example.edu",
    },
  },
  {
    id: 11,
    name: "Neon Robotics Lab",
    initials: "NRL",
    category: "Tech",
    interests: ["Tech", "Gaming", "Career"],
    activityType: "Competitive",
    meetsDay: "Mon",
    meetsTime: "7:00 PM",
    room: "Engineering Bay 12",
    hoursPerWeek: 6,
    dues: 50,
    size: "Medium",
    memberCount: 45,
    joinType: "Application",
    format: "In person",
    lastUpdated: "2026-12-02",
    accepting: true,
    president: {
      name: "Luis Ortega",
      email: "luis.ortega@example.edu",
    },
    cardDescription:
      "Design, program and test robots in a collaborative student lab. Teams work toward demos and friendly engineering competitions.",
    whatWeDo:
      "We build small autonomous robots in teams covering mechanical design, electronics and programming. Monday lab nights include safety briefings, progress reviews and hands-on testing. Semester dues support parts, and new members begin with a guided starter build before joining a competition team.",
    recentActivity: [
      {
        date: "2026-12-02",
        text: "Completed the obstacle-course robot demo rehearsal",
      },
      {
        date: "2026-11-23",
        text: "Tested new line-following sensors in the lab",
      },
      {
        date: "2026-11-16",
        text: "Assembled four beginner robotics kits",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/11",
      GroupMe: "https://example.com/groupme/11",
      Email: "luis.ortega@example.edu",
    },
  },
  {
    id: 12,
    name: "Paws & Hearts Volunteers",
    initials: "PHV",
    category: "Service",
    interests: ["Service", "Culture"],
    activityType: "Service",
    meetsDay: "Wed",
    meetsTime: "5:30 PM",
    room: "Community Room A",
    hoursPerWeek: 2,
    dues: 0,
    size: "Large",
    memberCount: 80,
    joinType: "Open",
    format: "Hybrid",
    lastUpdated: "2026-09-10",
    accepting: true,
    president: {
      name: "Grace Okafor",
      email: "grace.okafor@example.edu",
    },
    cardDescription:
      "Support local shelter animals with supply drives and volunteer projects. Help from campus or join an in-person service team.",
    whatWeDo:
      "We coordinate student support for local animal shelters through collection drives and enrichment projects. Wednesday meetings organize volunteer shifts and prepare supplies requested by shelter staff. Members can contribute remotely by coordinating donations or join supervised visits after orientation.",
    recentActivity: [
      {
        date: "2026-09-10",
        text: "Delivered 40 enrichment toys to a local shelter",
      },
      {
        date: "2026-09-02",
        text: "Completed orientation with 16 new volunteers",
      },
      {
        date: "2026-08-26",
        text: "Collected towels and blankets at the semester call-out",
      },
    ],
    links: {
      Instagram: "https://example.com/instagram/12",
      GroupMe: "https://example.com/groupme/12",
      Email: "grace.okafor@example.edu",
    },
  },
];

export const events: ClubEvent[] = [
  {
    id: 1,
    clubId: 1,
    title: "Fall Game Night",
    date: "2026-11-06",
    time: "7:00 PM",
    location: "Maple Hall 204",
    cost: 0,
    description:
      "Try a mix of party games and tabletop favorites at our fall game night. Student game guides will explain the rules and help you find a table.",
  },
  {
    id: 2,
    clubId: 2,
    title: "Hackathon Prep Workshop",
    date: "2026-11-20",
    time: "6:30 PM",
    location: "Oak Lab 110",
    cost: 0,
    description:
      "Get ready for your first hackathon with a practical team-building and prototyping workshop. Bring a laptop to try a short coding challenge with a mentor.",
  },
  {
    id: 3,
    clubId: 1,
    title: "Open Game Night",
    date: "2026-12-04",
    time: "6:00 PM",
    location: "Maple Hall 204",
    cost: 0,
    description:
      "Drop in for board games, card games and a welcoming table of new friends. We provide the games and teach every round, so beginners are welcome.",
  },
  {
    id: 4,
    clubId: 5,
    title: "Retro Shorts Night",
    date: "2026-12-04",
    time: "7:30 PM",
    location: "Cedar Theater",
    cost: 0,
    description:
      "Watch a curated program of retro short films on the big screen. Stay afterward for a relaxed discussion about the stories and practical effects.",
  },
  {
    id: 5,
    clubId: 9,
    title: "Open Mic Showcase",
    date: "2026-12-04",
    time: "8:00 PM",
    location: "Studio 3",
    cost: 0,
    description:
      "Hear original songs and spoken-word performances by student artists. Performers can sign up at the door, and listeners are welcome all evening.",
  },
  {
    id: 6,
    clubId: 3,
    title: "Holiday Trail 5K",
    date: "2026-12-05",
    time: "8:00 AM",
    location: "Arboretum Gate",
    cost: 0,
    description:
      "Join a festive five-kilometer trail run with beginner and steady pace groups. Meet at the gate for a warm-up and a route briefing before we head out.",
  },
  {
    id: 7,
    clubId: 11,
    title: "Robotics Demo Night",
    date: "2026-12-07",
    time: "7:00 PM",
    location: "Engineering Bay 12",
    cost: 0,
    description:
      "See student-built robots navigate an obstacle course and meet the teams behind them. Try a supervised robot control station and ask questions about joining the lab.",
  },
  {
    id: 8,
    clubId: 10,
    title: "Debate Social and Call-out",
    date: "2026-12-08",
    time: "6:00 PM",
    location: "Hall 302",
    cost: 0,
    description:
      "Meet the debate team over an informal speaking game and a short demonstration round. Learn about spring interviews and opportunities for beginner speakers.",
  },
  {
    id: 9,
    clubId: 7,
    title: "Finals Study Hall",
    date: "2026-12-09",
    time: "4:00 PM",
    location: "Learning Commons",
    cost: 0,
    description:
      "Bring your notes to a quiet study session with peer tutors available for introductory courses. Take a study break with other students and leave with a realistic review plan.",
  },
  {
    id: 10,
    clubId: 4,
    title: "Cookie Swap Cook-off",
    date: "2026-12-10",
    time: "6:00 PM",
    location: "Birch Kitchen",
    cost: 5,
    description:
      "Bake a small batch of cookies with a kitchen team and swap samples with fellow students. The five-dollar fee covers ingredients, and every recipe will have an allergen label.",
  },
  {
    id: 11,
    clubId: 6,
    title: "Winter Showcase",
    date: "2026-12-12",
    time: "7:00 PM",
    location: "Studio B",
    cost: 5,
    description:
      "Enjoy an evening of contemporary and fusion dance performed by the Lotus ensemble. Your five-dollar ticket supports costumes and spring rehearsal supplies.",
  },
  {
    id: 12,
    clubId: 8,
    title: "Garden Cleanup Day",
    date: "2026-12-14",
    time: "10:00 AM",
    location: "Quad Garden",
    cost: 0,
    description:
      "Help prepare the garden beds for winter by clearing debris and spreading mulch. Gloves and tools are provided, and we will finish with a warm drink together.",
  },
  {
    id: 13,
    clubId: 12,
    title: "Shelter Supply Drive",
    date: "2026-12-15",
    time: "5:30 PM",
    location: "Community Room A",
    cost: 0,
    description:
      "Bring clean towels, unopened pet food or items from our shelter wish list. Volunteers will sort donations and prepare delivery boxes for local shelter staff.",
  },
];
