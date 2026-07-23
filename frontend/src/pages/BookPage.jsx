import {
  useEffect,
  useState,
  useRef
} from "react";
import LoginPopup from "../components/LoginPopup";

import {
  useNavigate,
  useLocation
} from "react-router-dom";
import "./BookPage.css";

async function safeParse(res) {

  

  const text =
    await res.text();

  try {

    return JSON.parse(text);

  } catch {

    throw new Error(
      "Server JSON error"
    );

  }

}

export default function BookPage() {

  const navigate =
    useNavigate();

    const location = useLocation();  

    const isSilver =
    location.pathname.includes(
      "silver"
    );

  const isCoin =
    location.pathname.includes(
      "coins"
    );

  const metalType =
    isSilver
      ? "silver"
      : "gold";

  const pageTitle =
    isCoin
      ? `${metalType} Coins`
      : `Book ${metalType}`;

  const hasFetched =
    useRef(false);

  const [order, setOrder] =
    useState(null);

  const [wallet, setWallet] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [buying, setBuying] =
    useState(false);

  const [canBuy, setCanBuy] =
    useState(false);

    
    const [showPopup, setShowPopup] =
  useState(false);

  // ✅ PAGE LOAD
  useEffect(() => {

    const run = async () => {

      if (hasFetched.current)
        return;

      hasFetched.current = true;

      try {

        // ✅ USER
        const savedUser =
          localStorage.getItem(
            "user"
          );

        // ✅ NOT LOGIN
        if (!savedUser) {

          setShowPopup(true);
        
          return;
        }

        const user =
          JSON.parse(savedUser);

          const selectedOrder = JSON.parse(
            localStorage.getItem("selectedOrder")
          );
          
          if (!selectedOrder) {
            alert("Please select quantity");
            navigate("/");
            return;
          }
          
          setOrder({
            orderId: null,
            total: selectedOrder.total,
            required: selectedOrder.advance,
            expiresAt: null
          });

        // ✅ KYC CHECK
        const kycRes =
          await fetch(
            `http://localhost:5000/api/kyc/status/${user.id}`
          );

        const kyc =
          await safeParse(
            kycRes
          );

        // ❌ KYC NOT DONE
        if (
          !kyc.kyc_completed
        ) {

          alert(
            "Please complete KYC"
          );

          navigate("/kyc");

          return;
        }

        

        // ✅ WALLET
        const walletRes =
          await fetch(
            `http://localhost:5000/api/auth/wallet/${user.id}`
          );

        const walletData =
          await safeParse(
            walletRes
          );

        console.log(
          "WALLET:",
          walletData
        );

        setWallet(
          walletData.wallet_balance
        );

        // ✅ CHECK 20%
        if (

          Number(
            walletData.wallet_balance
          ) >=
        
          Number(
            selectedOrder.advance
          )
        
        

        ) {

          setCanBuy(true);

        } else {

          setCanBuy(false);

        }

      } catch (err) {

        console.log(err);

        alert(
          err.message
        );

      } finally {

        setLoading(false);

      }

    };

    run();

  }, [navigate, metalType]);
 
  
   
  // ✅ BUY
  const buy = async () => {

    if (buying) return;

    setBuying(true);

    try {

      const user =
        JSON.parse(
          localStorage.getItem(
            "user"
          )
        );
        const selectedOrder = JSON.parse(
          localStorage.getItem("selectedOrder")
        );

        if (!selectedOrder) {

          alert(
            "Please select gold quantity"
          );
        
          navigate("/");
        
          return;
        }

        setOrder({
          orderId: null,
          total: selectedOrder.total,
          required: selectedOrder.advance,
          expiresAt: null
        });
        
        const orderRes = await fetch(
          "http://localhost:5000/api/order/create",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              user_id: user.id,
              metal_type: metalType,
              grams: selectedOrder.grams,
              price_per_gram: selectedOrder.price_per_gram
            })
          }
        );
        
        const orderData = await safeParse(orderRes);
        
        if (!orderRes.ok) {
          throw new Error(orderData.message);
        }
      const res =
        await fetch(
          "http://localhost:5000/api/booking/buy",
          {

            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },
            
            body: JSON.stringify({

              user_id:
                user.id,
            
              // order_id:
              //   order.orderId,

              order_id: orderData.orderId,
            
              community_name:
                `${metalType} Booking`,
            
              coin_name:
            
                metalType === "silver"
            
                  ? "Silver"
            
                  : "Gold"
            
            })

          }
        );

      const data =
        await safeParse(res);

      console.log(
        "BUY:",
        data
      );
      console.log(
        "USER DATA:",
        user
      );
          
      if (!res.ok) {

        throw new Error(
          data.message
        );

      }

      alert(
        "Purchase Successful ✅"
      );

      localStorage.removeItem(
        "order"
      );
      localStorage.removeItem(
        "selectedOrder"
      );
      navigate("/");

    } catch (err) {

      console.log(err);

      alert(
        err.message
      );

    } finally {

      setBuying(false);

    }

  };

  return (

    <div className="book-container">

      <div className="book-card">

      <h1
  className={
    metalType === "silver"
      ? "silver-title"
      : ""
  }
>
  {pageTitle}
</h1>

        {loading ? (

          <p>
            Loading...
          </p>

        ) : order ? (

          <>

          

            <div className="book-row">

              <span>
                Total
              </span>

              <span>
                ₹{order.total}
              </span>

            </div>

            <div className="book-row">

              <span>
                20% Advance
              </span>

              <span>
                ₹{order.required}
              </span>

            </div>

            <div className="book-row">

              <span>
                Wallet
              </span>

              <span>
                ₹{wallet}
              </span>

            </div>

           

            <button

              disabled={
                !canBuy ||
                buying
              }

              onClick={buy}

              className={
                canBuy
                  ? "buy-btn"
                  : "disable-btn"
              }

            >

              {buying

                ? "Processing..."

                : canBuy

                ? `Buy ${metalType}`

                  : "Insufficient Balance"}

            </button>

          </>

        ) : (

          <p>
            Failed to load order
          </p>

        )}

      </div>
      {
  showPopup && (

    <LoginPopup
      closePopup={() =>
        setShowPopup(false)
      }
    />

  )
}

    </div>

  );

}