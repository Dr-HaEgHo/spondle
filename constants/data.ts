import { ImageSourcePropType } from "react-native";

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
  { label: "Grandpa", value: "grnadpa" },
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
      { uri: "https://s3-alpha-sig.figma.com/img/0c26/d887/ed060b47018885c4c6847048f8a83758?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=XXrMASJZn-~6oZ3gcuDRqMRGXOyyC3Pwt3VkKC87b5d9h79PafxpWaoUYyToXsnoLc3beNOUmGV4X4xFSnFsjdUgIhMSwIG~Tg~Kvgy02uqYbxSUwi78Jfu5M1TYxhvJcVjAZXx4AJEa9GzcjYHWq~sDMqvH2hN4TNduUNl1EhGSeCQyUeuH~uZLd5T-EeC1iNYPWGxP7pEGKiFucI8Dw3EwERpr-dyCO9DWGl-D2YtIt9N-YT81LTgn4xJTq5J8FIyRVKtimkeI3qsnhwV3Ou1FUdPg6BlzWC0P0UCj7Mu0bxuUEHdvalF2qchewQjZx06PciddspXyKnSqJruqRg__" },
      { uri: "https://s3-alpha-sig.figma.com/img/ba88/eb7b/4357ccf260ffcb69e9a74820541e8969?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=swWS4~hdzhVsLuef56P17h0abiV1UOTejo7I5U9WP-Gfs5LUbIS5A437g6kCCYjP0~7XqxBtMDOyQ~jgj8FfeRuGLfUo~D0L1Iq5GHlDu2tu8lz5JuEose2-itIoQT77d2uRWI9nB1KNR26X02f8iSa3PaJJwQfckiVe7ox0z0RR7CsHPSespY2XSAUxPxNwfmoIf4YxkFbllm1lhH32Cel-5HmnXgjtIN~-BBeAxuX7OIuy2cWVtwupT2YMOOE4YpCsly36z1z3EZAOHvVPTdlgdjRjxctbRu1XKLZXcEOP3YqC5HDojmAtlZhcCwt4~Ih~eyTmkCCEAvQ12CM7xg__" },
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
      { uri: "https://s3-alpha-sig.figma.com/img/0c26/d887/ed060b47018885c4c6847048f8a83758?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=XXrMASJZn-~6oZ3gcuDRqMRGXOyyC3Pwt3VkKC87b5d9h79PafxpWaoUYyToXsnoLc3beNOUmGV4X4xFSnFsjdUgIhMSwIG~Tg~Kvgy02uqYbxSUwi78Jfu5M1TYxhvJcVjAZXx4AJEa9GzcjYHWq~sDMqvH2hN4TNduUNl1EhGSeCQyUeuH~uZLd5T-EeC1iNYPWGxP7pEGKiFucI8Dw3EwERpr-dyCO9DWGl-D2YtIt9N-YT81LTgn4xJTq5J8FIyRVKtimkeI3qsnhwV3Ou1FUdPg6BlzWC0P0UCj7Mu0bxuUEHdvalF2qchewQjZx06PciddspXyKnSqJruqRg__" },
      { uri: "https://s3-alpha-sig.figma.com/img/ba88/eb7b/4357ccf260ffcb69e9a74820541e8969?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=swWS4~hdzhVsLuef56P17h0abiV1UOTejo7I5U9WP-Gfs5LUbIS5A437g6kCCYjP0~7XqxBtMDOyQ~jgj8FfeRuGLfUo~D0L1Iq5GHlDu2tu8lz5JuEose2-itIoQT77d2uRWI9nB1KNR26X02f8iSa3PaJJwQfckiVe7ox0z0RR7CsHPSespY2XSAUxPxNwfmoIf4YxkFbllm1lhH32Cel-5HmnXgjtIN~-BBeAxuX7OIuy2cWVtwupT2YMOOE4YpCsly36z1z3EZAOHvVPTdlgdjRjxctbRu1XKLZXcEOP3YqC5HDojmAtlZhcCwt4~Ih~eyTmkCCEAvQ12CM7xg__" },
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
      { uri: "https://s3-alpha-sig.figma.com/img/0c26/d887/ed060b47018885c4c6847048f8a83758?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=XXrMASJZn-~6oZ3gcuDRqMRGXOyyC3Pwt3VkKC87b5d9h79PafxpWaoUYyToXsnoLc3beNOUmGV4X4xFSnFsjdUgIhMSwIG~Tg~Kvgy02uqYbxSUwi78Jfu5M1TYxhvJcVjAZXx4AJEa9GzcjYHWq~sDMqvH2hN4TNduUNl1EhGSeCQyUeuH~uZLd5T-EeC1iNYPWGxP7pEGKiFucI8Dw3EwERpr-dyCO9DWGl-D2YtIt9N-YT81LTgn4xJTq5J8FIyRVKtimkeI3qsnhwV3Ou1FUdPg6BlzWC0P0UCj7Mu0bxuUEHdvalF2qchewQjZx06PciddspXyKnSqJruqRg__" },
      { uri: "https://s3-alpha-sig.figma.com/img/ba88/eb7b/4357ccf260ffcb69e9a74820541e8969?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=swWS4~hdzhVsLuef56P17h0abiV1UOTejo7I5U9WP-Gfs5LUbIS5A437g6kCCYjP0~7XqxBtMDOyQ~jgj8FfeRuGLfUo~D0L1Iq5GHlDu2tu8lz5JuEose2-itIoQT77d2uRWI9nB1KNR26X02f8iSa3PaJJwQfckiVe7ox0z0RR7CsHPSespY2XSAUxPxNwfmoIf4YxkFbllm1lhH32Cel-5HmnXgjtIN~-BBeAxuX7OIuy2cWVtwupT2YMOOE4YpCsly36z1z3EZAOHvVPTdlgdjRjxctbRu1XKLZXcEOP3YqC5HDojmAtlZhcCwt4~Ih~eyTmkCCEAvQ12CM7xg__" },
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
      { uri: "https://s3-alpha-sig.figma.com/img/0c26/d887/ed060b47018885c4c6847048f8a83758?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=XXrMASJZn-~6oZ3gcuDRqMRGXOyyC3Pwt3VkKC87b5d9h79PafxpWaoUYyToXsnoLc3beNOUmGV4X4xFSnFsjdUgIhMSwIG~Tg~Kvgy02uqYbxSUwi78Jfu5M1TYxhvJcVjAZXx4AJEa9GzcjYHWq~sDMqvH2hN4TNduUNl1EhGSeCQyUeuH~uZLd5T-EeC1iNYPWGxP7pEGKiFucI8Dw3EwERpr-dyCO9DWGl-D2YtIt9N-YT81LTgn4xJTq5J8FIyRVKtimkeI3qsnhwV3Ou1FUdPg6BlzWC0P0UCj7Mu0bxuUEHdvalF2qchewQjZx06PciddspXyKnSqJruqRg__" },
      { uri: "https://s3-alpha-sig.figma.com/img/ba88/eb7b/4357ccf260ffcb69e9a74820541e8969?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=swWS4~hdzhVsLuef56P17h0abiV1UOTejo7I5U9WP-Gfs5LUbIS5A437g6kCCYjP0~7XqxBtMDOyQ~jgj8FfeRuGLfUo~D0L1Iq5GHlDu2tu8lz5JuEose2-itIoQT77d2uRWI9nB1KNR26X02f8iSa3PaJJwQfckiVe7ox0z0RR7CsHPSespY2XSAUxPxNwfmoIf4YxkFbllm1lhH32Cel-5HmnXgjtIN~-BBeAxuX7OIuy2cWVtwupT2YMOOE4YpCsly36z1z3EZAOHvVPTdlgdjRjxctbRu1XKLZXcEOP3YqC5HDojmAtlZhcCwt4~Ih~eyTmkCCEAvQ12CM7xg__" },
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
      { uri: "https://s3-alpha-sig.figma.com/img/0c26/d887/ed060b47018885c4c6847048f8a83758?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=XXrMASJZn-~6oZ3gcuDRqMRGXOyyC3Pwt3VkKC87b5d9h79PafxpWaoUYyToXsnoLc3beNOUmGV4X4xFSnFsjdUgIhMSwIG~Tg~Kvgy02uqYbxSUwi78Jfu5M1TYxhvJcVjAZXx4AJEa9GzcjYHWq~sDMqvH2hN4TNduUNl1EhGSeCQyUeuH~uZLd5T-EeC1iNYPWGxP7pEGKiFucI8Dw3EwERpr-dyCO9DWGl-D2YtIt9N-YT81LTgn4xJTq5J8FIyRVKtimkeI3qsnhwV3Ou1FUdPg6BlzWC0P0UCj7Mu0bxuUEHdvalF2qchewQjZx06PciddspXyKnSqJruqRg__" },
      { uri: "https://s3-alpha-sig.figma.com/img/ba88/eb7b/4357ccf260ffcb69e9a74820541e8969?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=swWS4~hdzhVsLuef56P17h0abiV1UOTejo7I5U9WP-Gfs5LUbIS5A437g6kCCYjP0~7XqxBtMDOyQ~jgj8FfeRuGLfUo~D0L1Iq5GHlDu2tu8lz5JuEose2-itIoQT77d2uRWI9nB1KNR26X02f8iSa3PaJJwQfckiVe7ox0z0RR7CsHPSespY2XSAUxPxNwfmoIf4YxkFbllm1lhH32Cel-5HmnXgjtIN~-BBeAxuX7OIuy2cWVtwupT2YMOOE4YpCsly36z1z3EZAOHvVPTdlgdjRjxctbRu1XKLZXcEOP3YqC5HDojmAtlZhcCwt4~Ih~eyTmkCCEAvQ12CM7xg__" },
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
      { uri: "https://s3-alpha-sig.figma.com/img/0c26/d887/ed060b47018885c4c6847048f8a83758?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=XXrMASJZn-~6oZ3gcuDRqMRGXOyyC3Pwt3VkKC87b5d9h79PafxpWaoUYyToXsnoLc3beNOUmGV4X4xFSnFsjdUgIhMSwIG~Tg~Kvgy02uqYbxSUwi78Jfu5M1TYxhvJcVjAZXx4AJEa9GzcjYHWq~sDMqvH2hN4TNduUNl1EhGSeCQyUeuH~uZLd5T-EeC1iNYPWGxP7pEGKiFucI8Dw3EwERpr-dyCO9DWGl-D2YtIt9N-YT81LTgn4xJTq5J8FIyRVKtimkeI3qsnhwV3Ou1FUdPg6BlzWC0P0UCj7Mu0bxuUEHdvalF2qchewQjZx06PciddspXyKnSqJruqRg__" },
      { uri: "https://s3-alpha-sig.figma.com/img/ba88/eb7b/4357ccf260ffcb69e9a74820541e8969?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=swWS4~hdzhVsLuef56P17h0abiV1UOTejo7I5U9WP-Gfs5LUbIS5A437g6kCCYjP0~7XqxBtMDOyQ~jgj8FfeRuGLfUo~D0L1Iq5GHlDu2tu8lz5JuEose2-itIoQT77d2uRWI9nB1KNR26X02f8iSa3PaJJwQfckiVe7ox0z0RR7CsHPSespY2XSAUxPxNwfmoIf4YxkFbllm1lhH32Cel-5HmnXgjtIN~-BBeAxuX7OIuy2cWVtwupT2YMOOE4YpCsly36z1z3EZAOHvVPTdlgdjRjxctbRu1XKLZXcEOP3YqC5HDojmAtlZhcCwt4~Ih~eyTmkCCEAvQ12CM7xg__" },
    ],
  },
  
];

export const chats = [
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
