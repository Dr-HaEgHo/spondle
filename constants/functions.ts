export const removeIdIfExists = (
  selectedInputs: string[],
  id: string
): string[] => {
  return selectedInputs.includes(id)
    ? selectedInputs.filter((item) => item !== id)
    : selectedInputs;
};

export const addIdIfExists = (
  selectedInputs: string[],
  id: string
): string[] => {
  let newArr: any[];
  selectedInputs.includes(id)
    ? (newArr = [...selectedInputs, id])
    : (newArr = selectedInputs);

  return newArr;
};

export function replaceAndWithAmpersand(str: string) {
  return str.replace(/\band\b/gi, "&");
}

export function combineDateTime(date: Date, time: Date): Date {
  const combined = new Date(`${date}T${time}`);
  return combined;
}

// utils/debounce.ts
export function debounce<F extends (...args: any[]) => void>(
  func: F,
  delay: number
): F {
  let timeoutId: ReturnType<typeof setTimeout>;

  return function (...args: Parameters<F>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  } as F;
}

export function groupByDate(items: any[]) {
  return items.reduce((acc, item) => {
    const date = new Date(item.createdAt).toISOString().split("T")[0]; // "YYYY-MM-DD"
    console.log("dateyyyy::::", date);
    if (!acc[date]) acc[date] = [];
    acc[date].push(item);
    return acc;
  });
}

export const formatDate = (date: Date): string => {
  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "long" }); // e.g., "April"
  const year = date.getFullYear();

  // Get ordinal suffix
  const getOrdinal = (n: number): string => {
    if (n > 3 && n < 21) return "th";
    switch (n % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return `${day}${getOrdinal(day)} ${month}, ${year}`;
};

export const formatMonth = (date: Date): string => {
  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "long" }); // e.g., "April"
  const year = date.getFullYear();

  // Get ordinal suffix
  const getOrdinal = (n: number): string => {
    if (n > 3 && n < 21) return "th";
    switch (n % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return `${month}, ${year}`;
};

export const formatTime = (date: Date): string => {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? "pm" : "am";

  hours = hours % 12 || 12; // Convert 0 to 12 for 12 AM

  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;

  return `${hours}:${formattedMinutes}${ampm}`;
};

export const formatDateCons = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const formatDateCal = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, "0");

  return `${month}-${year}`;
};

