// import React from "react";
// import "./BottomSection.css";

// import mmtc from "../assets/images/mmtc.png";
// import augmont from "../assets/images/augmont.png";

// export default function BottomSection() {
//   return (
//     <div className="bs-container">

//       {/* LEFT SIDE */}
//       <div className="bs-features-bar">

//         <div className="bs-item">
//           <div className="bs-row">
//             <span className="icon">✔</span>
//             <span className="title">Certified Products</span>
//           </div>
//           <small className="desc">BIS hallmarked & certified</small>
//         </div>

//         <div className="bs-item">
//           <div className="bs-row">
//             <span className="icon">🔁</span>
//             <span className="title">Easy Buy & Sell</span>
//           </div>
//           <small className="desc">Hassle-free experience</small>
//         </div>

//         <div className="bs-item">
//           <div className="bs-row">
//             <span className="icon">💳</span>
//             <span className="title">Secure Payments</span>
//           </div>
//           <small className="desc">UPI & wallet payments</small>
//         </div>

//         <div className="bs-item">
//           <div className="bs-row">
//             <span className="icon">🎧</span>
//             <span className="title">24/7 Support</span>
//           </div>
//           <small className="desc">We are here to help</small>
//         </div>

//       </div>

//       {/* RIGHT SIDE */}
//       <div className="bs-partners">

//         <div className="bs-partner-text">
//           <p>Trusted by India.</p>
//           <p>Partnered with purity.</p>
//         </div>

//         <div className="bs-logos">

//   {/* MMTC */}
//   <div className="bs-logo-item">
//     <img src={mmtc} alt="MMTC-PAMP" />
//     <div className="bs-logo-text">
//       <span className="logo-title">MMTC-PAMP</span>
//       <small>Swiss Excellence. Made in India</small>
//     </div>
//   </div>

//   {/* AUGMONT */}
//   <div className="bs-logo-item">
//     <img src={augmont} alt="Augmont" />
//     <div className="bs-logo-text">
//       <span className="logo-title">AUGMONT</span>
//       <small>GOLD FOR ALL</small>
//     </div>
//   </div>

// </div>

//       </div>

//     </div>
//   );
// }


import React from "react";
import "./BottomSection.css";

import mmtc from "../assets/images/mmtc.png";
import augmont from "../assets/images/augmont.png";

export default function BottomSection() {

  // ✅ FEATURES DATA
  const features = [
    {
      icon: "✔",
      title: "Certified Products",
      desc: "BIS hallmarked & certified"
    },
    {
      icon: "🔁",
      title: "Easy Buy & Sell",
      desc: "Hassle-free experience"
    },
    {
      icon: "💳",
      title: "Secure Payments",
      desc: "UPI & wallet payments"
    },
    {
      icon: "🎧",
      title: "24/7 Support",
      desc: "We are here to help"
    }
  ];

  // ✅ PARTNERS DATA
  const partners = [
    {
      img: mmtc,
      title: "MMTC-PAMP",
      desc: "Swiss Excellence. Made in India"
    },
    {
      img: augmont,
      title: "AUGMONT",
      desc: "GOLD FOR ALL"
    }
  ];

  return (
    <div className="bs-container">

      {/* LEFT SIDE */}
      <div className="bs-features-bar">
        {features.map((item, index) => (
          <div key={index} className="bs-item">
            <div className="bs-row">
              <span className="icon">{item.icon}</span>
              <span className="title">{item.title}</span>
            </div>
            <small className="desc">{item.desc}</small>
          </div>
        ))}
      </div>

      {/* RIGHT SIDE */}
      <div className="bs-partners">

        <div className="bs-partner-text">
          <p>Trusted by India.</p>
          <p>Partnered with purity.</p>
        </div>

        <div className="bs-logos">
          {partners.map((p, i) => (
            <div key={i} className="bs-logo-item">
              <img src={p.img} alt={p.title} />
              <div className="bs-logo-text">
                <span className="logo-title">{p.title}</span>
                <small>{p.desc}</small>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}