import React from "react";

export default function Pricing() {
  return (
    <div className="container mt-5 p-5">
      <div className="row align-items-start p-4">

        {/* Left intro */}
        <div className="col-lg-4 col-md-6 mb-4">
          <h2>Unbeatable pricing</h2>
          <p className="mt-3">
            We pioneered the concept of discount broking and price transparency in India. 
            Flat fees and no hidden charges.
          </p>

          <a href="#" className="text-primary" style={{ textDecoration: "none" }}>
            See pricing <i className="fa-solid fa-arrow-right ms-1"></i>
          </a>
        </div>

        {/* Right items: horizontally aligned */}
        <div className="col-lg-8 col-md-6 d-flex justify-content-between align-items-center flex-wrap p-5">

          {/* ITEM (copy this block for each item) */}
          <div className="pricing-item d-flex align-items-center mb-3" style={{ minWidth: 220 }}>
            <img
              src="/media/images/pricing-eq.svg"
              alt="zero-fees"
              className="pricing-icon"
              style={{ width: 130, height: "auto", display: "block", flexShrink: 0 }}
            />
            <div className="pricing-text" style={{ maxWidth: 100 }}>
              <p style={{ margin: -20, lineHeight: 1.1, fontSize: 14, marginTop
                : 0.5}}>
                Free account <br />opening
              </p>
            </div>
          </div>
          {/* /ITEM */}

          <div className="pricing-item d-flex align-items-center mb-3" style={{ minWidth: 260 }}>
            <img
              src="/media/images/pricing-eq.svg"
              alt="zero-delivery"
              className="pricing-icon"
              style={{ width: 130, height: "auto", display: "block", flexShrink: 0 }}
            />
            <div className="pricing-text" style={{ maxWidth: 100 }}>
              <p style={{ margin: -20, lineHeight: 1.1, fontSize: 14, marginTop
                : 0.5}}>
                Free equity delivery<br />and direct mutual funds
              </p>
            </div>
          </div>

          <div className="pricing-item d-flex align-items-center mb-3" style={{ minWidth: 200 }}>
            <img
              src="/media/images/other-trades.svg"
              alt="twenty"
              className="pricing-icon"
              style={{ width: 130, height: "auto", display: "block", flexShrink: 0 }}
            />
            <div className="pricing-text" style={{ maxWidth: 100 }}>
              <p style={{ margin: -8, lineHeight: 1.1, fontSize: 14, marginTop
                : 0.5}}>
                Intraday and<br />F&O
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
