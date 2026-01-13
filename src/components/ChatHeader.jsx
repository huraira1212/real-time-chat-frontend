import { useState } from "react";

function ChatHeader() {
  const [callType, setCallType] = useState(null); // audio | video | null
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <div className="chat-header">
        {/* LEFT */}
        <div className="chat-header-left">
          <div className="avatar-wrapper">
            <img src="/images/pic.png" alt="user" />
            <span className="online-dot"></span>
          </div>

          <div className="user-info">
            <span className="username">Huraira Farid</span>
            <span className="status">online</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="chat-header-right">
          <button onClick={() => setCallType("audio")} title="Audio Call">
            📞
          </button>

          <button onClick={() => setCallType("video")} title="Video Call">
            🎥
          </button>

          <button onClick={() => setShowMenu(!showMenu)} title="More">
            ⋮
          </button>

          {/* DROPDOWN */}
          {showMenu && (
            <div className="menu">
              <p>View Contact</p>
              <p>Search</p>
              <p>Clear Chat</p>
              <p>Block</p>
            </div>
          )}
        </div>
      </div>

      {/* CALL SCREEN */}
      {callType && (
        <div className="call-overlay">
          <div className="call-box">
            <img src="/images/pic.png" alt="user" />
            <h2>
              {callType === "audio" ? "Audio Calling…" : "Video Calling…"}
            </h2>
            <p>Huraira Farid</p>

            <button className="end-call" onClick={() => setCallType(null)}>
              ❌ End Call
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatHeader;
