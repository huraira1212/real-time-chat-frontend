import MessageBubble from "./MessageBubble";

function Messages({
  messages,
  socketId,
  setPreviewImage,
  messagesEndRef,
  activeChat,
}) {
  // Filter messages by active chat
  const filteredMessages = messages.filter(
    (msg) => msg.chatId === activeChat?.id
  );

  return (
    <div
      className="messages"
      style={{ flex: 1, padding: "10px", overflowY: "auto" }}
    >
      {filteredMessages.map((msg, i) => (
        <MessageBubble
          key={i}
          msg={msg}
          isOwn={msg.senderId === socketId}
          setPreviewImage={setPreviewImage}
        />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}

export default Messages;
