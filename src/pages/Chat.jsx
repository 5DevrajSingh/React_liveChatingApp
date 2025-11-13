import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "../css/chat.css";

const Chat = ({ socket }) => {
  const timer = useRef(null);
  const location = useLocation();
  const username = location.state?.username;
  const [typers, setTypers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (msg) {
      socket.current.emit("typing", username);
      clearTimeout(timer.current);
    }
    timer.current = setTimeout(() => {
      socket.current.emit("stopTyping", username);
    }, 1000);
    return () => {
      clearTimeout(timer.current);
    };
  }, [msg, username]);

  useEffect(() => {
    socket.current.on("roomNotice", (newUser) => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "system",
          text: `${newUser} joined the group`,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    });

    socket.current.on("chatMessage", (msg) => {
      console.log("new message " + msg);

      setMessages((prev) => [...prev, msg]);
    });

    socket.current.on("typing", (username) => {
      setTypers((prev) => {
        const isExist = prev.find((typer) => typer == username);
        if (!isExist) {
          return [...prev, username];
        }
        return prev;
      });
    });

    socket.current.on("stopTyping", (username) => {
      setTypers((prev) => prev.filter((typer) => typer !== username));
    });

    return () => {
      socket.current.off("roomNotice");
      socket.current.off("chatMessage");
      socket.current.off("typing");
      socket.current.off("stopTyping");
    };
  }, []);

  const sendMessage = () => {
    if (!msg.trim()) return;

    const data = {
      sender: username,
      text: msg,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    socket.current.emit("chatMessage", data);
    setMessages((prev) => [...prev, data]);
    setMsg("");
  };

  return (
    <div className=" chat-container container mt-4 mb-4">
      {/* Header */}
      <div className="chat-header">
        <div>
          <h6 className="m-0 fw-bold">{username}</h6>
          {typers.length ? (
            <small className="text-success">
              {typers.join(", ")} is typing...{" "}
            </small>
          ) : (
            <small className="text-success">online</small>
          )}
        </div>
      </div>

      {/* Message Area */}
      <div className="chat-body">
        {messages.map((m, i) =>
          m.sender === "system" ? (
            <div key={i} className="system">
              {m.text}
            </div>
          ) : (
            <div
              key={i}
              className={`chat-bubble ${
                m.sender === username ? "me" : "other"
              }`}
            >
              {m.text}
              <span className="time">{m.time}</span>
            </div>
          )
        )}
      </div>

      {/* Input */}
      <div className="chat-input">
        <input
          type="text"
          className="form-control"
          placeholder="Type a message"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button className="btn btn-success ms-2" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
