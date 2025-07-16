import { router } from "expo-router";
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

export const tools = [
  {
    title: "Chore Board",
    subtitle: "Plan, assign and track chores",
    backgroundColor: "#EFE2FF",       // light purple
    accentColor: "#8959C6",           // violet
    icon: require("@/assets/images/chores.png"),
    route: "chores/chores-errands", 
  },
  {
    title: "Finance",
    subtitle: "Schedule bills and track your expenses",
    backgroundColor: "#FFECF4",       // light pink
    accentColor: "#FB81B7",           // vibrant pink
    icon: require("@/assets/images/finance.png"),
    route: "", // finance/finance-home
  },
  {
    title: "Baby Prep",
    subtitle: "Prepare your baby, budget, pack and plan",
    backgroundColor: "#FFE2F4",       // blush pink
    accentColor: "#C659B0",           // deep pink
    icon: require("@/assets/images/baby-prep.png"),
    route: "", 
  },
  {
    title: "Family Health",
    subtitle: "Manage meds, appointments and emergency info",
    backgroundColor: "#F1FEEE",       // mint green
    accentColor: "#6FB062",           // green
    icon: require("@/assets/images/health.png"),
    route: "", 
  },
  {
    title: "Kids",
    subtitle: "Manage kids activities in one place",
    backgroundColor: "#FFE5D9",       // soft orange
    accentColor: "#FF681D",           // bright orange
    icon: require("@/assets/images/kids.png"),
    route: "", 
  },
  {
    title: "Travel Planning",
    subtitle: "Manage travel schedules, list and budget",
    backgroundColor: "#EEF2FF",       // light blue
    accentColor: "#668CFF",           // bright blue
    icon: require("@/assets/images/travel.png"),
    route: "", 
  },
  // {
  //   title: "New Folder",
  //   subtitle: "Create new folder",
  //   backgroundColor: "#FFEEFC",       // light blue
  //   accentColor: "#FF0D69",           // bright blue
  //   icon: require("@/assets/images/new-folder.png"),
  //   route: "", 
  // },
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
];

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
];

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
];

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
];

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
];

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

export const FamilySetup = [
  { label: "Partnered", value: "PARTNERED" },
  { label: "Parenting", value: "PARENTING" },
  { label: "Single", value: "SINGLE" },
];

export const NotificationFrequencies = [
  { label: "Daily", value: "DAILY" },
  { label: "Twice weekly", value: "TWICE_WEEKLY" },
  { label: "Weekly", value: "WEEKLY" },
  { label: "Never", value: "NEVER" },
];

