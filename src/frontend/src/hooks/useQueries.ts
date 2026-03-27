import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Chat } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllChats() {
  const { actor, isFetching } = useActor();
  return useQuery<Chat[]>({
    queryKey: ["chats"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllChats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateChat() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (userName: string) => {
      if (!actor) throw new Error("No actor");
      return actor.createNewChat(userName);
    },
  });
}

export function useAppendChat() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      chatId,
      fromUser,
      message,
    }: {
      chatId: bigint;
      fromUser: boolean;
      message: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.appendChat(chatId, fromUser, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chats"] });
    },
  });
}
