// components/home/PromptSection.tsx

import React, { useContext, useEffect, useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { PromptCard } from "@/components/home/PromptCard";
import { router } from "expo-router";
import { chat, GlobalContext } from "@/context/context";
import { Colors } from "@/constants/Colors";
import { getPromptById, getPrompts } from "@/constants/promptService";
import { usePromptStore } from "@/store/prompts";
import { PromptCardLoader } from "../home/PromptCardLoader";
import { TaskCardLoader } from "../home/TaskCardLoader";
import { replaceAndWithAmpersand } from "@/constants/functions";

interface PromptSectionProps {
  title: string;
  prompts: chat[];
  headerText: string;
  // onSeeAllPress: () => void;
  onPromptPress: (prompt: chat) => void;
  bgColor?: string;
  color?: string; 
  identifier: string;
  image?: string;
} 

export const Topics: React.FC<PromptSectionProps> = ({
  title,
  // prompts,
  // onSeeAllPress,
  onPromptPress,
  bgColor,
  color,
  identifier,
  image
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const { setPromptId, setTopicId, setPromptDetails } = usePromptStore();

  const [ prompts, setPrompts] = useState<any[] | null>(null); 
  const { setSeeHeader, setPromptChat } = useContext(GlobalContext);
  

  const handlePromptId = (id: string) => {
    if (!id) {
      return;
    }
    setPromptId(id);
  };

  // const handlePrompt = (dailyPrompt: any) => {
  //   setPromptChat({
  //     id: dailyPrompt.id,
  //     selector: dailyPrompt.id,
  //     question: dailyPrompt.question,
  //     tag: dailyPrompt.topic.name.charAt(0).toUpperCase() + dailyPrompt.topic.name.slice(1).toLowerCase(),
  //     image: dailyPrompt.topic.imgUrl,
  //     bgColor: dailyPrompt.topic.bgColour, 
  //     color: dailyPrompt.topic.colour,
  //     icon: dailyPrompt.id,
  //   });
  // };

  const fetchPrompts = async () => {
    setLoading(true);
    try {
      const res = await getPrompts(identifier);
      // console.log("FETCH PROMPTS SUCCESS:::::", res);

      if (res) {
        // Do the needful thing to the prompts
        setPrompts(res.prompts);
      }
      setLoading(false);
    } catch (err: any) {
      // console.log("FETCH PROMPTS ERROR:::::", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, []);
 
  return (
    <View>
      <View style={styles.headerRow}>
        <ThemedText style={styles.headerText}>{replaceAndWithAmpersand(title)}</ThemedText>
        <TouchableOpacity onPress={() => {
          setSeeHeader(title);
          setTopicId(identifier) 
          router.push("/see-prompt/seeall");
        }}>
          <ThemedText style={styles.seeAll}>See All</ThemedText>
        </TouchableOpacity>
      </View>
      <View style={styles.cardRow}>
        { loading === true ? ([1,2].map((_, idx: number) => (<TaskCardLoader key={idx}/>))) : prompts !== null && prompts.length > 0 ? (
          prompts.map((item, idx) => (
            <PromptCard
              key={idx}
              onPress={() => {
                setPromptDetails(item)
                handlePromptId(item.id);
                router.push("/(chat)/chat");
              }}
              tag={item.tag}
              question={item.question}
              tagStyle={{ backgroundColor: item.topic.colour }}
              tagTextStyle={{ color: "white" }}
              containerStyle={{
                width: "48%",
                display: idx > 1 ? "none" : "flex",
                aspectRatio: 164 / 140,
                backgroundColor: bgColor,
              }}
              questionStyle={{
                fontSize: 16,
                fontWeight: "500",
                maxWidth: "100%",
                color: color,
              }}
              backgroundImage={image}
            />
          ))
        ) : (
          <ThemedText>No Prompts Found</ThemedText>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardRow: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 4,
  },
  seeAll: {
    color: "#6B7280",
    // width: 100,
    textAlign: "right",
    fontSize: 14,
  },
  headerText: {
    fontSize: 16,
    color: Colors["light"].dashHead,
    fontWeight: "600",
    textTransform: "capitalize"
  },
});