export const ageRange = [
  { label: "25-34", value: "25-34" },
  { label: "35-44", value: "35-" },
  { label: "45-54", value: "45-54" },
  { label: "54 and OVER", value: "54 and over" },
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
  { id: 1, title: "Unlimited access to prompt library" },
  { id: 2, title: "Unlimited tools folder + management" },
  { id: 3, title: "Full sync + event creation/editing" },
  { id: 4, title: "Enables calendar sync with google calendar" },
  { id: 5, title: "In app messaging with all household members" },
  { id: 6, title: "Invite up to 6 members per household" },
  { id: 7, title: "Priority support & early feature access" },
  { id: 8, title: "AI assistant enabled (Coming soon)" },
  // { id: 9, title: "Access to basic AI Integration and AI-infused in prompts" },
  // { id: 10, title: "Access to basic social network (Circles without prompts)" },
  // { id: 11, title: "Access to form personalized circles with prompt." }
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

export const countryList = [
  'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola',
  'Antigua and Barbuda', 'Argentina', 'Armenia', 'Australia', 'Austria',
  'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados',
  'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan',
  'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei',
  'Bulgaria', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia',
  'Cameroon', 'Canada', 'Central African Republic', 'Chad', 'Chile',
  'China', 'Colombia', 'Comoros', 'Congo (Congo-Brazzaville)', 'Costa Rica',
  'Croatia', 'Cuba', 'Cyprus', 'Czechia', 'Democratic Republic of the Congo',
  'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador',
  'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia',
  'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France',
  'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana',
  'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau',
  'Guyana', 'Haiti', 'Holy See', 'Honduras', 'Hungary',
  'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq',
  'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan',
  'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kuwait',
  'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho',
  'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg',
  'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali',
  'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico',
  'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro',
  'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru',
  'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger',
  'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman',
  'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea',
  'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal',
  'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis',
  'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino',
  'Sao Tome and Principe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles',
  'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands',
  'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain',
  'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland',
  'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand',
  'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia',
  'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine',
  'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay',
  'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam',
  'Yemen', 'Zambia', 'Zimbabwe'
];

export const countries = [
  { label: 'Afghanistan', value: 'Afghanistan' },
  { label: 'Albania', value: 'Albania' },
  { label: 'Algeria', value: 'Algeria' },
  { label: 'Andorra', value: 'Andorra' },
  { label: 'Angola', value: 'Angola' },
  { label: 'Antigua and Barbuda', value: 'Antigua and Barbuda' },
  { label: 'Argentina', value: 'Argentina' },
  { label: 'Armenia', value: 'Armenia' },
  { label: 'Australia', value: 'Australia' },
  { label: 'Austria', value: 'Austria' },
  { label: 'Azerbaijan', value: 'Azerbaijan' },
  { label: 'Bahamas', value: 'Bahamas' },
  { label: 'Bahrain', value: 'Bahrain' },
  { label: 'Bangladesh', value: 'Bangladesh' },
  { label: 'Barbados', value: 'Barbados' },
  { label: 'Belarus', value: 'Belarus' },
  { label: 'Belgium', value: 'Belgium' },
  { label: 'Belize', value: 'Belize' },
  { label: 'Benin', value: 'Benin' },
  { label: 'Bhutan', value: 'Bhutan' },
  { label: 'Bolivia', value: 'Bolivia' },
  { label: 'Bosnia and Herzegovina', value: 'Bosnia and Herzegovina' },
  { label: 'Botswana', value: 'Botswana' },
  { label: 'Brazil', value: 'Brazil' },
  { label: 'Brunei', value: 'Brunei' },
  { label: 'Bulgaria', value: 'Bulgaria' },
  { label: 'Burkina Faso', value: 'Burkina Faso' },
  { label: 'Burundi', value: 'Burundi' },
  { label: 'Cabo Verde', value: 'Cabo Verde' },
  { label: 'Cambodia', value: 'Cambodia' },
  { label: 'Cameroon', value: 'Cameroon' },
  { label: 'Canada', value: 'Canada' },
  { label: 'Central African Republic', value: 'Central African Republic' },
  { label: 'Chad', value: 'Chad' },
  { label: 'Chile', value: 'Chile' },
  { label: 'China', value: 'China' },
  { label: 'Colombia', value: 'Colombia' },
  { label: 'Comoros', value: 'Comoros' },
  { label: 'Congo (Congo-Brazzaville)', value: 'Congo (Congo-Brazzaville)' },
  { label: 'Costa Rica', value: 'Costa Rica' },
  { label: 'Croatia', value: 'Croatia' },
  { label: 'Cuba', value: 'Cuba' },
  { label: 'Cyprus', value: 'Cyprus' },
  { label: 'Czechia', value: 'Czechia' },
  { label: 'Democratic Republic of the Congo', value: 'Democratic Republic of the Congo' },
  { label: 'Denmark', value: 'Denmark' },
  { label: 'Djibouti', value: 'Djibouti' },
  { label: 'Dominica', value: 'Dominica' },
  { label: 'Dominican Republic', value: 'Dominican Republic' },
  { label: 'Ecuador', value: 'Ecuador' },
  { label: 'Egypt', value: 'Egypt' },
  { label: 'El Salvador', value: 'El Salvador' },
  { label: 'Equatorial Guinea', value: 'Equatorial Guinea' },
  { label: 'Eritrea', value: 'Eritrea' },
  { label: 'Estonia', value: 'Estonia' },
  { label: 'Eswatini', value: 'Eswatini' },
  { label: 'Ethiopia', value: 'Ethiopia' },
  { label: 'Fiji', value: 'Fiji' },
  { label: 'Finland', value: 'Finland' },
  { label: 'France', value: 'France' },
  { label: 'Gabon', value: 'Gabon' },
  { label: 'Gambia', value: 'Gambia' },
  { label: 'Georgia', value: 'Georgia' },
  { label: 'Germany', value: 'Germany' },
  { label: 'Ghana', value: 'Ghana' },
  { label: 'Greece', value: 'Greece' },
  { label: 'Grenada', value: 'Grenada' },
  { label: 'Guatemala', value: 'Guatemala' },
  { label: 'Guinea', value: 'Guinea' },
  { label: 'Guinea-Bissau', value: 'Guinea-Bissau' },
  { label: 'Guyana', value: 'Guyana' },
  { label: 'Haiti', value: 'Haiti' },
  { label: 'Holy See', value: 'Holy See' },
  { label: 'Honduras', value: 'Honduras' },
  { label: 'Hungary', value: 'Hungary' },
  { label: 'Iceland', value: 'Iceland' },
  { label: 'India', value: 'India' },
  { label: 'Indonesia', value: 'Indonesia' },
  { label: 'Iran', value: 'Iran' },
  { label: 'Iraq', value: 'Iraq' },
  { label: 'Ireland', value: 'Ireland' },
  { label: 'Israel', value: 'Israel' },
  { label: 'Italy', value: 'Italy' },
  { label: 'Jamaica', value: 'Jamaica' },
  { label: 'Japan', value: 'Japan' },
  { label: 'Jordan', value: 'Jordan' },
  { label: 'Kazakhstan', value: 'Kazakhstan' },
  { label: 'Kenya', value: 'Kenya' },
  { label: 'Kiribati', value: 'Kiribati' },
  { label: 'Kuwait', value: 'Kuwait' },
  { label: 'Kyrgyzstan', value: 'Kyrgyzstan' },
  { label: 'Laos', value: 'Laos' },
  { label: 'Latvia', value: 'Latvia' },
  { label: 'Lebanon', value: 'Lebanon' },
  { label: 'Lesotho', value: 'Lesotho' },
  { label: 'Liberia', value: 'Liberia' },
  { label: 'Libya', value: 'Libya' },
  { label: 'Liechtenstein', value: 'Liechtenstein' },
  { label: 'Lithuania', value: 'Lithuania' },
  { label: 'Luxembourg', value: 'Luxembourg' },
  { label: 'Madagascar', value: 'Madagascar' },
  { label: 'Malawi', value: 'Malawi' },
  { label: 'Malaysia', value: 'Malaysia' },
  { label: 'Maldives', value: 'Maldives' },
  { label: 'Mali', value: 'Mali' },
  { label: 'Malta', value: 'Malta' },
  { label: 'Marshall Islands', value: 'Marshall Islands' },
  { label: 'Mauritania', value: 'Mauritania' },
  { label: 'Mauritius', value: 'Mauritius' },
  { label: 'Mexico', value: 'Mexico' },
  { label: 'Micronesia', value: 'Micronesia' },
  { label: 'Moldova', value: 'Moldova' },
  { label: 'Monaco', value: 'Monaco' },
  { label: 'Mongolia', value: 'Mongolia' },
  { label: 'Montenegro', value: 'Montenegro' },
  { label: 'Morocco', value: 'Morocco' },
  { label: 'Mozambique', value: 'Mozambique' },
  { label: 'Myanmar', value: 'Myanmar' },
  { label: 'Namibia', value: 'Namibia' },
  { label: 'Nauru', value: 'Nauru' },
  { label: 'Nepal', value: 'Nepal' },
  { label: 'Netherlands', value: 'Netherlands' },
  { label: 'New Zealand', value: 'New Zealand' },
  { label: 'Nicaragua', value: 'Nicaragua' },
  { label: 'Niger', value: 'Niger' },
  { label: 'Nigeria', value: 'Nigeria' },
  { label: 'North Korea', value: 'North Korea' },
  { label: 'North Macedonia', value: 'North Macedonia' },
  { label: 'Norway', value: 'Norway' },
  { label: 'Oman', value: 'Oman' },
  { label: 'Pakistan', value: 'Pakistan' },
  { label: 'Palau', value: 'Palau' },
  { label: 'Palestine', value: 'Palestine' },
  { label: 'Panama', value: 'Panama' },
  { label: 'Papua New Guinea', value: 'Papua New Guinea' },
  { label: 'Paraguay', value: 'Paraguay' },
  { label: 'Peru', value: 'Peru' },
  { label: 'Philippines', value: 'Philippines' },
  { label: 'Poland', value: 'Poland' },
  { label: 'Portugal', value: 'Portugal' },
  { label: 'Qatar', value: 'Qatar' },
  { label: 'Romania', value: 'Romania' },
  { label: 'Russia', value: 'Russia' },
  { label: 'Rwanda', value: 'Rwanda' },
  { label: 'Saint Kitts and Nevis', value: 'Saint Kitts and Nevis' },
  { label: 'Saint Lucia', value: 'Saint Lucia' },
  { label: 'Saint Vincent and the Grenadines', value: 'Saint Vincent and the Grenadines' },
  { label: 'Samoa', value: 'Samoa' },
  { label: 'San Marino', value: 'San Marino' },
  { label: 'Sao Tome and Principe', value: 'Sao Tome and Principe' },
  { label: 'Saudi Arabia', value: 'Saudi Arabia' },
  { label: 'Senegal', value: 'Senegal' },
  { label: 'Serbia', value: 'Serbia' },
  { label: 'Seychelles', value: 'Seychelles' },
  { label: 'Sierra Leone', value: 'Sierra Leone' },
  { label: 'Singapore', value: 'Singapore' },
  { label: 'Slovakia', value: 'Slovakia' },
  { label: 'Slovenia', value: 'Slovenia' },
  { label: 'Solomon Islands', value: 'Solomon Islands' },
  { label: 'Somalia', value: 'Somalia' },
  { label: 'South Africa', value: 'South Africa' },
  { label: 'South Korea', value: 'South Korea' },
  { label: 'South Sudan', value: 'South Sudan' },
  { label: 'Spain', value: 'Spain' },
  { label: 'Sri Lanka', value: 'Sri Lanka' },
  { label: 'Sudan', value: 'Sudan' },
  { label: 'Suriname', value: 'Suriname' },
  { label: 'Sweden', value: 'Sweden' },
  { label: 'Switzerland', value: 'Switzerland' },
  { label: 'Syria', value: 'Syria' },
  { label: 'Taiwan', value: 'Taiwan' },
  { label: 'Tajikistan', value: 'Tajikistan' },
  { label: 'Tanzania', value: 'Tanzania' },
  { label: 'Thailand', value: 'Thailand' },
  { label: 'Timor-Leste', value: 'Timor-Leste' },
  { label: 'Togo', value: 'Togo' },
  { label: 'Tonga', value: 'Tonga' },
  { label: 'Trinidad and Tobago', value: 'Trinidad and Tobago' },
  { label: 'Tunisia', value: 'Tunisia' },
  { label: 'Turkey', value: 'Turkey' },
  { label: 'Turkmenistan', value: 'Turkmenistan' },
  { label: 'Tuvalu', value: 'Tuvalu' },
  { label: 'Uganda', value: 'Uganda' },
  { label: 'Ukraine', value: 'Ukraine' },
  { label: 'United Arab Emirates', value: 'United Arab Emirates' },
  { label: 'United Kingdom', value: 'United Kingdom' },
  { label: 'United States', value: 'United States' },
  { label: 'Uruguay', value: 'Uruguay' },
  { label: 'Uzbekistan', value: 'Uzbekistan' },
  { label: 'Vanuatu', value: 'Vanuatu' },
  { label: 'Vatican City', value: 'Vatican City' },
  { label: 'Venezuela', value: 'Venezuela' },
  { label: 'Vietnam', value: 'Vietnam' },
  { label: 'Yemen', value: 'Yemen' },
  { label: 'Zambia', value: 'Zambia' },
  { label: 'Zimbabwe', value: 'Zimbabwe' },
];

export const financeList = [
  {
    title: "Budget Planner",
    icon: require("@/assets/icons/budget.png"),
    backgroundColor: "#FFEFF8",
    iconBackground: "#FFFFFF",
    color: "#E0479E",
    route: "finance/budget-planner"
  },
  {
    title: "Bill payment schedule",
    icon: require("@/assets/icons/bills.png"),
    backgroundColor: "#FFEFF8",
    iconBackground: "#FFFFFF",
    color: "#E0479E",
    route: "finance/bill-payment-schedule"
  },
  {
    title: "Travel Budget table",
    icon: require("@/assets/icons/travel-planner.png"),
    backgroundColor: "#FFEFF8",
    iconBackground: "#FFFFFF",
    color: "#E0479E",
    route: "finance/travel-budget"
  },
  {
    title: "Kids budget tracker",
    icon: require("@/assets/icons/kids-budget.png"),
    backgroundColor: "#FFEFF8",
    iconBackground: "#FFFFFF",
    color: "#E0479E",
    route: "finance/kids-budget-tracker"
  },
  {
    title: "Notes",
    icon: require("@/assets/icons/notes.png"),
    backgroundColor: "#FFEFF8",
    iconBackground: "#FFFFFF",
    color: "#E0479E",
    route: "finance/notes"
  }
];


export const chores = [
  {
    title: "Chores schedule",
    icon: require("@/assets/icons/calendar.png"),
    backgroundColor: "#F5EDFF",
    iconBackground: "#FFFFFF",
    color: "#8D3FCF",
    route: "chores/chores-schedule",
    type: "CHORES"
  },
  {
    title: "Shopping list",
    icon: require("@/assets/icons/shop-list.png"),
    backgroundColor: "#F5EDFF",
    iconBackground: "#FFFFFF",
    color: "#8D3FCF",
    route: "chores/shopping-list",
    type: "SHOPPING_LIST"
  },
  {
    title: "Meal planning board",
    icon: require("@/assets/icons/meal-plan.png"),
    backgroundColor: "#F5EDFF",
    iconBackground: "#FFFFFF",
    color: "#8D3FCF",
    route: "chores/meal-board",
    type: "MEAL_BOARD"
    // route: "chores/meal-planning"
    // type: "CHORES/SHOPPING_LIST/MEAL_BOARD/STOCKUP_LIST/NOTES"
  },
  {
    title: "Home stock up list",
    icon: require("@/assets/icons/notes.png"),
    backgroundColor: "#F5EDFF",
    iconBackground: "#FFFFFF",
    color: "#8D3FCF",
    route: "chores/home-stock",
    type: "STOCKUP_LIST"
  },
  {
    title: "Notes",
    icon: require("@/assets/icons/notes.png"),
    backgroundColor: "#F5EDFF",
    iconBackground: "#FFFFFF",
    color: "#8D3FCF",
    route: "chores/notes",
    type: "NOTES"
  },
];

const vegetables = [
  {
    name: "Celery",
    isDone: false
  },
  {
    name: "Carrot",
    isDone: true,
  },
  {
    name: "Kale",
    isDone: false
  },
  {
    name: "Cucumber",
    isDone: true
  },
];

const clothes = [
  {
    name: "Panties for Tom",
    isDone: false
  },
  {
    name: "Sleep shorts",
    isDone: true,
  },
  {
    name: "Singlets",
    isDone: false
  },
  {
    name: "Shorts",
    isDone: true
  },
];

export const shopList = [
  {
    category: 'Food',
    subCategories: {
      title: "Vegetables",
      items: vegetables
    }
  },
  {
    category: 'Clothing',
    subCategories: {
      title: "Underwears",
      items: clothes
    }
  },
];

export const categories = [
  { label: "Food", value: "food" },
  { label: "Household essentials", value: "household essentials" },
  { label: "Personal care", value: "personal care" },
  { label: "Baby & Kids", value: "baby & kids" },
  { label: "Clothing", value: "clothing" },
  { label: "Pet", value: "pet" }
];

export const subcategories = [
  { label: "Fresh Produce", value: "fresh produce" },
  { label: "Meat & Seafood", value: "meat & seafood" },
  { label: "Dairy & Egg", value: "dairy & egg" },
  { label: "Pantry Staples", value: "pantry staples" },
  { label: "Frozen food", value: "frozen food" },
  { label: "Snacks & Treats", value: "snacks & treats" },
  { label: "Breakfast item", value: "breakfast item" },
  { label: "Beverages", value: "beverages" }
];

export const stockCount = [
  { label: "Total stock", count: 0},
  { label: "Low stock", count: 0},
  { label: "Out of stock", count: 0},
];

export const cateoryOptions = [
  { label: "Breakfast", value: "BREAKFAST"},
  { label: "Lunch", value: "LUNCH"},
  { label: "Dinner", value: "DINNER"},
  { label: "Snacks", value: "SNACKS"},
];

export const weekDays = [
  { label: "Monday", value: "MON"},
  { label: "Tuesday", value: "TUE"},
  { label: "Wednesday", value: "WED"},
  { label: "Thursday", value: "THUR"},
  { label: "Friday", value: "FRI"},
  { label: "Saturday", value: "SAT"},
  { label: "Sunday", value: "SUN"},
];

export const metricUnits = [
  { label: "Liter", value: "Liter" },
  { label: "KG", value: "KG" },
  { label: "Gram", value: "Gram" },
  { label: "Bag", value: "Bag" },
  { label: "Bottle", value: "Bottle" },
  { label: "Pieces", value: "Pieces" },
  { label: "Tuber", value: "Tuber" },
  { label: "Pack", value: "Pack" },
];

export const calendarTasks = [
  {id: 1, type: "CHORE", description: "Doctor's Appointment", start:"10:00am", end:"12:00pm"},
  {id: 2, type: "FINANCE", description: "Pay School Fees", start:"10:00am", end:"12:00pm"},
  {id: 3, type: "BABY_PREP", description: "Baby J's Diaper restock", start:"10:00am", end:"12:00pm"},
  {id: 4, type: "FAMILY_HEALTH", description: "Gym tutor meeting", start:"10:00am", end:"12:00pm"},
  {id: 5, type: "KIDS", description: "Baby J's Play date", start:"10:00am", end:"12:00pm"},
  {id: 6, type: "TRAVEL_PLANNING", description: "Choose Accommodation for summer trip", start:"10:00am", end:"12:00pm"},
  {id: 7, type: "KIDS", description: "Baby J's Play date", start:"10:00am", end:"12:00pm"},
]

const chore = require('@/assets/icons/create-chore.png')
const prompt = require('@/assets/icons/start-chat.png')
const note = require('@/assets/icons/add-note.png')
const event = require('@/assets/icons/create-event.png')
const family = require('@/assets/icons/invite-family.png')

export const quickActions = [
  {
    title: "Create a chore",
    icon: chore, // e.g. from MaterialCommunityIcons
    route: "/chores",
  },
  {
    title: "Start a prompt",
    icon: prompt,
    route: "/(dashboard)/prompt",
  },
  // {
  //   title: "Add a note",
  //   icon: note,
  //   route: "/notes/add",
  // },
  // {
  //   title: "Create an event",
  //   icon: event,
  //   route: "/events/create",
  // },
  {
    title: "Invite family member",
    icon: family,
    route: "/profile/invite-family",
  },
];
