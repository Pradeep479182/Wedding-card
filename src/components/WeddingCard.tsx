import React, { useState } from "react";
import weddingImage from "../assets/Wedding.jpg";
import "./animations.css";

const WeddingCard: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Blurred Background Image */}
      <div 
        className="background-blur"
        style={{
          backgroundImage: `url(${weddingImage})`,
        }}
      />

      {/* Card Container */}
      <div className="card-container">
        <div
          className={`card ${open ? "open" : ""}`}
          onClick={() => setOpen(true)}
        >
          <div className="card-inner">
            {/* Front of Card - with Wedding Image */}
            <div className="card-front">
              <img 
                src={weddingImage} 
                alt="Wedding Couple" 
                className="card-image"
              />
              <div className="card-overlay">
                <h2 className="closed-text">View Invitation Details</h2>
              </div>
            </div>

            {/* Back of Card - Invitation Details */}
            <div className="card-back">
              <div className="content">
                <div className="content-inner">
                  <h1 className="invitation-title">💍 Wedding Invitation 💍</h1>
                  <div className="divider"></div>
                  <p className="names"> Shiva ❤️ Sakthi </p>
                  <div className="details-section">
                    <p className="detail-item"><span className="label">📅 Date:</span> 20th March 2026</p>
                    <p className="detail-item"><span className="label">⏰ Time:</span> 6:00 PM</p>
                    <p className="detail-item"><span className="label">📍 Venue:</span> Kandy, Sri Lanka</p>
                  </div>
                  <p className="closing">We look forward to celebrating with you!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WeddingCard;
