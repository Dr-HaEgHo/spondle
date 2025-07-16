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
      console.log("CHAT RESPONSE::::::", message)

      // setMessages((prevMessages: any) => {
      //   console.log("PREV MESSAGES:::::::", prevMessages);
      //   console.log("REAL-TIME MESSAGES:::::::", message.data);
      //   return prevMessages.map((item: any) => {
      //     item.content.split("//")[0] === message.data.content.split("//")[0]
      //       ? {
      //           userId: message.data.userId,
      //           roomId: message.data.roomId,
      //           content: message.data.content,
      //           sender: "mer",
      //           status: "delivered",
      //         }
      //       : item;
      //   });
      // });
      // setMessages((prev: any) => {
      //   prev.map((item: any) => {
      //     console.log("the Item::::::",item.content.split('//')[1])
      //     console.log("the Message::::::",message.data.content.split('//')[1])
      //     item.content.split('//')[1] === message.data.content.split('//')[1] ? {
      //       ...item,
      //       status: "sent"
      //     }: item

      //   })

      // })
      setMessages((prev: any[]) => {
        return prev.map((item: any) => {
          const itemKey = item.dedupId
          const msgKey = message.data.dedupId;

          console.log("PREV ITEM::::::", message)
      
          console.log("the Item::::::", itemKey);
          console.log("the Message::::::", msgKey);
      
          if (itemKey === msgKey) {
            return {
              ...item,
              
              status: "delivered"
            };
          }
      
          return item;
        });
      });
      
      // setMessages((prevMessages: any) => [
      //   ...prevMessages, 
      //   {
      //     userId: message.data.userId,
      //     roomId: message.data.roomId,
      //     content: message.data.content,
      //     status: "sent"
      //   },
      // ]);


      // Stop Loading
      setLoChat(false);
    };

    ChatChannel.subscribe(rmId, messageHandler);

    return () => {
      ChatChannel.unsubscribe(rmId, messageHandler);
    };
  }, [rmId]);

  return { loChat, setLoChat };
};
