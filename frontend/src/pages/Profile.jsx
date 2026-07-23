// import {
//   useEffect,
//   useState,
//   useCallback
// } from "react";

// export default function Profile() {

//   const [wallet, setWallet] = useState(0);

//   const [orders, setOrders] = useState([]);

//   const [bookings, setBookings] = useState([]);

//   const [prices, setPrices] = useState({});

//   const [timeLeft, setTimeLeft] = useState("");

//   //const user =
//     //JSON.parse(localStorage.getItem("user"));

//   // ✅ FETCH ALL DATA
//   // useEffect(() => {

//   //   if (!user) {
  
//   //     window.location.href = "/login";
  
//   //     return;
//   //   }
  
//   //   loadData();
  
//   // }, [loadData, user]);
//   // ✅ TIMER
//   useEffect(() => {

//     if (bookings.length === 0) return;

//     const booking = bookings[0];

//     if (!booking.expires_at) {
//       setTimeLeft("No Active Timer");
//       return;
//     }

//     const timer = setInterval(() => {

//       const now = new Date().getTime();

//       const expiry =
//         new Date(booking.expires_at).getTime();

//       const distance = expiry - now;

//       if (distance <= 0) {

//         setTimeLeft("Expired");

//         clearInterval(timer);

//         return;
//       }

//       const hours = Math.floor(
//         (distance % (1000 * 60 * 60 * 24)) /
//         (1000 * 60 * 60)
//       );

//       const minutes = Math.floor(
//         (distance % (1000 * 60 * 60)) /
//         (1000 * 60)
//       );

//       const seconds = Math.floor(
//         (distance % (1000 * 60)) / 1000
//       );

//       setTimeLeft(
//         `${hours}h ${minutes}m ${seconds}s`
//       );

//     }, 1000);

//     return () => clearInterval(timer);

//   }, [bookings]);

//   const user =
//   JSON.parse(localStorage.getItem("user"));



// // ✅ LOAD DATA
// const loadData = useCallback(async () => {

//   try {

//     // WALLET
//     const walletRes = await fetch(
//       `http://localhost:5000/api/auth/wallet/${user.id}`
//     );

//     const walletData =
//       await walletRes.json();

//     setWallet(walletData.wallet_balance);

//     // ORDERS
//     const orderRes = await fetch(
//       `http://localhost:5000/api/order/user/${user.id}`
//     );

//     const orderData =
//       await orderRes.json();

//     setOrders(orderData);

//     // BOOKINGS
//     const bookingRes = await fetch(
//       `http://localhost:5000/api/booking/user/${user.id}`
//     );

//     const bookingData =
//       await bookingRes.json();

//     setBookings(bookingData);

//     // LIVE PRICES
//     const priceRes = await fetch(
//       "http://localhost:5000/prices"
//     );

//     const priceData =
//       await priceRes.json();

//     setPrices(priceData);

//   } catch (err) {

//     console.log(err);

//     alert("Dashboard fetch failed");

//   }

// }, [user]);



// // ✅ FETCH ALL DATA
// useEffect(() => {

//   if (!user) {

//     window.location.href = "/login";

//     return;
//   }

//   loadData();

// }, [loadData, user]);

//   return (
//     <div
//       style={{
//         background: "#0b0f19",
//         color: "white",
//         minHeight: "100vh",
//         padding: "20px",
//       }}
//     >

//       <h1>Bullion Dashboard</h1>

//       {/* TOP CARDS */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns:
//             "repeat(auto-fit,minmax(250px,1fr))",
//           gap: "20px",
//           marginTop: "30px",
//         }}
//       >

//         {/* WALLET */}
//         <div
//           style={{
//             background: "#111827",
//             padding: "20px",
//             borderRadius: "15px",
//           }}
//         >
//           <h3>Wallet Balance</h3>

//           <h1>₹{wallet}</h1>
//         </div>

//         {/* GOLD */}
//         <div
//           style={{
//             background: "#D4AF37",
//             color: "black",
//             padding: "20px",
//             borderRadius: "15px",
//           }}
//         >
//           <h3>Gold Price</h3>

//           <h1>
//             ${prices.gold_usd || "--"}
//           </h1>
//         </div>

//         {/* SILVER */}
//         <div
//           style={{
//             background: "#C0C0C0",
//             color: "black",
//             padding: "20px",
//             borderRadius: "15px",
//           }}
//         >
//           <h3>Silver Price</h3>

//           <h1>
//             ${prices.silver_usd || "--"}
//           </h1>
//         </div>

//       </div>

