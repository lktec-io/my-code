import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Signup.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";

function SignUp() {
  const [show, setShow] = useState(false)
  const [name,setName] = useState("")
  const [phone,setPhone] = useState("")
  const [company,setCompany] = useState("")
  const handleClick = () => {
    setShow(!show)
  };
  const submit =async()=>{
    console.log(name,phone,company)
    await axios.post('http://localhost:5000/api/users/post',{
      name,phone,company
    })
  }
  return (
    <div className="Header">
      <h3>SIGN UP</h3>
      <form className="signup-form">
        <div className="input-in">
          <label htmlFor="name">Name</label>
          <input type="text" placeholder="Enter your name" value={name} onChange={(e)=>setName(e.target.value)} />
          <label htmlFor="email">Phone</label>
          <input type="Email" placeholder="Enter your phone" value={phone} onChange={(e)=>setPhone(e.target.value)}/>
          <label htmlFor="name">Company</label>
             <input type="text" placeholder="Enter your company" value={company} onChange={(e)=>setCompany(e.target.value)}/>
          {/* <label htmlFor="password">Password</label>
          <input type={show ? "text" : "password"} placeholder="Enter Password" />
           <p onClick={handleClick} className="macho">{show ? <FaEye />  : <FaEyeSlash /> }</p> */}
          <button className="btn1" onClick={submit}>Sign up</button>
          <div className="this">Already have an account ?</div>
          <NavLink to="/" className="btn2">
            Log in
          </NavLink>
        </div>
      </form>
    </div>
  );
}

export default SignUp;
