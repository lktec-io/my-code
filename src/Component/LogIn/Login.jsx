import React, { useState } from "react";
import "./Login.css";
import { NavLink } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function SignUp() {
  const [hide, setHide] = useState(false);

  const handleClick = () => {
    setHide(!hide);
  };
  return (
    <div className="Header">
      <h3>LOG IN</h3>
      <form className="signup-form">
        <div className="input-in">
          <label htmlFor="name">Username</label>
          <input type="text" placeholder="Enter your name" />
          <label htmlFor="password">Password</label>
          <input
            type={hide ? "text" : "password"}
            placeholder="Enter Password"
          />
          <span onClick={handleClick} className="jicho">
            {" "}
            {hide ? <FaEye /> : <FaEyeSlash />}
          </span>
          <button className="btn1">Log in</button>
          <div className="this">I don't have an account ?</div>
          <NavLink to="/signup" className="btn2">
            Sign up
          </NavLink>
          <NavLink to="/home" > Fullpage</NavLink>
          <NavLink to="/about" > Teachers</NavLink>
        </div>
      </form>
    </div>
  );
}

export default SignUp;
