import { useEffect, useRef, useState } from "react";
import io from "socket.io-client";

import Sidebar from "./components/Sidebar";
import ChatHeader from "./components/ChatHeader";
import Messages from "./components/Messages";
import ChatInput from "./components/ChatInput";
import ImageModal from "./components/ImageModal";
import FilePreview from "./components/FilePreview";

import "./App.css";

const socket = io("https://real-time-chat-app-production-6d27.up.railway.app");

function App() {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [socketId, setSocketId] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [typingUser, setTypingUser] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const messagesEndRef = useRef(null);
  const [activeChat, setActiveChat] = useState(null);

  const [chats, setChats] = useState([
    {
      id: 1,
      name: "Huraira Farid",
      lastMessage: "Kal miltay hain 👍",
      avatar: "images/pic.png",
    },
    {
      id: 2,
      name: "Jane Doe",
      lastMessage: "File send kar di hai",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      id: 3,
      name: "Bob Johnson",
      lastMessage: "Thanks bro!",
      avatar: "https://i.pravatar.cc/150?img=20",
    },
  ]);

  /* ================= SOCKET EVENTS ================= */

  useEffect(() => {
    socket.on("connect", () => {
      setSocketId(socket.id);
    });

    socket.on("receiveMessage", (data) => {
      if (!data.createdAt) data.createdAt = new Date().toISOString();
      if (data.senderId === socket.id) return;

      setMessages((prev) => [...prev, data]);
    });

    socket.on("typing", () => {
      setTypingUser(true);
      setTimeout(() => setTypingUser(false), 1500);
    });

    return () => {
      socket.off("receiveMessage");
      socket.off("typing");
    };
  }, []);

  /* ================= AUTO SCROLL ================= */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ================= SEND MESSAGE ================= */

  const sendMessage = async () => {
    if (!message.trim() && !file) return;

    let fileUrl = null;
    let fileType = null;

    if (file) {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(
        "https://real-time-chat-app-production-6d27.up.railway.app/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      fileUrl = data.fileUrl;
      fileType = data.fileType;
    }

    const newMessage = {
      text: message,
      fileUrl,
      fileType,
      senderId: socket.id,
      createdAt: new Date().toISOString(),
    };

    socket.emit("sendMessage", newMessage);
    setMessages((prev) => [...prev, newMessage]);

    setMessage("");
    setFile(null);
    setPreviewFile(null);
  };

  /* ================= UI ================= */

  return (
    <div className="chat-app">
      <Sidebar chats={chats} setActiveChat={setActiveChat} />

      <div className="chat-area">
        <ChatHeader
          user={{
            name: "Huraira Farid",
            avatar: "images/pic.png",
            online: true,
            lastSeen: "9:45 PM",
          }}
          isTyping={typingUser}
          onCall={() => alert("Audio Call")}
          onVideoCall={() => alert("Video Call")}
          onMenuClick={() => setShowMenu(!showMenu)}
        />

        <Messages
          messages={messages}
          socketId={socketId}
          setPreviewImage={setPreviewImage}
          messagesEndRef={messagesEndRef}
        />

        <ChatInput
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
          setFile={setFile}
          setPreviewFile={setPreviewFile}
          socket={socket}
        />

        <ImageModal
          previewImage={previewImage}
          setPreviewImage={setPreviewImage}
        />

        <FilePreview file={file} previewFile={previewFile} />
      </div>
    </div>
  );
}

export default App;

// Changing Kar raha hu
