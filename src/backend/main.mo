import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type Direction = {
    fromUser : Bool;
    message : Text;
  };

  type Chat = {
    userName : Text;
    messages : [Direction];
  };

  module Chat {
    public func compare(chat1 : Chat, chat2 : Chat) : Order.Order {
      Text.compare(chat1.userName, chat2.userName);
    };
  };

  type Status = {
    savedChatsCount : Nat;
  };

  let chats = Map.empty<Nat, Chat>();
  var chatIdCounter = 0;

  func getChatByIdInternal(id : Nat) : Chat {
    switch (chats.get(id)) {
      case (null) { Runtime.trap("No chat with id " # id.toText() # " found") };
      case (?chat) { chat };
    };
  };

  func updateChat(id : Nat, message : Direction) : Chat {
    let oldChat = getChatByIdInternal(id);
    let directionsList = List.empty<Direction>();
    for (direction in oldChat.messages.values()) {
      directionsList.add(direction);
    };
    directionsList.add(message);
    let newMessageArray = directionsList.toArray();
    {
      userName = oldChat.userName;
      messages = newMessageArray;
    };
  };

  public query func getStatus() : async Status {
    { savedChatsCount = chats.size() };
  };

  public shared func createNewChat(userName : Text) : async Nat {
    let newChat : Chat = {
      userName = userName;
      messages = [];
    };
    let newId = chatIdCounter;
    chatIdCounter += 1;
    chats.add(newId, newChat);
    newId;
  };

  public shared func appendChat(chatId : Nat, direction : Bool, message : Text) : async () {
    let newDirection : Direction = {
      fromUser = direction;
      message;
    };
    let updatedChat = updateChat(chatId, newDirection);
    chats.add(chatId, updatedChat);
  };

  public query func getFailedSearches() : async Nat {
    chats.size();
  };

  public query func getAllChats() : async [Chat] {
    chats.values().toArray().sort();
  };
};
