import React from "react";
import { Link, useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  const payload = {
    ref: "from about", 
    message: "reouting from about to careers"
  };

  return (
    <div>
      <h2>About</h2>
      <p>This is the about page of our application.</p>
      <Link to="/careers" state={payload}>
        Go to Careers
      </Link>
      <br/>
      <br/>
      <button onClick={() => navigate("/careers", { state: payload })}>
        Go to Careers using useNavigate
      </button>
    </div>
  );
}

export default About;
