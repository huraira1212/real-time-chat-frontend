function Sidebar() {
  const chats = [
    {
      id: 1,
      name: "Huraira Farid",
      lastMessage: "Kal miltay hain 👍",
      time: "9:45 AM",
      avatar: "images/pic.png",
      active: true,
    },
    {
      id: 2,
      name: "Jane Doe",
      lastMessage: "File send kar di hai",
      time: "8:30 AM",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      id: 3,
      name: "Bob Johnson",
      lastMessage: "Thanks bro!",
      time: "Yesterday",
      avatar: "https://i.pravatar.cc/150?img=20",
    },
  ];

  return (
    <div
      className="sidebar"
      style={{
        width: "280px",
        height: "100vh",
        background: "#f0f0f0",
        borderRight: "1px solid #ccc",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "15px",
          fontWeight: "bold",
          fontSize: "18px",
          borderBottom: "1px solid #ccc",
        }}
      >
        Chats
      </div>

      {/* Chat List */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
        }}
      >
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`chat-user`}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 15px",
              cursor: "pointer",
              backgroundColor: chat.active ? "#d1f4d1" : "transparent",
              borderRadius: "10px",
              margin: "5px 10px",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => {
              if (!chat.active) e.currentTarget.style.background = "#e0e0e0";
            }}
            onMouseLeave={(e) => {
              if (!chat.active)
                e.currentTarget.style.background = "transparent";
            }}
          >
            {/* Avatar */}
            <img
              src={chat.avatar}
              alt={chat.name}
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                marginRight: "12px",
                objectFit: "cover",
              }}
            />

            {/* Chat Info */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "5px",
                }}
              >
                <span style={{ fontWeight: "bold", fontSize: "14px" }}>
                  {chat.name}
                </span>
                <span style={{ fontSize: "12px", color: "#999" }}>
                  {chat.time}
                </span>
              </div>
              <div>
                <span
                  style={{
                    fontSize: "13px",
                    color: "#555",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "180px",
                  }}
                >
                  {chat.lastMessage}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;

// Changing Kar raha hu
