function MessageBubble({ msg, isOwn, setPreviewImage }) {
  return (
    <div className={`msg-row ${isOwn ? "own" : "other"}`}>
      <div className={`msg-bubble ${isOwn ? "own" : "other"}`}>
        {msg.text && <span className="msg-text">{msg.text}</span>}

        {msg.fileType === "image" && (
          <img
            src={msg.fileUrl}
            className="msg-image"
            onClick={() => setPreviewImage(msg.fileUrl)}
          />
        )}

        {msg.fileType === "file" && (
          <a href={msg.fileUrl} target="_blank" className="msg-file">
            📄 {msg.fileUrl.split("/").pop()}
          </a>
        )}

        <span className="msg-time">
          {new Date(msg.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })}
          {isOwn && <span className="msg-tick">✓✓</span>}
        </span>
      </div>
    </div>
  );
}

export default MessageBubble;
