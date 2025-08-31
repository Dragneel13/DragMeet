import React from "react";
import { useState } from "react";
import "../assets/auth.css";
import { AuthContext } from "../contexts/AuthContext";

const Authentication = () => {
  const [username, setUsername] = useState();
  const [name, setName] = useState();
  const [password, setPassword] = useState();
  const [formState, setFormState] = useState(0);
  const [error, setError] = useState();
  const [message, setMessage] = useState();
  const [open, setOpen] = useState(false);
  const { handleRegister, handleLogin } = React.useContext(AuthContext);

  let handleAuth = async () => {
    try {
      if (formState === 0) {
        let result = await handleLogin(username, password);
      }
      if (formState === 1) {
        let result = await handleRegister(name, username, password);
        setUsername("");
        setMessage(result);
        setOpen(true);
        setError("");
        setFormState(0);
        setPassword("");
      }
    } catch (error) {
      let message = error.response.data.message;
      setError(message);
    }
  };

  return (
    <div className="father">
      {/* Logo at the top-left */}
      <a
        className="brand"
        href="#"
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          marginLeft: "5rem",
        }}
      >
        <i
          className="fa-brands fa-nfc-symbol"
          style={{ fontSize: "38px", color: "#e46871" }}
        ></i>
      </a>

      <form action="" className="form">
        <div className="snack-bar">
          <button
            className={formState === 0 ? "active" : "inactive"}
            onClick={(e) => {
              e.preventDefault();
              setFormState(0);
            }}
          >
            LogIn
          </button>
          <button
            className={formState === 1 ? "active" : "inactive"}
            onClick={(e) => {
              e.preventDefault();
              setFormState(1);
            }}
          >
            SignUp
          </button>
        </div>

        {formState === 1 && (
          <div className="field">
            <label htmlFor="fullname">Full Name</label>
            <input
              type="text"
              name="fullname"
              className="fullname"
              placeholder="Enter Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            name="username"
            className="username"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            className="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button
          className="btn"
          onClick={(e) => {
            e.preventDefault();
            handleAuth();
          }}
        >
          {formState === 0 ? "Login" : "SignUp"}
        </button>
      </form>
      <img src="/authimg.svg" alt="" />
    </div>
  );
};

export default Authentication;
