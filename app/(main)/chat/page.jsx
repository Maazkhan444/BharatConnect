import ChatList from "@/components/features/chat/ChatList";

export default function ChatPage() {
  return (
    <div className="h-full p-4">
      <h1 className="text-2xl font-bold mb-4">Messages</h1>
      <ChatList />
    </div>
  );
}