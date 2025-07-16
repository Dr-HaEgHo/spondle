import { useContext, useEffect, useState } from "react";
import ably from "@/lib/ably";
import { useMessagesStore } from "@/store/messages";
import { useAuthStore } from "@/store/auth";
import { GlobalContext } from "@/context/context";

export const useAblyMessage = (rmId?: string | null) => {
  const [loChat, setLoChat] = useState<boolean>(false);
  const { rooms, setRooms } = useMessagesStore();
  const { userProfile } = useAuthStore();
  const { messages } = useContext(GlobalContext);

  useEffect(
    () => {
      if (!rmId || !userProfile?.id) return;

      const RoomChannel = ably.channels.get("ROOM");

      ably.connection.once("connected", () => {
        console.log("✅ Connected to Ably!");
      });

      const roomHandler = (message: any) => {
        console.log("📩 Message received: ", message.data.room.type);
        const updatedRoom = message.data;

        if (!updatedRoom?.id) return;

        console.log("ABLY UPDATED ROOM::::::", updatedRoom.room.type);

        setRooms([
          { ...updatedRoom, tag: updatedRoom.room.type },
          ...rooms.filter((room: any) => room.id !== updatedRoom.id),
        ]);
      };

      RoomChannel.subscribe(userProfile.id, roomHandler);

      return () => {
        RoomChannel.unsubscribe(userProfile.id, roomHandler);
      };
    },
    [
      /*  DEPENDENCIES LISTED HERE:*/
      messages
    ]
  );

  return { loChat, setLoChat };
};