//       {/* TIMER */}
//       <div
//         style={{
//           background: "#fff3cd",
//           color: "black",
//           padding: "20px",
//           borderRadius: "15px",
//           marginTop: "30px",
//         }}
//       >

//         <h2>⏳ Active Booking Timer</h2>

//         <h1>
//           {timeLeft || "Loading timer..."}
//         </h1>

//         <p>
//           Complete payment before expiry.
//         </p>

//       </div>

//       {/* ACTIVE BOOKINGS */}
//       <h2 style={{ marginTop: "40px" }}>
//         Active Bookings
//       </h2>

//       {bookings.length === 0 && (
//         <p>No active bookings</p>
//       )}

//       {bookings.map((item) => (

//         <div
//           key={item.id}
//           style={{
//             background: "#111827",
//             padding: "20px",
//             borderRadius: "15px",
//             marginTop: "15px",
//           }}
//         >

//           <p>
//             <b>Order:</b> {item.order_id}
//           </p>

//           <p>
//             <b>Coin:</b> {item.coin_name}
//           </p>

//           <p>
//             <b>Total:</b> ₹{item.order_amount}
//           </p>

//           <p>
//             <b>Paid:</b> ₹{item.wallet_amount}
//           </p>

//           <p>
//             <b>Remaining:</b> ₹
//             {
//               Number(item.order_amount) -
//               Number(item.wallet_amount)
//             }
//           </p>

//           <p>
//             <b>Status:</b>{" "}

//             <span
//               style={{
//                 color: "#22c55e",
//               }}
//             >
//               {item.buying_status}
//             </span>
//           </p>

//           <p>
//             <b>Expires:</b>{" "}
//             {
//               item.expires_at
//                 ? new Date(
//                     item.expires_at
//                   ).toLocaleString()
//                 : "No expiry"
//             }
//           </p>

//         </div>

//       ))}

//       {/* RECENT ORDERS */}
//       <h2 style={{ marginTop: "40px" }}>
//         Recent Orders
//       </h2>

//       {orders.map((item) => (

//         <div
//           key={item.id}
//           style={{
//             background: "#111827",
//             padding: "20px",
//             borderRadius: "15px",
//             marginTop: "15px",
//           }}
//         >

//           <p>
//             <b>Order ID:</b> {item.order_id}
//           </p>

//           <p>
//             <b>Metal:</b> {item.metal_type}
//           </p>

//           <p>
//             <b>Total:</b> ₹{item.total_amount}
//           </p>

//           <p>
//             <b>Status:</b>{" "}

//             <span
//               style={{
//                 color:
//                   item.status === "completed"
//                     ? "#22c55e"
//                     : "#facc15",
//               }}
//             >
//               {item.status}
//             </span>
//           </p>

//         </div>

//       ))}

//     </div>
//   );
// }


import {
  useEffect,
  useState,
  useCallback
} from "react";

import "./Profile.css";
import { useNavigate } from "react-router-dom";

