import React from "react";
import "./ProjectDetails.css";

// Import images from assets
import Step1 from "../../assets/rough1.png";
import Step2 from "../../assets/rough2.png";
import Step3 from "../../assets/rough3.png";
import Step4 from "../../assets/rough4.png";

const Hydrobot = () => {
  return (
    <div className="onepager-container">
      <div className="onepager-card">
        {/* Project Website/Link */}
        <div className="onepager-website">www.hydrobot-project.com</div>

        {/* Title Section */}
        <div className="onepager-header">
          <div className="onepager-header-left">
            <h1 className="brandgen-title">HYDROBOT</h1>
            <h2 className="brandgen-subtitle">
              Internal Pipe Cleaning Robot with Leakage Detection & Camera
              Monitoring
            </h2>
            <p className="onepager-text">
              Pipelines are essential in residential, industrial, and municipal
              systems. Over time, blockages and leaks can occur, which are hard
              to inspect manually. HYDROBOT is designed as a compact robot to
              clean pipes, detect leakages, and provide live video monitoring —
              reducing human effort and improving safety.
            </p>
          </div>

          {/* Cover Image */}
          <div className="onepager-image">
            <img
              src={Step1}
              alt="Hydrobot Cover"
              style={{
                width: "250px",
                height: "180px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
          </div>
        </div>

        {/* Technology Used */}
        <div className="onepager-section">
          <h3 className="section-title">TECHNOLOGY USED</h3>
          <p className="onepager-text">• Arduino / ESP32 microcontroller</p>
          <p className="onepager-text">• Pressurized water pump & nozzles</p>
          <p className="onepager-text">
            • Moisture/pressure sensors for leakage detection
          </p>
          <p className="onepager-text">• ESP32-CAM for live video feed</p>
          <p className="onepager-text">• DC motors with wheels for mobility</p>
          <p className="onepager-text">• Rechargeable battery pack</p>
          <p className="onepager-text">
            • Wireless control via Wi-Fi / Bluetooth
          </p>
        </div>

        {/* How it Works */}
        <div className="onepager-body">
          <div className="how-it-works">
            <h3 className="section-title">HOW IT WORKS</h3>
            <div className="steps">
              {[
                "Robot enters pipeline using wheeled chassis",
                "Water pump sprays pressurized water to clean pipe walls",
                "Moisture/pressure sensors detect leakages during operation",
                "Onboard camera streams live visuals for inspection",
                "Data is transmitted wirelessly to external monitoring system",
              ].map((step, idx) => (
                <div key={idx} className="step-item">
                  <div className="step-number">{idx + 1}</div>
                  <p className="onepager-text">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project Diagrams & Images */}
        <h2
          className="second-page-heading"
          style={{
            textAlign: "center",
            fontSize: "2rem",
            fontWeight: "bold",
            color: "gold",
            marginTop: "2rem",
          }}
        >
          PROJECT DIAGRAMS & VISUALS
        </h2>

        <div className="second-page">
          {/* Use Case Diagram */}
          <div className="portrait-box">
            <img src={Step1} alt="Use Case Diagram" />
            <div className="portrait-box-title">Use Case Diagram</div>
            <div className="portrait-box-text">
              Represents the functional interactions of HYDROBOT with its users.
            </div>
          </div>

          {/* ER Diagram */}
          <div className="portrait-box">
            <img src={Step2} alt="ER Diagram" />
            <div className="portrait-box-title">ER Diagram</div>
            <div className="portrait-box-text">
              Entity-Relationship model showing the data flow and system
              components.
            </div>
          </div>

          {/* Actual Pipe Footage */}
          <div className="portrait-box">
            <img src={Step3} alt="Pipe Footage" />
            <div className="portrait-box-title">
              Actual Footage of Water Pipe
            </div>
            <div className="portrait-box-text">
              Real captured image showing the inner condition of a water pipe.
            </div>
          </div>

          {/* Design of Project */}
          <div className="portrait-box">
            <img src={Step4} alt="Project Design" />
            <div className="portrait-box-title">Design of Project</div>
            <div className="portrait-box-text">
              Structural design of HYDROBOT including electronics and mechanics.
            </div>
          </div>
        </div>

        {/* Thank You Section */}
        <div className="onepager-section">
          <h3 className="section-title">THANK YOU :)</h3>
          <p className="onepager-text">
            We hope you liked our HYDROBOT project demonstration!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hydrobot;
