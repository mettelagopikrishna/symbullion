import { useEffect, useState ,useRef} from "react";
import "./LiveBullion.css";

import goldIcon from "../assets/icons/gold.jpg";
import silverIcon from "../assets/icons/silver.png";
import bgImage from "../assets/images/gold.png";




export default function LiveBullion() {
  const prevGoldRef = useRef(0);
const prevSilverRef = useRef(0);

const [goldTrend, setGoldTrend] = useState("same");
const [silverTrend, setSilverTrend] = useState("same");
  const [prices, setPrices] = useState({
    gold_usd: "--",
    silver_usd: "--",
    usd_inr: "--",
  });

  const API_URL = "http://localhost:5000/prices";

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setPrices(data);
      } catch (err) {
        console.log("Error:", err);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 10000);
    return () => clearInterval(interval);
  }, []);
//  // ===== CALCULATIONS =====
// const troyOunce = 31.1035;

// const goldUSD = parseFloat(prices.gold_usd?.replace(/,/g, "")) || 0;
// const silverUSD = parseFloat(prices.silver_usd?.replace(/,/g, "")) || 0;
// const usdInr = parseFloat(prices.usd_inr) || 0;

// /* ===== GOLD (PER GRAM) ===== */
// // STEP 1
// const goldX = (goldUSD * usdInr) / troyOunce;

// // STEP 2 (6% duty)
// const goldY = goldX * 0.06;

// // STEP 3
// const goldZ = goldX + goldY;

// // STEP 4 (3% GST)
// const goldGST = goldZ * 0.03;

// // FINAL GOLD (1 GM)
// const finalGold = goldZ + goldGST;

// const goldSell = finalGold.toFixed(0);
// const goldBuy = (finalGold - 150).toFixed(0);


// /* ===== SILVER (PER KG) ===== */
// // STEP 1
// const silverX = (silverUSD * usdInr) / troyOunce;

// // STEP 2 (6%)
// const silverY = silverX * 0.06;

// // STEP 3
// const silverZ = silverX + silverY;

// // STEP 4 (GST 3%)
// const silverGST = silverZ * 0.03;

// // FINAL SILVER (PER KG)
// const finalSilver = (silverZ + silverGST) * 1000;

// const silverSell = finalSilver.toFixed(0);
// const silverBuy = (finalSilver - 4000).toFixed(0);


// ===== CALCULATIONS FIRST =====
const troyOunce = 31.1035;

const goldUSD = parseFloat(prices.gold_usd?.replace(/,/g, "")) || 0;
const silverUSD = parseFloat(prices.silver_usd?.replace(/,/g, "")) || 0;
const usdInr = parseFloat(prices.usd_inr) || 0;

const goldX = (goldUSD * usdInr) / troyOunce;
const goldY = goldX * 0.06;
const goldZ = goldX + goldY;
const goldGST = goldZ * 0.03;
const finalGold = goldZ + goldGST;

const goldSell = finalGold.toFixed(0);
const goldBuy = (finalGold - 150).toFixed(0);

const silverX = (silverUSD * usdInr) / troyOunce;
const silverY = silverX * 0.06;
const silverZ = silverX + silverY;
const silverGST = silverZ * 0.03;

const finalSilver = (silverZ + silverGST) * 1000;

const silverSell = finalSilver.toFixed(0);
const silverBuy = (finalSilver - 4000).toFixed(0);

// ✅ NOW useEffect (correct position)
useEffect(() => {
  const goldValue = Number(goldSell);
  const silverValue = Number(silverSell);

  if (goldValue > prevGoldRef.current) {
    setGoldTrend("up");
  } else if (goldValue < prevGoldRef.current) {
    setGoldTrend("down");
  } else {
    setGoldTrend("same");
  }

  if (silverValue > prevSilverRef.current) {
    setSilverTrend("up");
  } else if (silverValue < prevSilverRef.current) {
    setSilverTrend("down");
  } else {
    setSilverTrend("same");
  }

  prevGoldRef.current = goldValue;
  prevSilverRef.current = silverValue;

}, [goldSell, silverSell]);




  return (
    <div className="bullion-wrapper">

      {/* HERO LEFT */}
      <div
        className="bullion-left"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <h1>Live Bullion Prices</h1>
        <p>Real-time rates. Transparent pricing.</p>
      </div>

      {/* GOLD CARD */}
      <div className="bullion-card gold">
        <div className="card-header">
          <img src={goldIcon} alt="Gold" />
          <h3>GOLD 1 GM (INR)</h3>
        </div>

        <p className="label">Sell Price</p>
        {/* <h2>₹{goldSell}</h2> */}
        <h2 className={`price ${goldTrend}`}>
  ₹{goldSell}
</h2>

        <hr/>

        <p className="label">Buy Price</p>
        <h3 className="buy">₹{goldBuy}</h3>
      </div>

      {/* SILVER CARD */}
      <div className="bullion-card silver">
        <div className="card-header">
          <img src={silverIcon} alt="Silver" />
          <h3>SILVER 1 KG (INR)</h3>
        </div>

        <p className="label">Sell Price</p>
        {/* <h2>₹{silverSell}</h2> */}

        <h2 className={`price ${silverTrend}`}>
  ₹{silverSell}
</h2>

        <hr />

        <p className="label">Buy Price</p>
        <h3 className="buy">₹{silverBuy}</h3>
      </div>

      {/* RIGHT PANEL */}
      <div className="bullion-right">

  <div className="feature">
    <div className="icon">🔒</div>
    <div className="text">
      <span>100% Secure</span>
      <p>Safe & trusted transactions</p>
    </div>
  </div>

  <div className="feature">
    <div className="icon">📊</div>
    <div className="text">
      <span>Price Transparency</span>
      <p>Live & accurate pricing</p>
    </div>
  </div>

  <div className="feature">
    <div className="icon">✔</div>
    <div className="text">
      <span>Purity Assured</span>
      <p>Certified & hallmarked</p>
    </div>
  </div>

  <div className="feature">
    <div className="icon">🤝</div>
    <div className="text">
      <span>Trusted Partners</span>
      <p>MMTC-PAMP | Augmont</p>
    </div>
  </div>

</div>

  

    </div>
  );
}