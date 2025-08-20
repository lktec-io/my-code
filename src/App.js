import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Login from "./Component/LogIn/Login";
import SignUp from "./Component/SignUp/SignUp";
import Fullpage from "./Component/Fullpage/Fullpage";
import Teachers from "./Component/Teacher/Teachers";
import View from "./Component/Views/View"
import Update from "./Component/Updates/Update";

function App() {
  return ( 
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Login />}>
          </Route>
          <Route exact path="/signup" element={<SignUp />}>
          </Route>
          <Route path="/home" element={<Fullpage />}>
          </Route>
            <Route path="/about" element={<Teachers/>}>
          </Route>
           <Route path="/view" element={< View/>}>
          </Route>
           <Route path="/edit:id" element={< Update/>}>
          </Route>
          
        </Routes>
      </Router>
      <div className="full"></div>
    </div>
  );
}

export default App;