export default function Profile() {

  const navigate = useNavigate();

  const [wallet, setWallet] =
  useState({});

  const [orders, setOrders] =
    useState([]);

  const [bookings, setBookings] =
    useState([]);

  const [prices, setPrices] =
    useState({});

  const [timeLeft, setTimeLeft] =
    useState("");

    const [user] = useState(

      JSON.parse(
        localStorage.getItem("user")
      )
    
    );
    

  // TIMER
  useEffect(() => {

   
    // ✅ ONLY PENDING BOOKINGS

const activeBookings =

bookings.filter(

  (item) =>

    item.buying_status ===
      "pending"

    ||

    item.status ===
      "pending"

);

if (activeBookings.length === 0) {

setTimeLeft(
  "No Active Booking"
);

return;

}

const booking =
activeBookings[0];

      

      if (
        !booking.expires_at &&
        !booking.expiresAt
      ) {
      
        setTimeLeft(
          "No Active Timer"
        );
      
        return;
      
      }

    const timer =
      setInterval(() => {

        const now =
        new Date().getTime();

        const expiry =
        new Date(
      
          booking.expires_at ||
      
          booking.expiresAt
      
        ).getTime();

        const distance =
          expiry - now;

        if (distance <= 0) {

          setTimeLeft("Expired");

          clearInterval(timer);

          return;

        }

        const hours =
          Math.floor(
            (distance %
              (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
          );

        const minutes =
          Math.floor(
            (distance %
              (1000 * 60 * 60)) /
            (1000 * 60)
          );

        const seconds =
          Math.floor(
            (distance %
              (1000 * 60)) /
            1000
          );

        setTimeLeft(
          `${hours}h ${minutes}m ${seconds}s`
        );

      }, 1000);

    return () =>
      clearInterval(timer);

  }, [bookings]);

  // LOAD DATA
  const loadData =
    useCallback(async () => {

      try {

        // WALLET API
        const walletRes =
          await fetch(
            `http://localhost:5000/api/auth/wallet/${user.id}`
          );

        

        const walletData =
          await walletRes.json();
         

          setWallet(
            walletData || {}
          );

        // ORDERS API
        const orderRes =
          await fetch(
            `http://localhost:5000/api/order/user/${user.id}`
          );

        const orderData =
          await orderRes.json();

          setOrders(
            Array.isArray(orderData)
              ? orderData
              : []
          );

        // BOOKINGS API
        const bookingRes =
          await fetch(
            `http://localhost:5000/api/booking/user/${user.id}`
          );

        const bookingData =
          await bookingRes.json();

          setBookings(
            Array.isArray(bookingData)
              ? bookingData
              : []
          );

        // LIVE PRICE API
        const priceRes =
          await fetch(
            "http://localhost:5000/prices"
          );

        const priceData =
          await priceRes.json();

        setPrices(priceData);
       
      }

      catch (err) {

        console.error(
          "PROFILE ERROR:",
          err
        );

        alert(
          "Dashboard fetch failed"
        );

      }

    }, [user.id]);

  // FETCH ALL DATA
  useEffect(() => {

    if (!user) {

      window.location.href =
        "/login";

      return;

    }

    loadData();

  }, [loadData,user]);

  return (

    <div className="profile-page">

      <h1>
        Bullion Dashboard
      </h1>

      {/* TOP CARDS */}
      <div className="profile-grid">

        {/* WALLET */}
        <div className="profile-card">

          <h3>
            Wallet Balance
          </h3>

          <h1>
          ₹{wallet?.wallet_balance || 0}
          </h1>

        </div>

        {/* GOLD */}
        <div className="profile-card gold-card">

          <h3>
            Gold Price
          </h3>

          <h1>
            $
            {
              prices.gold_usd
              || "--"
            }
          </h1>

        </div>

        {/* SILVER */}
        <div className="profile-card silver-card">

          <h3>
            Silver Price
          </h3>

          <h1>
            $
            {
              prices.silver_usd
              || "--"
            }
          </h1>

        </div>

      </div>

      {/* TIMER */}
      <div className="timer-box">

        <h2>
          ⏳ Active Booking Timer
        </h2>

        <h1>
  {timeLeft}
</h1>

      </div>

      {/* ACTIVE BOOKINGS */}
      <h2
  style={{
    marginTop: "40px"
  }}
>
  Active Bookings
</h2>

{
  bookings.filter(

    (item) =>

      item.buying_status ===
        "pending"

      ||

      item.status ===
        "pending"

  ).length === 0 ? (

    <p>
      No active bookings
    </p>

  ) : (

    bookings

      .filter(

        (item) =>

          item.buying_status ===
            "pending"

          ||

          item.status ===
            "pending"

      )

      .map((item) => (

        <div
          key={item.id}
          className="profile-card"
          style={{
            marginTop: "15px"
          }}
        >

          <p>
            <b>Order:</b>{" "}
            {item.order_id}
          </p>

          <p>
            <b>Coin:</b>{" "}
            {item.coin_name}
          </p>

          <p>
            <b>Total:</b>{" "}
            ₹{item.order_amount}
          </p>

          <p>
            <b>Paid:</b>{" "}
            ₹{item.wallet_amount}
          </p>

          <p>
  <b>Remaining:</b>{" "}
  ₹
  {Math.max(
    0,
    Number(item.order_amount) -
    Number(item.wallet_amount)
  ).toFixed(2)}
</p>

<button
  className="pay-btn"
  onClick={() => navigate("/pending-orders")}
>
  Go to Pending Orders
</button>

        </div>

      ))

  )
}

      {/* RECENT ORDERS */}
      <h2
        style={{
          marginTop: "40px"
        }}
      >
        Recent Orders
      </h2>

      {
        orders.map((item) => (

          <div
            key={item.id}
            className="profile-card"
            style={{
              marginTop: "15px"
            }}
          >

            <p>
              <b>Order ID:</b>
              {" "}
              {item.order_id}
            </p>

            <p>
              <b>Metal:</b>
              {" "}
              {item.metal_type}
            </p>

            <p>
              <b>Total:</b>
              {" "}
              ₹{item.total_amount}
            </p>

          </div>

        ))
      }

    </div>

  );

}