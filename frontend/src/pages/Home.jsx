import "../assets/home.css";

import React, { useContext, useState } from "react";
import withAuth from "../utils/withAuth";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router";

const Home = () => {
  let navigate = useNavigate();
  const [meetingCode, setMeetingCode] = useState("");

  const { addToUserHistory } = useContext(AuthContext);
  let handleJoinVideoCall = async () => {
    await addToUserHistory(meetingCode);
    navigate(`/${meetingCode}`);
  };
  return (
    <div>
      <div className="navBar">
        <div style={{ display: "flex", alignItems: "center" }}>
          <a className="brand" href="#">
            <i className="fa-brands fa-nfc-symbol"></i>
          </a>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          {/* <button
            onClick={() => {
              navigate("/history");
            }}
          >
            <i className="fa-solid fa-clock-rotate-left"></i>
          </button>
          <p>History</p> */}

          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/auth");
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="meetContainer">
        <div className="leftPanel">
          <h2>Providing Quality Video Call Just Like Quality Education</h2>
          <div className="inputRow">
            <input
              placeholder="Enter Meeting Code"
              onChange={(e) => setMeetingCode(e.target.value)}
            />
            <button onClick={handleJoinVideoCall}>Join</button>
          </div>
        </div>
        <img src="/home.svg" alt="" />
      </div>
    </div>
  );
};

export default withAuth(Home);
