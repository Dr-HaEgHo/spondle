import { ImageSourcePropType } from "react-native";
const emily = require("@/assets/images/emily.png")
const john = require("@/assets/images/john.png")

export const topics = [
  "Parenting and Education",
  "Seasonal and Holiday planning",
  "Health and Wellness",
  "Family Bonding",
  "Chores and Home management",
  "Finance and Savings",
  "Pregnancy and Newborn care",
  "Sex and Intimacy",
  "Relationship and Communication",
  "Future planning and growth",
];

export const familyMembers = [
  { label: "Grandpa", value: "grandpa" },
  { label: "Grandma", value: "grandma" },
  { label: "Father", value: "father" },
  { label: "Mother", value: "mother" },
  { label: "Other", value: "other" },
];

export const tasks = [
  {
    tag: "Todo List",
    colors: {
      bg: "#FFE5D9",
      tag: "#FDC2A5",
      tagText: "#FE6D26",
      title: "#FF5400"
    },
    date: "12-05-2025",
    title: "Organize Kids rooms before prepping for family trip",
    avatars: [
      { uri: john },
      { uri: emily },
    ],
  },
  {
    tag: "Meal Planner",
    colors: {
      bg: "#D4DFFF",
      tag: "#A8BAF1",
      tagText: "#6174AF",
      title: "#6275B0"
    },
    date: "14-05-2025",
    title: "Clean out garage and donate unused items",
    avatars: [
      { uri: john },
      { uri: emily },
    ],
  },
  {
    tag: "Meal Planner",
    colors: {
      bg: "#F1F6F1",
      tag: "#D0F3CE",
      tagText: "#60A35B",
      title: "#3C6944"
    },
    date: "16-05-2025",
    title: "Buy groceries for the camping trip",
    avatars: [
      { uri: john },
      { uri: emily },
    ],
  },
  {
    tag: "Todo List",
    colors: {
      bg: "#FFE5D9",
      tag: "#FDC2A5",
      tagText: "#FE6D26",
      title: "#FF5400"
    },
    date: "12-05-2025",
    title: "Organize Kids rooms before prepping for family trip",
    avatars: [
      { uri: john },
      { uri: emily },
    ],
  },
  {
    tag: "Meal Planner",
    colors: {
      bg: "#D4DFFF",
      tag: "#A8BAF1",
      tagText: "#6174AF",
      title: "#6275B0"
    },
    date: "14-05-2025",
    title: "Clean out garage and donate unused items",
    avatars: [
      { uri: john },
      { uri: emily },
    ],
  },
  {
    tag: "Meal Planner",
    colors: {
      bg: "#F1F6F1",
      tag: "#D0F3CE",
      tagText: "#60A35B",
      title: "#3C6944"
    },
    date: "16-05-2025",
    title: "Buy groceries for the camping trip",
    avatars: [
      { uri: john },
      { uri: emily },
    ],
  },
  
];

export const chats = [
  {
    id: 12,
    message: "Babe, i saw this prompt and i think we should have a conversation about it.",
    sender: "me"
  },
  // {
  //   id: 1,
  //   message: "Babe, i saw this prompt and i think we should have a conversation about it.",
  //   sender: "partner"
  // },
]

export const feedbacks = [
  {
    id: 12,
    message: "Babe, i saw this prompt and i think we should have a conversation about it.",
    sender: "me"
  },
  {
    id: 1,
    message: "Babe, i saw this prompt and i think we should have a conversation about it.",
    sender: "partner"
  },
]

