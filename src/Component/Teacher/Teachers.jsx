import React from "react";
import "./Teacherslist.css";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

function Teachers() {
    const [first_name,setFirstname] = useState("")
      const [last_name,setLastname] = useState("")
      const [email,setEmail] = useState("")
       const [phone,setPhone] = useState("")
      const [password,setPassword] = useState("")
       const [role,setRole] = useState("")
      const [company,setCompany] = useState("")
       const [job_title,setJobtitle] = useState("")
      const [ticket_type,setTickettype] = useState("")

      const submit =async()=>{
    console.log(first_name,last_name,email,phone,password,role,company,job_title,ticket_type)
    await axios.post('http://localhost:8081/api/ticket/post',{
      first_name,last_name,email,phone,password,role,company,job_title,ticket_type
    })
  }
  return (

    <div className="up">
        <div className="header">
       <h3> Registrer Here</h3>
      <form className="input-in">
        <label htmlFor="text">Firstname</label>
        <input type="text" placeholder="Enter your Firstname"   value={first_name} onChange={(e)=>setFirstname(e.target.value)}/>
        <label htmlFor="name">Lastname</label>
        <input type="text" placeholder="Enter your Lastname"  value={last_name} onChange={(e)=>setLastname(e.target.value)}/>
         <label htmlFor="name">Email</label>
        <input type="email" placeholder="Enter your Email"  value={email} onChange={(e)=>setEmail(e.target.value)}/>
         <label htmlFor="phones">phone</label>
        <input type="text" placeholder="Enter your phone"   value={phone} onChange={(e)=>setPhone(e.target.value)}/>
        <label htmlFor="phone">password</label>
        <input type="password" placeholder="Enter your password"  value={password} onChange={(e)=>setPassword(e.target.value)}/>
         <label htmlFor="name">role</label>
        <input type="text" placeholder="Enter your role"  value={role} onChange={(e)=>setRole(e.target.value)}/>
        <label htmlFor="name">company</label>
        <input type="company" placeholder="Enter your company"   value={company} onChange={(e)=>setCompany(e.target.value)}/>
        <label htmlFor="name">jobtitle</label>
        <input type="text" placeholder="Enter your jobtitle"  value={job_title} onChange={(e)=>setJobtitle(e.target.value)}/>
         <label htmlFor="tickettype">tickettype</label>
        <input type="text" placeholder="Enter your tickettype"  value={ticket_type} onChange={(e)=>setTickettype(e.target.value)}/>
        <button className="btn3" onClick={submit}>Submit</button>
        <NavLink to="/view" className="btn">Register</NavLink>
        
      </form>
    </div>
    </div>
  );
}
export default Teachers;
