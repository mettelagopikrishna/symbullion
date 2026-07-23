import React, { useState, useEffect } from "react";
import "./TradeSection.css";
import gold05 from "../assets/images/gold0.5.png";

import gold2 from "../assets/images/gold2gm.png";
import { useNavigate } from "react-router-dom";

import silver10 from "../assets/images/s5.jpeg";
import silver20 from "../assets/images/silver20.jpeg";
import silver50 from "../assets/images/silver50.png";
import silver100 from "../assets/images/silver100.jpeg";

export default function TradeSection() {

  const navigate = useNavigate();

  const [goldPrice, setGoldPrice] = useState(0);
  const [silverPrice, setSilverPrice] = useState(0);
//const [loading, setLoading] = useState(true);
  const [goldQty, setGoldQty] = useState(10);
  const [silverQty, setSilverQty] = useState(250);


  const [tab, setTab] = useState("gold");
  const goldImages = {
    0.5: gold05,
    1: gold2,
    2: gold2,
    3: gold2,
    5: gold2   // or create gold5 if you have
  };
  
  const silverImages = {
    10: silver10,
    20: silver20,
    50: silver50,
    100: silver100
  };
  // 🔥 API CALL
  
 // eslint-disable-next-line react-hooks/exhaustive-deps
useEffect(() => {
  const fetchPrices = async () => {
    try {
      const res = await fetch("http://localhost:5000/prices");
      const data = await res.json();

      const troyOunce = 31.1035;

      const goldUSD = parseFloat(data.gold_usd?.replace(/,/g, "")) || 0;
      const silverUSD = parseFloat(data.silver_usd?.replace(/,/g, "")) || 0;
      const usdInr = parseFloat(data.usd_inr) || 0;

      const goldBase = (goldUSD * usdInr) / troyOunce;
      const goldFinal =
        goldBase + goldBase * 0.06 + (goldBase * 1.06) * 0.03;

      const silverBase = (silverUSD * usdInr) / troyOunce;
      const silverFinal =
        (silverBase + silverBase * 0.06 + (silverBase * 1.06) * 0.03) * 1000;

      setGoldPrice(Math.round(goldFinal));
      setSilverPrice(Math.round(silverFinal));

    } catch (err) {
      console.log("API error:", err);
    }
  };

  fetchPrices();
  const interval = setInterval(fetchPrices, 10000);
  return () => clearInterval(interval);

}, []);
  
  
  // CALCULATIONS
  const goldTotal = goldQty * goldPrice;
  const silverPerGram = silverPrice / 1000;
  ///const silverTotal = silverQty * silverPerGram;
  const silverTotal = Math.round(silverQty * silverPerGram);


 // const format = (num) => `₹ ${num.toLocaleString("en-IN")}`;

  return (
    <div className="trade-container">

 
      {/* ===== GOLD ===== */}
      <div className="card gold">
        <h2 className="goldTitle">Buy Gold (Bars)</h2>
        <p>Quantity in multiples of 10 grams</p>
        
        <div className="qty-row">
  <span>Quantity</span>

  <select
    value={goldQty}
    onChange={(e) => setGoldQty(Number(e.target.value))}
  >
    {[10, 20, 50, 100].map((q) => (
      <option key={q} value={q}>
        {q} g
      </option>
    ))}
  </select>
</div>

        <div className="row">
  <span>Price per gm:</span>
  <span>₹{goldPrice}</span>
</div>

<div className="row total">
  <span>Total:</span>
  <span>₹{goldTotal}</span>
</div>

        {/* ✅ GOLD BUTTON */}
        {/* <button className="gold-btn">Book Gold</button> */}

        {/* <button 
  className="gold-btn"
  onClick={() => navigate("/book")}
>
  Book Gold
</button> */}
      <button
  className="gold-btn"

  onClick={() => {

    const newOrder = {

      metal_type: "gold",

      grams: goldQty,

      price_per_gram:
        goldPrice,

      total:
        goldTotal,

      advance:
        Math.round(
          goldTotal * 0.2
        )

    };

    console.log(
      "GOLD ORDER:",
      newOrder
    );

    localStorage.setItem(

      "selectedOrder",

      JSON.stringify(newOrder)

    );

    navigate("/book");

  }}

>
  Book Gold
</button>
    


        <small>✓ 20% advance from wallet required</small>
        <small>⏱ 4 hours to complete payment</small>
      </div>


      {/* ===== SILVER ===== */}
      <div className="card silver">
        <h2>Buy Silver (Bars)</h2>
        <p>Minimum 250 grams and multiples thereafter</p>

        <div className="qty-row">
  <span>Quantity</span>

  <select
    value={silverQty}
    onChange={(e) => setSilverQty(Number(e.target.value))}
  >
    {[250, 500, 1000].map((q) => (
      <option key={q} value={q}>
        {q === 1000 ? "1 kg" : `${q} g`}
      </option>
    ))}
  </select>
</div>
        <div className="row">
  <span>Price per kg:</span>
  <span>₹{silverPrice}</span>
</div>

<div className="row total">
  <span>Total:</span>
  <span>₹{silverTotal}</span>
</div>

        {/* ✅ SILVER BUTTON */}
        {/* <button className="silver-btn">Book Silver</button> */}
        {/* <button
  className="silver-btn"
  onClick={() =>
    navigate("/book/silver")
  }
>
  Book Silver
</button> */}

        <button
  className="silver-btn"

  onClick={() => {

    const newOrder = {

      metal_type: "silver",

      grams: silverQty,

      price_per_gram:
        silverPerGram,

      total:
        silverTotal,

      advance:
        Math.round(
          silverTotal * 0.2
        )

    };

    console.log(
      "SILVER ORDER:",
      newOrder
    );

    localStorage.setItem(

      "selectedOrder",

      JSON.stringify(newOrder)

    );

    navigate("/book/silver");

  }}

>
  Book Silver
</button>

        <small>✓ 20% advance from wallet required</small>
        <small>⏱ 4 hours to complete payment</small>
      </div>


      {/* COINS */}
<div className="card coins gold">
<div className="tabs-text">
  <span
    className={tab === "gold" ? "active gold-text" : ""}
    onClick={() => setTab("gold")}
  >
    Gold Coins
  </span>
 
  <span
    className={tab === "silver" ? "active silver-text" : ""}
    onClick={() => setTab("silver")}
  >
    Silver Coins
  </span>
</div>

<hr className={tab === "gold" ? "hr-gold" : "hr-silver"} />

<div className="coins-grid">

  {(tab === "gold"
    ? [0.5, 1, 2, 5]          // ✅ GOLD
    : [10, 20, 50, 100]       // ✅ SILVER
  ).map((g) => (

    <div
      key={g}
      className={`coin ${tab === "silver" ? "silver" : ""}`}
    >

<img
  src={
    tab === "gold"
      ? goldImages[g]
      : silverImages[g]
  }
  alt="coin"
/>


  <p className="coin-weight">{g} gm</p>
 {/* 🔥 ADD THIS */}
<p className="coin-type">
    {tab === "gold" ? "Gold Coin" : "Silver Coin"}
  </p>

      <p>
      ₹{
  tab === "gold"
    ? goldPrice * g
    : Math.round(silverPerGram * g)
}
      </p>

      {/* <button>Buy Now</button> */}
      <button
  onClick={() =>

    navigate(

      tab === "gold"

        ? "/coins/gold"

        : "/coins/silver"

    )

  }
>
  Buy Now
</button>

    </div>

  ))}

</div>

</div>

    </div>
  );
}