import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom"; // ✅ FIX

import { connectWS } from "./ws";
import "bootstrap/dist/css/bootstrap.min.css";
import Join from "./pages/Join";
import Chat from "./pages/Chat";

function App() {
  const socket = useRef(null);

  useEffect(() => {
    socket.current = connectWS();

    socket.current.on("connect", () => {
      socket.current.on("roomNotice", (userName) => {
        console.log(`${userName} joined to group!`);
      });
      console.log("✅ WebSocket Connected");
    });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Join socket={socket} />} />
        <Route path="/chat" element={<Chat socket={socket} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// <div className="container text-center">
//   <h3>Hey Devloper</h3>

//   <div>
//     <div
//       className="p-4 shadow-sm bg-white rounded"
//       style={{ width: "350px" }}
//     >
//       <h5 className="fw-bold mb-2">Enter your name</h5>
//       <p className="text-muted mb-3" style={{ fontSize: "14px" }}>
//         Enter your name to start chatting. This will be used to identify
//         you.
//       </p>

//       <div className="input-group">
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Enter your name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <button
//           className="btn btn-success"
//           disabled={!name.trim()}
//           onClick={
//             () => socket.current.emit("joinRoom", name)
//             // alert(`Welcome ${name}!`)
//           }
//         >
//           Continue
//         </button>
//       </div>
//     </div>
//   </div>
// </div>
