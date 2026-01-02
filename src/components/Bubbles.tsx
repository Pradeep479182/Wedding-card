import React from "react";
import "./animations.css";

const Bubbles: React.FC = () => {
  return (
    <div className="bubbles">
      {[...Array(10)].map((_, i) => (
        <span key={i}></span>
      ))}
    </div>
  );
};

export default Bubbles;
