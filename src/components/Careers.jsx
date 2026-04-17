import React from "react"
import {useLocation} from "react-router-dom"

function Careers() {
  const location = useLocation();
  const data = location.state || {};
  console.log("Data received in Careers component:", data);
  return (
    <div>
      <h2>Careers</h2>
      <p>{data.message}</p>
    </div>
  );
}

export default Careers;
