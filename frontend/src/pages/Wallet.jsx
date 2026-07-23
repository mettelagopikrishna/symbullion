import "./AddFunds.css";
import "./Wallet.css";

import {
  useEffect,
  useState
} from "react";

export default function Wallet() {
  const [user, setUser] = useState(null);

const [bookedGold, setBookedGold] =
  useState(0);

const [bookedSilver, setBookedSilver] =
  useState(0);

const [pendingAmount, setPendingAmount] =
  useState(0);

  useEffect(() => {

    const fetchWallet = async () => {
  
      const savedUser =
        JSON.parse(
          localStorage.getItem("user")
        );
  
      if (!savedUser) {
        return;
      }
  
      try {
  
        // WALLET API
  
        const res =
          await fetch(
            `http://localhost:5000/api/auth/wallet/${savedUser.id}`
          );
  
        const data =
          await res.json();
  
        console.log("WALLET DATA:", data);
  
        setUser({
  
          user_id:
            data.user_id,
  
          wallet_balance:
            data.wallet_balance,
  
          gold_wallet:
            data.gold_wallet,
  
          silver_wallet:
            data.silver_wallet,
  
          authorized_limit:
            data.authorized_limit
  
        });
  
        // PENDING ORDERS
  
        const pendingRes =
          await fetch(
            `http://localhost:5000/api/pending-orders/${savedUser.id}`
          );
  
        const pendingData =
          await pendingRes.json();
  
        console.log(
          "PENDING DATA:",
          pendingData
        );
  
        let totalGold = 0;
let totalSilver = 0;
let totalPending = 0;

pendingData.forEach((item) => {
  console.log("PENDING ITEM:", item);

  if (item.status === "pending") {

    // if (
    //   item.type &&
    //   item.type.toLowerCase() === "gold"
    // ) {

    //   totalGold +=
    //     Number(item.quantity || 0);

    // }

    // if (
    //   item.type &&
    //   item.type.toLowerCase() === "silver"
    // ) {

    //   totalSilver +=
    //     Number(item.quantity || 0);

    // }
    const metal = (
      item.type ||
      item.metal_type ||
      ""
    ).toLowerCase();
    
    if (metal === "gold") {
      totalGold += Number(
        item.quantity ||
        item.grams ||
        0
      );
    }
    
    if (metal === "silver") {
      totalSilver += Number(
        item.quantity ||
        item.grams ||
        0
      );
    }

  



    totalPending +=
      Number(item.pending_amount || 0);

  }

});

setBookedGold(totalGold);

setBookedSilver(totalSilver);

setPendingAmount(totalPending);
  
      }
  
      catch (err) {
  
        console.log(err);
  
      }
  
    };
  
    fetchWallet();
  
  }, []);
  return (

    <div className="wallet-page">

      <h1>Wallet</h1>

      <div className="wallet-card">

        <h3>Client ID</h3>

        <p>
          {user?.user_id}
        </p>

        <h3>INR Balance</h3>

        <p>

          ₹ {

            Number(
              user?.wallet_balance || 0
            ).toFixed(2)

          }

        </p>
        <h3>Authorized Limit</h3>

        <p>
₹ {
  Number(user?.authorized_limit || 0).toFixed(2)
}
</p>

<p>


</p>

<h3>Gold Balance</h3>

<p>
{
  bookedGold.toFixed(2)
} g
</p>

<h3>Silver Balance</h3>

<p>
{
  bookedSilver.toFixed(2)
} g
</p>

<h3>Outstanding Amount</h3>

<p>

₹ {

  pendingAmount.toFixed(2)

}

</p>

<h3>Status</h3>

<p>
{
  pendingAmount > 0
    ? `🟠 Payment Pending (₹${pendingAmount.toFixed(2)})`
    : "✅ No Active Booking - Withdrawals Allowed"
}
</p>

      </div>

    </div>

  );

}