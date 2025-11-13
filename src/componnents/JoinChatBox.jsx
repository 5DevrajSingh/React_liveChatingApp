import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function JoinChatBox() {
  const [name, setName] = useState("");

  return (
    <div
      className="position-fixed top-0 start-50 translate-middle-x"
      style={{
        marginTop: "20px",
        width: "100%",
        display: "flex",
        justifyContent: "center",

        background: "#f5f5f5",
      }}
    >
      <div
        className="p-4 shadow-sm bg-white rounded"
        style={{ width: "350px" }}
      >
        <h5 className="fw-bold mb-2">Enter your name</h5>
        <p className="text-muted mb-3" style={{ fontSize: "14px" }}>
          Enter your name to start chatting. This will be used to identify you.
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
            onClick={() => alert(`Welcome ${name}!`)}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
