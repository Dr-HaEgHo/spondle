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
  rmId?: string;
  photoUrl?: string;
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
export interface messageProp {
  id: string;
  firstName: string;
  photoUrl: string;
  roomId: string;
}
export interface Prompt {
  id: number;
  selector: string;
  question: string;
  tag: string;
  image: ImageSourcePropType;
  bgColor: string;
  color: string;
  icon?:any;
}

interface ContextProps {
  customLayout: boolean;
  setCustomLayout: Dispatch<SetStateAction<boolean>>;
  chatTheme: number;
  setChatTheme: Dispatch<SetStateAction<number>>;
  chat: chat | null;
  setChat: Dispatch<SetStateAction<chat | null>>;
  userMsg: messageProp | null;
  setUserMsg: Dispatch<SetStateAction<messageProp | null>>;
  topics: any[] | null;
  setTopics: Dispatch<SetStateAction<any[] | null>>;
  seeHeader: string;
  setSeeHeader: Dispatch<SetStateAction<string>>
  loadingProfile: boolean,
  setLoadingProfile: Dispatch<SetStateAction<boolean>>;
  promptChat : Prompt | null;
  setPromptChat: Dispatch<SetStateAction<Prompt | null>>
  rmId: string | null;
  setRmId: Dispatch<SetStateAction<string | null>>
  folderId: string | null;
  setFolderId: Dispatch<SetStateAction<string |null>>
  messages: any[];
  setMessages: Dispatch<SetStateAction<any[]>>;
}

export const GlobalContext = createContext<ContextProps>({
  customLayout: false,
  setCustomLayout: (): boolean => false,
  chatTheme: 0,
  setChatTheme: (): number => 0,
  chat: null,
  userMsg: null,
  setUserMsg: (): messageProp | null => null,
  setChat: (): chat | null => null,
  topics: null,
  setTopics: (): any[] | null => null,
  seeHeader: "",
  setSeeHeader: () : string => "",
  loadingProfile: false,
  setLoadingProfile: () : boolean => false,
  promptChat: null,
  setPromptChat: () : Prompt | null => null,
  rmId: null,
  setRmId: () : string | null => null,
  folderId: null,
  setFolderId: () : string | null => null,
  messages: [],
  setMessages: () : any[] => [], 
});

const GlobalContextProvider = ({ children }: { children: React.ReactNode }) => {
  // const [isActive, setIsActive] = useState<string>("");
  const [customLayout, setCustomLayout] = useState<boolean>(false);
  const [chatTheme, setChatTheme] = useState<number>(0);
  const [chat, setChat] = useState<chat | null>(null);
  const [topics, setTopics] = useState<any[] | null>(null);
  const [seeHeader, setSeeHeader] = useState<string>("");
  const  [loadingProfile, setLoadingProfile ] = useState<boolean>(false)
  const [ promptChat, setPromptChat ] = useState<Prompt | null> (null);
  const [rmId, setRmId] = useState<string | null>(null);
  const [ userMsg, setUserMsg ] = useState<messageProp | null>(null);
  const [ folderId, setFolderId ] = useState<string | null >(null);
  const [messages, setMessages] = useState<any[]>([]);
 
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
        setLoadingProfile,
        promptChat,
        setPromptChat,
        rmId, 
        setRmId,
        userMsg, 
        setUserMsg,
        folderId, 
        setFolderId,
        messages, 
        setMessages
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalContextProvider;

// export const useGlobalContext = useContext(GlobalContext);
