function ChatInput({
  message,
  setMessage,
  sendMessage,
  setFile,
  setPreviewFile,
}) {
  return (
    <div className="chat-input">
      <input
        type="text"
        value={message}
        placeholder="Type a message"
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />

      <input
        type="file"
        id="fileInput"
        hidden
        onChange={(e) => {
          const selected = e.target.files[0];
          if (!selected) return;

          setFile(selected);
          if (selected.type.startsWith("image/")) {
            setPreviewFile(URL.createObjectURL(selected));
          } else {
            setPreviewFile(null);
          }
        }}
      />

      <label htmlFor="fileInput" className="file-icon">
        📎
      </label>
      <button onClick={sendMessage}>➤</button>
    </div>
  );
}

export default ChatInput;
