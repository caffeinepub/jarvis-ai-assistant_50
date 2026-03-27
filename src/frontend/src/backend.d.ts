import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Chat {
    userName: string;
    messages: Array<Direction>;
}
export interface Direction {
    message: string;
    fromUser: boolean;
}
export interface Status {
    savedChatsCount: bigint;
}
export interface backendInterface {
    appendChat(chatId: bigint, direction: boolean, message: string): Promise<void>;
    createNewChat(userName: string): Promise<bigint>;
    getAllChats(): Promise<Array<Chat>>;
    getFailedSearches(): Promise<bigint>;
    getStatus(): Promise<Status>;
}
