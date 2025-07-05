/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    primary: '#FF5400',
    primary50: "#FEF4EF",
    primaryLight: "#FFD4BE",
    background: '#fff',
    foreground: "#000",
    text: "#7A7A7A",
    textLight : "#6B7280",
    textLighter : "#98A2B3",
    labelText: "#111827",
    tint: tintColorLight,
    borderGray: "#9CA3AF", 
    borderGrayLight: "#E5E7EB", 
    borderGrayLighter: "#EEEEEF",
    grayUnfocused: "#9CA3AF",
    bgCheck: "#D1D5DB",
    borderCheck: "#F9FAFB",
    softGray: "#F0F2F5",
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected:tintColorLight,

    emptyHeader: "#4C4C4C",
    emptySubheader: "#BCBCBC",
    
    // PASTEL =========================
    tools100: "#F9F5FF",
    chorePurple: "#8959C6",
    purpleLight: "#F0E5FF",
    purpleLight1: "#D8B9FF",
    purpleLight2: "#EFE2FF",
    purpleLight3: "#EDDEFF",
    purpleLight4: "#EEE3FB",
    purpleLight5: "#CDB8E8",
    purpleLight6: "#9747FF",
    border50: "#F8F8F9",
    financePrimary: "#C95A89",
    financeLight: "#FFF6FA",


    
    // STATES =========================
    delivered: "#70CE5D",
    pending: "#FBBB00",
    failed: "#DA1216",



    //  NEUTRAL =======================
    neutral50: "#F9FAFB",
    neutral100: "#F3F4F6",
    neutral200: "#F9FAFB",
    neutral300: "#D1D5DB",
    neutral400: "#9CA3AF",
    neutral500: "#6B7280",
    neutral600: "#4B5563",
    neutral700: "#374151",
    
    
    
    // DASHBOARD=======================
    dashHead: "#1F2937",
    purpleTag: "#BB91F3",
    purple: "#8959C6",
    notification: "#DC2626",
    chatDay: "#D1D5DB",
    profileTitle: "#4B5563",
    profileBorder: "#F3F4F6",
    profileBg: "#F9FAFB",
    searchBg: "#F3F3F3"
  },
  dark: {
    primary: '#FF5400',
    background: '#fff',
    text: "#7A7A7A",
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
};


export const chatThemes = [
  {
    primary: "#8959C6",
    icon: "#ffffff",
    emoji: "#9747FF",
    bubble: "#E0CCFA",
    bubbleText: "#111827",
    placeholder: "#9CA3AF",
    inputBg: "#F9FAFB",
    inputBorder: "#E5E7EB",
    avatarBg: "#D1D5DB",
    sendButton: "#8959C6"
  },
  {
    primary: "#EEF6FF",
    icon: "#6275B0",
    emoji: "#6275B0",
    bubble: "#EEF6FF",
    bubbleText: "#111827",
    placeholder: "#9CA3AF",
    inputBg: "#F9FAFB",
    inputBorder: "#E5E7EB",
    avatarBg: "#D1D5DB",
    sendButton: "#6275B0"
  },
  {
    primary: "#FFEEFF",
    icon: "#B062AD",
    emoji: "#B062AD",
    bubble: "#FFEEFF",
    bubbleText: "#111827",
    placeholder: "#9CA3AF",
    inputBg: "#F9FAFB",
    inputBorder: "#E5E7EB",
    avatarBg: "#D1D5DB",
    sendButton: "#B062AD"
  },
  {
    primary: "#EEFFEE",
    icon: "#6FB062",
    emoji: "#6FB062",
    bubble: "#EEFFEE",
    bubbleText: "#111827",
    placeholder: "#9CA3AF",
    inputBg: "#F9FAFB",
    inputBorder: "#E5E7EB",
    avatarBg: "#D1D5DB",
    sendButton: "#6FB062"
  },
  {
    primary: "#FEF4EF",
    icon: "#FF5400",
    emoji: "#FF5400",
    bubble: "#FEF4EF",
    bubbleText: "#111827",
    placeholder: "#9CA3AF",
    inputBg: "#F9FAFB",
    inputBorder: "#E5E7EB",
    avatarBg: "#D1D5DB",
    sendButton: "#FF5400"
  },
]


// export const chatThemes = {
//   prompt: {
//     primary: "#8959C6",
//     icon: "#ffffff",
//     emoji: "#9747FF",
//     bubble: "#E0CCFA",
//     bubbleText: "#111827",
//     placeholder: "#9CA3AF",
//     inputBg: "#F9FAFB",
//     inputBorder: "#E5E7EB",
//     avatarBg: "#D1D5DB",
//     sendButton: "#8959C6"
//   },
//   partner: {
//     primary: "#EEF6FF",
//     icon: "#6275B0",
//     emoji: "#6275B0",
//     bubble: "#EEF6FF",
//     bubbleText: "#111827",
//     placeholder: "#9CA3AF",
//     inputBg: "#F9FAFB",
//     inputBorder: "#E5E7EB",
//     avatarBg: "#D1D5DB",
//     sendButton: "#6275B0"
//   },
//   parent: {
//     primary: "#FFEEFF",
//     icon: "#B062AD",
//     emoji: "#B062AD",
//     bubble: "##FFEEFF",
//     bubbleText: "#111827",
//     placeholder: "#9CA3AF",
//     inputBg: "#F9FAFB",
//     inputBorder: "#E5E7EB",
//     avatarBg: "#D1D5DB",
//     sendButton: "#B062AD"
//   },
//   health: {
//     primary: "#EEFFEE",
//     icon: "#6FB062",
//     emoji: "#6FB062",
//     bubble: "#EEFFEE",
//     bubbleText: "#111827",
//     placeholder: "#9CA3AF",
//     inputBg: "#F9FAFB",
//     inputBorder: "#E5E7EB",
//     avatarBg: "#D1D5DB",
//     sendButton: "#6FB062"
//   },
// }