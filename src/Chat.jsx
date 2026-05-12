import React, { useState, useEffect, useRef } from "react";
import music from "./iphone-sms-tone-original-mp4-5732.mp3";

// Move Audio outside to prevent re-creating it on every render
const notification = new Audio(music);

export const Chat = ({ socket, username, room }) => {
  const [currentMessage, setcurrentMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const containRef = useRef(null);

  const sendMessage = async () => {
    // .trim() handles both empty strings and strings with only spaces
    if (!currentMessage.trim()) return;

    const now = new Date();
    const messageData = {
      id: Math.random(),
      room,
      author: username,
      message: currentMessage,
      time: `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(
        2,
        "0"
      )}`,
    };

    await socket.emit("send_message", messageData);
    setMessageList((prev) => [...prev, messageData]);
    setcurrentMessage("");
    notification.play();
  };

  useEffect(() => {
    const handleReceiveMsg = (data) =>
      setMessageList((prev) => [...prev, data]);
    socket.on("receive_message", handleReceiveMsg);

    return () => socket.off("receive_message", handleReceiveMsg);
  }, [socket]);

  // Combined auto-scroll logic
  useEffect(() => {
    if (containRef.current) {
      containRef.current.scrollTo({
        top: containRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messageList]);

  return (
    <div className="chat_container">
      <h1>Welcome {username}</h1>
      <div className="chat_box">
        <div
          className="auto-scrolling-div"
          ref={containRef}
          style={{
            height: "450px",
            overflowY: "auto",
            border: "2px solid yellow",
          }}
        >
          {messageList.map(({ id, author, message, time }) => {
            const isMe = username === author;
            return (
              <div
                key={id}
                className="message_content"
                id={isMe ? "you" : "other"}
              >
                <div>
                  <div className="msg" id={isMe ? "y" : "b"}>
                    <p>{message}</p>
                  </div>
                  <div className="msg_detail">
                    <p>{author}</p>
                    <p>{time}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="chat_body">
          <input
            value={currentMessage}
            placeholder="Type Your Message"
            onChange={(e) => setcurrentMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>&#9658;</button>
        </div>
      </div>
    </div>
  );
};
