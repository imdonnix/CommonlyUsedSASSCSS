import React from "react";
import "./DemoBox.scss";

const demos = [
  { title: "Flex Center", className: "demo-flex-center" },
  { title: "Absolute Center", className: "demo-absolute-center" },
  { title: "Full Screen", className: "demo-full-screen" },
  { title: "Truncate Text", className: "demo-truncate" },
];

export default function DemoBox() {
  return (
    <div className="demo-box-container">
      <div className="demo-wrapper">
        {demos.map((demo, idx) => (
          <div key={idx} className="demo-card">
            <h3>{demo.title}</h3>
            <div className={`demo-area ${demo.className}`}>
              <p>{demo.title} Example</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="responsive-section">
        <div className="demo-card">
          <h3>Responsive Container</h3>
          <div className="demo-area demo-responsive">
            <div className="resizable-container">
              <p>Responsive Container Example</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
