import { useEffect, useState } from "react";
import ably from "@/lib/ably"; // adjust import to match your setup

export const useAblyChat = (
  rmId: string | null,
  messages: any[],
  setMessages: Function
) => {
  const [loChat, setLoChat] = useState<boolean>(false);

  useEffect(() => {
    if (!rmId) return;

    const ChatChannel = ably.channels.get("CHAT");

    ably.connection.once("connected", () => {
      console.log("Connected to Ably!");
    });
    
    const messageHandler = (message: any) => {
      setLoChat(true);
      console.log("Message received:", message.data);

      setMessages((prevMessages: any) => [
        ...prevMessages,
        {
          userId: message.data.userId,
          roomId: message.data.roomId,
          content: message.data.content,
        },
      ]);

      // Stop Loading
      setLoChat(false);
    };

    ChatChannel.subscribe(rmId, messageHandler);

    return () => {
      ChatChannel.unsubscribe(rmId, messageHandler);
    };
  }, [rmId]);

  return {loChat, setLoChat};
};
