import React from "react";
import axios from "axios";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function View() {
  const [mydata, setMydata] = useState([]);

   
  const fetching = async () => {
    const response = await axios.get("http://localhost:8081/api/ticket/data");
     console.log(response.data);
    setMydata(response.data);
  };

  const fetchingOne = async () => {
    const response = await axios.get("http://localhost:8081/api/ticket/1");
    console.log(response.data);
     setMydata(response.data);
  };

   const fetchingRole = async () => {
    const response = await axios.get("http://localhost:8081/api/ticket/user/teacher");
    console.log(response.data);
     setMydata(response.data);
  };

  const deleting = async (e) => {
    console.log(e)
    const response = await axios.delete(`http://localhost:8081/api/post/${e}`); 
    console.log(response.data);
     setMydata(response.data);
  };
    const update = async (e) => {
    console.log(e)
    const response = await axios.update(`http://localhost:8081/api/update/post/${e}`); 
    console.log(response.data);
     setMydata(response.data);
  };
  

  return (
    <div
      className="teach"
      style={{
        backgroundColor: "white",
        minHeight: "200px",
        marginTop: "50px",
      }}
    >
      <button onClick={fetching}>Fetch Registration</button>
     
      <NavLink to="/about" className="btn1"> Back </NavLink>

      <button onClick={fetchingOne}>Fetch one data</button>
       <button onClick={fetchingRole}>Fetch role data</button>
       
      {mydata.map((lk) => (
        <div key={lk.id}>
           <button onClick={(e)=>deleting(lk.id)}>delete</button>
           <NavLink to="/edit:id" className="btnm"> Edit details
            </NavLink>
          <hr />
          <hr />
          <p>Firstname: {lk.first_name}</p>
           <hr />
          <p>Lastname: {lk.last_name}</p>
           <hr />
          <p>Email: {lk.email}</p>
           <hr />
          <p>phone: {lk.phone}</p>
           <hr />
          <p>password: {lk.password}</p>
           <hr />
          <p>role: {lk.role}</p>
           <hr />
          <p>company: {lk.company}</p>
           <hr />
          <p>jobtitle: {lk.job_title}</p>
           <hr />
          <p>tickettype: {lk.ticket_type}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
export default View;
