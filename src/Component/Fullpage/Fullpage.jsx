import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";

function Fullpage() {
  const [datasets, setDatasets] = useState([]);

  async function fetchData() {}

  const fetching = async () => {
    const response = await axios.get("http://localhost:5000/api/data");
    console.log(response)
    setDatasets(response.data);
  };
  return (
    <div className="home">
      <button onClick={fetching}>fetch data</button>
      <div style={{
        backgroundColor: "white", minHeight: "400px", marginTop: '34px'
      }}>
        {datasets.map((user) => (
          <div style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between", alignItems:"center",gap: "20px"
          }}
            key={user.id}>
            <h3>{user.name}</h3>
            <p>Phone: {user.phone}</p>
            <p>Company: {user.company}</p>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Fullpage;
