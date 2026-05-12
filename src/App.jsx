import React, { useState } from "react";
import io from "socket.io-client";
import { Chat } from "./Chat";
import music from "./mixkit-tile-game-reveal-960.wav";

const socket = io.connect("http://localhost:1000");
const notification = new Audio(music);

const App = () => {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [showChat, setShowChat] = useState(false);

  const joinChat = () => {
    // Shorthand truthy check
    if (username && room) {
      socket.emit("join_room", room);
      setShowChat(true);
      notification.play();
    }
  };

  return (
    <div className="App">
      {!showChat ? (
        <div className="join_room">
          <h1>Join Chat</h1>
          <input
            placeholder="Enter Your Name"
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            placeholder="Enter Chat Room"
            onChange={(e) => setRoom(e.target.value)}
          />
          <button onClick={joinChat}>Join</button>
        </div>
      ) : (
        <Chat socket={socket} username={username} room={room} />
      )}
    </div>
  );
};

export default App;
