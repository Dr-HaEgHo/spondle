"use client";

import {
  createContext,
  SetStateAction,
  Dispatch,
  useState,
  useReducer,
  useEffect,
} from "react";
import { ImageSourcePropType } from "react-native";

interface messageType {
  message: string;
  chat_id: string;
}


export interface chat {
  id: number;
  selector: string;
  title: string;
  tag: string;
  image: ImageSourcePropType;
  icon?:any;
  colors: {
    bubble?: string;
    bg: string;
    title: string;
    tag: string;
    tagBg: string;
  };
  chats: {
    id: number;
    message: string;
    sender: string // "me" | "partner";
  }[];
}

interface ContextProps {
  customLayout: boolean;
  setCustomLayout: Dispatch<SetStateAction<boolean>>;
  chatTheme: number;
  setChatTheme: Dispatch<SetStateAction<number>>;
  chat: chat | null;
  setChat: Dispatch<SetStateAction<chat | null>>;
  topics: any[] | null;
  setTopics: Dispatch<SetStateAction<any[] | null>>;
  seeHeader: string;
  setSeeHeader: Dispatch<SetStateAction<string>>
  loadingProfile: boolean,
  setLoadingProfile: Dispatch<SetStateAction<boolean>>;
}

export const GlobalContext = createContext<ContextProps>({
  customLayout: false,
  setCustomLayout: (): boolean => false,
  chatTheme: 0,
  setChatTheme: (): number => 0,
  chat: null,
  setChat: (): chat | null => null,
  topics: null,
  setTopics: (): any[] | null => null,
  seeHeader: "",
  setSeeHeader: () : string => "",
  loadingProfile: false,
  setLoadingProfile: () : boolean => false,
});

const GlobalContextProvider = ({ children }: { children: React.ReactNode }) => {
  // const [isActive, setIsActive] = useState<string>("");
  const [customLayout, setCustomLayout] = useState<boolean>(false);
  const [chatTheme, setChatTheme] = useState<number>(0);
  const [chat, setChat] = useState<chat | null>(null);
  const [topics, setTopics] = useState<any[] | null>(null);
  const [seeHeader, setSeeHeader] = useState<string>("");
  const  [loadingProfile, setLoadingProfile ] = useState<boolean>(false)
 
  return (
    <GlobalContext.Provider
      value={{
        customLayout,
        setCustomLayout,
        chatTheme,
        setChatTheme,
        chat,
        setChat,
        topics, 
        setTopics,
        seeHeader,
        setSeeHeader,
        loadingProfile,
        setLoadingProfile
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalContextProvider;

// export const useGlobalContext = useContext(GlobalContext);
