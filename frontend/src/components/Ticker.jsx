// import React, { useState, useEffect } from 'react';
// import './Ticker.css';

// export default function Ticker() {
//   const [prices, setPrices] = useState({
//     gold_usd: '4,776.20',
//     silver_usd: '78.96',
//     usd_inr: '93.46',
//   });

//   const [updateTime, setUpdateTime] = useState('');

//   const API_URL = 'http://localhost:5000/prices';

//   useEffect(() => {
//     const updatePrices = async () => {
//       try {
//         const response = await fetch(API_URL);
//         const data = await response.json();

//         if (data.gold_usd && data.gold_usd !== '--') {
//           setPrices((prev) => ({
//             ...prev,
//             gold_usd: data.gold_usd,
//           }));
//         }

//         if (data.silver_usd && data.silver_usd !== '--') {
//           setPrices((prev) => ({
//             ...prev,
//             silver_usd: data.silver_usd,
//           }));
//         }

//         if (data.usd_inr && data.usd_inr !== '--') {
//           setPrices((prev) => ({
//             ...prev,
//             usd_inr: data.usd_inr,
//           }));
//         }

//         // Update time with date
//         const now = new Date();
//         const options = {
//           day: 'numeric',
//           month: 'short',
//           year: 'numeric',
//           hour: '2-digit',
//           minute: '2-digit',
//           hour12: true,
//           timeZone: 'Asia/Kolkata',
//         };
//         const timeStr = now.toLocaleString('en-US', options) + ' IST';
//         setUpdateTime(timeStr);

//         console.log('Prices updated:', data);
//       } catch (error) {
//         console.error('Error fetching prices:', error);
//       }
//     };

//     updatePrices();
//     const interval = setInterval(updatePrices, 60000); // Update every 1 minute

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="live-prices-ticker">
//       <div className="ticker-wrapper">
        
//         {/* Left side - LIVE PRICES label */}
//         <div className="ticker-left">
//           <div className="live-badge">
//             <span className="live-icon"></span>
//             <span className="live-text">LIVE PRICES(USD)</span>
//           </div>
//         </div>

//         {/* Center - Price data */}
//         <div className="ticker-center">
          
//           {/* Gold */}
//           <div className="price-item">
//             <span className="price-label">GOLD</span>
//             <span className="price-value">{prices.gold_usd}</span>
//             <span className="price-unit">USD/oz</span>
//             <span className="price-change up">▲ 0.35%</span>
//           </div>

//           {/* Divider */}
//           <div className="divider">|</div>

//           {/* Silver */}
//           <div className="price-item">
//             <span className="price-label">SILVER</span>
//             <span className="price-value">{prices.silver_usd}</span>
//             <span className="price-unit">USD/oz</span>
//             <span className="price-change down">▼ 0.21%</span>
//           </div>

//           {/* Divider */}
//           <div className="divider">|</div>

//           {/* USD/INR */}
//           <div className="price-item">
//             <span className="price-label">USD/INR</span>
//             <span className="price-value">{prices.usd_inr}</span>
//             <span className="price-change up">▲ 0.12%</span>
//           </div>

//         </div>

//         {/* Right side - Updated time */}
//         <div className="ticker-right">
//           <span className="updated-text">Updated: {updateTime}</span>
//         </div>

//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import "./Ticker.css";

export default function Ticker() {
  const [prices, setPrices] = useState({
    gold_usd: "--",
    silver_usd: "--",
    usd_inr: "--",
  });

  const [updateTime, setUpdateTime] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/prices");
        const data = await res.json();

        setPrices(data);

        // ✅ FORMAT DATE LIKE IMAGE
        const now = new Date();
        const formatted =
          now.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }) +
          ", " +
          now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }) +
          " IST";

        setUpdateTime(formatted);

      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="live-bar">

      {/* LEFT BUTTON */}
      <div className="live-btn">
        <span className="dot"></span>
        LIVE PRICES(USD)
      </div>

      {/* CENTER DATA */}
      <div className="live-data">

        <div className="item">
          <span className="gold1">GOLD USD</span>
          <span>{prices.gold_usd}</span>
          <span className="up">▲ 0.35%</span>
        </div>

        <div className="divider">|</div>

        <div className="item">
          <span className="silver1">SILVER USD</span>
          <span>{prices.silver_usd}</span>
          <span className="down">▼ 0.21%</span>
        </div>

        <div className="divider">|</div>

        <div className="item">
          <span className="usd">USD/INR</span>
          <span>{prices.usd_inr}</span>
          <span className="up">▲ 0.12%</span>
        </div>

      </div>

      {/* RIGHT SIDE TIME */}
      <div className="updated">
        Updated: {updateTime}
      </div>

    </div>
  );
}