export const partnerPrompts = [
  {
    id: 1,
    selector: "prompt-001",
    title: "What’s the best way you handle misunderst...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/blueblock1.png'),
    colors: {
      bg: "#EEF6FF",
      title: "#6275B0",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
  {
    id: 1,
    selector: "prompt-002",
    title: "What’s the best way you handle misunderst...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/blueblock2.png'),
    colors: {
      bg: "#EEF6FF",
      title: "#6275B0",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
  {
    id: 1,
    selector: "prompt-003",
    title: "What’s the best way you handle misunderst...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/blueblock1.png'),
    colors: {
      bg: "#EEF6FF",
      title: "#6275B0",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
  {
    id: 1,
    selector: "prompt-004",
    title: "What’s the best way you handle misunderst...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/blueblock2.png'),
    colors: {
      bg: "#EEF6FF",
      title: "#6275B0",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
  {
    id: 1,
    selector: "prompt-005",
    title: "What’s the best way you handle misunderst...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/blueblock1.png'),
    colors: {
      bg: "#EEF6FF",
      title: "#6275B0",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
  {
    id: 1,
    selector: "prompt-006",
    title: "What’s the best way you handle misunderst...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/blueblock2.png'),
    colors: {
      bg: "#EEF6FF",
      title: "#6275B0",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
]

export const parentPrompts = [
  {
    id: 2,
    selector: "prompt-007",
    title: "When it comes to spending time with family...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/pinkblock2.png'),
    colors: {
      bg: "#FFEEFF",
      title: "#B062AD",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
  {
    id: 2,
    selector: "prompt-008",
    title: "What’s your vision for this family?",
    tag: "Open ended reflections",
    image: require('@/assets/icons/pinkblock1.png'),
    colors: {
      bubble: "",
      bg: "#FFEEFF",
      title: "#B062AD",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
  {
    id: 2,
    selector: "prompt-009",
    title: "When it comes to spending time with family...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/pinkblock2.png'),
    colors: {
      bg: "#FFEEFF",
      title: "#B062AD",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
  {
    id: 2,
    selector: "prompt-010",
    title: "What’s your vision for this family?",
    tag: "Open ended reflections",
    image: require('@/assets/icons/pinkblock1.png'),
    colors: {
      bubble: "",
      bg: "#FFEEFF",
      title: "#B062AD",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
  {
    id: 2,
    selector: "prompt-011",
    title: "When it comes to spending time with family...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/pinkblock2.png'),
    colors: {
      bg: "#FFEEFF",
      title: "#B062AD",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
  {
    id: 2,
    selector: "prompt-012",
    title: "What’s your vision for this family?",
    tag: "Open ended reflections",
    image: require('@/assets/icons/pinkblock1.png'),
    colors: {
      bubble: "",
      bg: "#FFEEFF",
      title: "#B062AD",
      tag: "#9CA3AF",
      tagBg: "white"
    },
    chats
  },
]

export const healthPrompts = [
  {
    id: 3,
    selector: "prompt-013",
    title: "How should we prioritize health related que...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/greenblock2.png'),
    colors: {
      bubble: "",
      bg: "#EEFFEE",
      title: "#6FB062",
      tag: "#F9FAFB",
      tagBg: "#98C19E"
    },
    chats
  },
  {
    id: 3,
    selector: "prompt-014",
    title: "Should we go on a fitness journey?",
    tag: "Open ended reflections",
    image: require('@/assets/icons/greenblock1.png'),
    colors: {
      bubble: "",
      bg: "#EEFFEE",
      title: "#6FB062",
      tag: "#F9FAFB",
      tagBg: "#98C19E"
    },
    chats
  },
  {
    id: 3,
    selector: "prompt-015",
    title: "How should we prioritize health related que...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/greenblock2.png'),
    colors: {
      bubble: "",
      bg: "#EEFFEE",
      title: "#6FB062",
      tag: "#F9FAFB",
      tagBg: "#98C19E"
    },
    chats
  },
  {
    id: 3,
    selector: "prompt-016",
    title: "Should we go on a fitness journey?",
    tag: "Open ended reflections",
    image: require('@/assets/icons/greenblock1.png'),
    colors: {
      bubble: "",
      bg: "#EEFFEE",
      title: "#6FB062",
      tag: "#F9FAFB",
      tagBg: "#98C19E"
    },
    chats
  },
  {
    id: 3,
    selector: "prompt-017",
    title: "How should we prioritize health related que...",
    tag: "Open ended reflections",
    image: require('@/assets/icons/greenblock2.png'),
    colors: {
      bubble: "",
      bg: "#EEFFEE",
      title: "#6FB062",
      tag: "#F9FAFB",
      tagBg: "#98C19E"
    },
    chats
  },
  {
    id: 3,
    selector: "prompt-018",
    title: "Should we go on a fitness journey?",
    tag: "Open ended reflections",
    image: require('@/assets/icons/greenblock1.png'),
    colors: {
      bubble: "",
      bg: "#EEFFEE",
      title: "#6FB062",
      tag: "#F9FAFB",
      tagBg: "#98C19E"
    },
    chats
  }
]


type ListItem = {
  id: number;
  type: 'message' | 'tool' | 'prompt';
  title: string;
  subtitle: string;
  timestamp: string;
  unreadCount?: number;
  tag?: string;
  icon: any;
  chats?: any,
  image?: ImageSourcePropType // Replace with require(...) or { uri: '...' }
};

export const LIST_DATA: ListItem[] = [
  {
    id: 1,
    type: 'message',
    title: 'David',
    subtitle: 'Hey Babe, The babysitter will...',
    timestamp: 'Yesterday',
    unreadCount: 3,
    tag: "Messages",
    chats: chats,
    icon: require('@/assets/images/david.png'),
  },
  {
    id: 2,
    type: 'tool',
    title: 'Kids food schedule',
    subtitle: 'Hey Babe, The babysitter will...',
    timestamp: 'Yesterday',
    tag: 'Tools',
    icon: require('@/assets/images/document.png'),
  },
  {
    id: 4,
    type: 'prompt',
    title: 'What’s your favorite thing about Christmas?',
    subtitle: 'You responded',
    timestamp: 'Yesterday',
    tag: 'Prompts',
    icon: require('@/assets/images/orangeblock1.png'),
    chats: chats,
    image: require("@/assets/images/orangeblock.png")
  },
  {
    id: 4,
    type: 'message',
    title: 'David',
    subtitle: 'Hey Babe, The babysitter will...',
    timestamp: 'Yesterday',
    unreadCount: 3,
    tag:"Messages",
    chats: chats,
    icon: require('@/assets/images/david.png'),
  },
  {
    id: 5,
    type: 'tool',
    title: 'Kids food schedule',
    subtitle: 'Hey Babe, The babysitter will...',
    timestamp: 'Yesterday',
    tag: 'Tools',
    icon: require('@/assets/images/document.png'),
  },
  {
    id: 6,
    type: 'message',
    title: 'David',
    subtitle: 'Hey Babe, The babysitter will...',
    timestamp: 'Yesterday',
    unreadCount: 3,
    tag:"Messages",
    chats: chats,
    icon: require('@/assets/images/david.png'),
  },
];


const user = require("@/assets/icons/user.png");
const family = require("@/assets/icons/family.png");
const basic = require("@/assets/icons/basic.png");
const premium = require("@/assets/icons/premium.png");
const invite = require("@/assets/icons/invite.png");
const details = require("@/assets/icons/details.png");
const notification = require("@/assets/icons/notification.png");
const phone = require("@/assets/icons/phone.png");
const feedback = require("@/assets/icons/feedback.png");
const right = require("@/assets/icons/right.png");
const logout = require("@/assets/icons/logout.png");


export const profileData = [
  {
    section: 'Account',
    items: [
      {
        title: 'About you',
        icon: user,
        action: '/profile/about-you',
      },
      {
        title: 'About your family',
        icon: family,
        action: '/profile/about-family',
      },
    ],
  },
  {
    section: 'Subscription',
    items: [
      {
        title: 'ParentCo Basic',
        icon: basic,
        action: '/profile/basic',
      },
      {
        title: 'ParentCo Premium',
        icon: premium,
        action: '/profile/premium',
      },
    ],
  },
  {
    section: 'Members and roles',
    items: [
      {
        title: 'Invite Member',
        icon: invite,
        action: '/profile/invite-family',
      },
      {
        title: 'Members details',
        icon: details,
        action: '/profile/member-details',
      },
    ],
  },
  {
    section: 'Notification',
    items: [
      {
        title: 'Notification preference',
        icon: notification,
        action: '/profile/notification',
      },
    ],
  },
  {
    section: 'Help and support',
    items: [
      {
        title: 'Contact support',
        icon: phone,
        action: '/profile/support',
      },
      {
        title: 'Feedback',
        icon: feedback,
        action: '/profile/feedback',
      },
    ],
  },
  {
    section: 'Sync Calendar',
    icon: right,
    action: 'syncCalendar',
  },
  {
    section: 'Legal',
    // icon: 'note',
    action: 'legal',
  },
  {
    section: 'Logout',
    icon: logout,
    action: 'logout',
  },
  
];


export const FamilySetup = [
  { label: "Grandpa", value: "grandpa" },
  { label: "Grandma", value: "grandma" },
  { label: "Father", value: "father" },
  { label: "Mother", value: "mother" },
  { label: "Other", value: "other" },
];

export const basicFeatures = [
  { id: 1, title: "Access to five prompts and prompt packs" },
  { id: 2, title: "Access to three folder" },
  { id: 3, title: "Access to task manager" },
  { id: 4, title: "Calendar Sync (up to 1)" },
  { id: 5, title: "Access to basic social network (Circles without prompts)" },
  { id: 6, title: "Can invite 2 other members of the household" },
  { id: 7, title: "Access to in-folder personalization" },
  { id: 8, title: "Access to AI Integration (Ask parenting questions and get answers)" }
];

export const premiumFeatures = [
  { id: 1, title: "Access to all prompt packs" },
  { id: 2, title: "Access to journey's" },
  { id: 3, title: "Access to all folders and can create new folders" },
  { id: 4, title: "Access to tak manager" },
  { id: 5, title: "Can create tasks from task manager into folders" },
  { id: 6, title: "Can invite 5 other members of the household" },
  { id: 7, title: "Access to in-folder personalization" },
  { id: 8, title: "Calendar sync (up to 2)" },
  { id: 9, title: "Access to basic AI Integration and AI-infused in prompts" },
  { id: 10, title: "Access to basic social network (Circles without prompts)" },
  { id: 11, title: "Access to form personalized circles with prompt." }
];

export const userProfiles = [
  {
    name: 'Emily Jones',
    email: 'Emilyjones@gmail.com',
    role: 'Mum',
    avatar: require('@/assets/images/emily.png'),
  },
  {
    name: 'David Jones',
    email: 'Emilyjones@gmail.com',
    role: 'Dad',
    avatar: require('@/assets/images/emily.png'),
  },
  {
    name: 'Tony Borch',
    email: 'Emilyjones@gmail.com',
    role: 'Nanny',
    avatar: require('@/assets/images/emily.png'),
  },
  {
    name: 'Nana Fortune',
    email: 'Emilyjones@gmail.com',
    role: 'Guardian',
    avatar: require('@/assets/images/emily.png'),
  },
  {
    name: 'Gideon Jones',
    email: 'Emilyjones@gmail.com',
    role: 'Grandpa',
    avatar: require('@/assets/images/emily.png'),
  },
  {
    name: 'Simeon Jones',
    email: 'Emilyjones@gmail.com',
    role: 'Child',
    avatar: require('@/assets/images/emily.png'),
  },
  {
    name: 'Tim Jones',
    email: 'Emilyjones@gmail.com',
    role: 'Relative',
    avatar: require('@/assets/images/emily.png'),
  },
];

export const notifications = [
  {
    name: 'Jones Emily',
    email: 'Emilyjones@gmail.com',
    message: "Your Partner just responded to your nudge",
    role: 'Mum',
    avatar: require('@/assets/images/emily.png'),
  },
];
