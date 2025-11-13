import React, { useState } from "react"; // ✅ useState FIXED
import { useNavigate } from "react-router-dom";

const Join = ({ socket }) => {
  const [name, setName] = useState(""); // ✅ Now it works
  const navigate = useNavigate();

  const handleJoin = () => {
    socket.current.emit("joinRoom", name);
    navigate("/chat", { state: { username: name } });
  };

  return (
    <div className="container text-center">
      <h3>Hey Developer</h3>

      <div>
        <div
          className="p-4 shadow-sm bg-white rounded"
          style={{ width: "350px" }}
        >
          <h5 className="fw-bold mb-2">Enter your name</h5>
          <p className="text-muted mb-3" style={{ fontSize: "14px" }}>
            Enter your name to start chatting. This will be used to identify
            you.
          </p>

          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <button
              className="btn btn-success"
              disabled={!name.trim()}
              onClick={handleJoin}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Join;