export const formatTimeCons = (date: Date): string => {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${hours}:${minutes}:${seconds}`;
};

export const convertToISO = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toISOString();
};

export function consolidateTimestamp(dateStr: string, timeStr: string) {
  const combined = new Date(`${dateStr}T${timeStr}`);
  return combined;
}

type MealEntry = {
  category: string; // "BREAKFAST", "LUNCH", or "DINNER"
  createdAt: string;
  familyId: string;
  folderId: string;
  id: string;
  link: string;
  name: string;
  weekDay: string; // e.g., "MON"
};

export type MappedMeals = {
  [day: string]: {
    [meal: string]: {
      text: string;
      link: string;
    };
  };
};

export const mapMeals = (data: MealEntry[]): MappedMeals => {
  const daysMap: Record<string, string> = {
    MON: "Mon",
    TUE: "Tues",
    WED: "Wed",
    THU: "Thurs",
    FRI: "Fri",
    SAT: "Sat",
    SUN: "Sun",
  };

  const result: MappedMeals = {};

  data.forEach((item) => {
    const day = daysMap[item.weekDay] || item.weekDay;
    const meal = item.category.charAt(0) + item.category.slice(1).toLowerCase(); // BREAKFAST -> Breakfast

    if (!result[day]) {
      result[day] = {};
    }

    result[day][meal] = {
      text: item.name,
      link: item.link,
    };
  });

  return result;
};

// export function formatRelativeDate(timestamp: string): string {
//   const now = new Date();
//   const target = new Date(timestamp);

//   // Zero out time components for comparison
//   const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
//   const targetDate = new Date(
//     target.getFullYear(),
//     target.getMonth(),
//     target.getDate()
//   );

//   const diffInMs = targetDate.getTime() - nowDate.getTime();
//   const diffInDays = Math.round(diffInMs / (1000 * 60 * 60 * 24));

//   if (diffInDays === 0) return "Today";
//   if (diffInDays === 1) return "Tomorrow";
//   if (diffInDays > 1) return `in ${diffInDays} days`;

//   // Past dates can return "X days ago" if needed
//   return `${Math.abs(diffInDays)} day${
//     Math.abs(diffInDays) === 1 ? "" : "s"
//   } ago`;
// }

export function formatRelativeDate(timestamp: string): string {
  const now = new Date();
  const target = new Date(timestamp);

  // Zero out time components for comparison
  const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetDate = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate()
  );

  const diffInMs = targetDate.getTime() - nowDate.getTime();
  const diffInDays = Math.round(diffInMs / (1000 * 60 * 60 * 24));

  // If difference is more than 7 days
  if (Math.abs(diffInDays) > 7) {
    return target.toLocaleDateString("en-US", {
      month: "short", 
      day: "numeric", 
      year: "numeric", 
    });
  }

  if (diffInDays === 0) return "Today";
  if (diffInDays === 1) return "Tomorrow";
  if (diffInDays > 1) return `in ${diffInDays} days`;

  return `${Math.abs(diffInDays)} day${Math.abs(diffInDays) === 1 ? "" : "s"} ago`;
}


export function setColor(type: string): string {
  let newColor: string;

  switch (type) {
    case "CHORES":
      newColor = "#8959C6";
      break;
    case "FINANCE":
      newColor = "#FB81B7";
      break;
    case "BABY_PREP":
      newColor = "#C659B0";
      break;
    case "FAMILY_HEALTH":
      newColor = "#6FB062";
      break;
    case "KIDS":
      newColor = "#FF681D";
      break;
    case "TRAVEL_PLANNING":
      newColor = "#668CFF";
      break;
    default:
      newColor = "#8959C6";
  }

  return newColor;
}

export function setTheme(type: string): {
  bgColor: string;
  color: string;
  tagBg: string;
  tagColor: string;
} {
  let bgColor: string;
  let color: string;
  let tagBg: string;
  let tagColor: string;

  switch (type) {
    case "CHORES":
      bgColor = "#EFE2FF";
      color = "#8959C6";
      tagBg = "#8959C6";
      tagColor = "#E0CCFA";
      break;
    case "FINANCE":
      bgColor = "#FFECF4";
      color = "#C95A89";
      tagBg = "#FB81B7";
      tagColor = "#FFECF4";
      break;
    case "BABY_PREP":
      bgColor = "#FFE2F4";
      color = "#C659B0";
      tagBg = "#C659B0";
      tagColor = "#FFE2F4";
      break;
    case "FAMILY_HEALTH":
      bgColor = "#F1F6F1";
      color = "#3C6944";
      tagBg = "#D0F3CE";
      tagColor = "#60A35B";
      break;
    case "KIDS":
      bgColor = "#FFE5D9";
      color = "#FF5400";
      tagBg = "#FDC2A5";
      tagColor = "#FE6D26";
      break;
    case "TRAVEL_PLANNING":
      bgColor = "#EEF2FF";
      color = "#668CFF";
      tagBg = "#668CFF";
      tagColor = "#EEF2FF";
      break;
    default:
      bgColor = "#EFE2FF";
      color = "#8959C6";
      tagBg = "#8959C6";
      tagColor = "#E0CCFA";
  }

  return { bgColor, color, tagColor, tagBg };
}

export function routeBasedOnType(type: string): { route: string } {
  let route: string;

  switch (type) {
    case "CHORES":
      route = "";
      break;
    case "FINANCE":
      route = "";
      break;
    case "BABY_PREP":
      route = "";
      break;
    case "FAMILY_HEALTH":
      route = "";
      break;
    case "KIDS":
      route = "";
      break;
    case "TRAVEL_PLANNING":
      route = "";
      break;
    default:
      route = "";
  }

  return { route };
}


type Meal = {
  category: string;
  createdAt: string;
  familyId: string;
  folderId: string;
  id: string;
  link: string;
  name: string;
  weekDay: string;
};

const meals: Meal[] = [/* your data here */];

export function filterMealsByDay(day: string, meals: Meal[]) /*: Meal[] */ {

  let newMeals: Meal[];

  
  newMeals = meals.filter((meal) => meal.weekDay.toUpperCase() === day.toUpperCase());
  
  console.log("THIS HAPPENED TO BE THE MEALS", newMeals);

  return newMeals
}

// Example usage:
const mondayMeals = filterMealsByDay("MON", meals);
console.log(mondayMeals);
