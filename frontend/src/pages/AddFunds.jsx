import { useState } from "react";

import "./AddFunds.css";

export default function AddFunds() {

  const [amount, setAmount] =
    useState("");

  const [loading, setLoading] =
    useState(false);



  // ================= ADD FUNDS =================

  const addFunds = async () => {

    // VALIDATION

    if (!amount || amount <= 0) {

      alert(
        "Enter valid amount ❌"
      );

      return;

    }


    const user = JSON.parse(
      localStorage.getItem("user")
    );


    try {

      setLoading(true);


      const res = await fetch(

        "http://localhost:5000/api/auth/add-funds",

        {

          method: "POST",

          headers: {

            "Content-Type":
              "application/json",

          },

          body: JSON.stringify({

            user_id: user.id,

            amount: amount,

          }),

        }

      );


      const data =
        await res.json();


      // SUCCESS

      alert(data.message);


      // UPDATE LOCAL STORAGE WALLET

      const updatedUser = {

        ...user,

        wallet_balance:

          Number(user.wallet_balance) +

          Number(amount)

      };


      localStorage.setItem(

        "user",

        JSON.stringify(updatedUser)

      );


      // REDIRECT

      window.location.href =
        "/book";


    } catch (err) {

      console.log(err);

      alert(
        "Add funds failed ❌"
      );

    } finally {

      setLoading(false);

    }

  };



  return (

    <div className="addfunds-container">

      <div className="addfunds-card">

        <h1 className="addfunds-title">

          Add Funds

        </h1>


        <p className="addfunds-subtitle">

          Your wallet balance is insufficient.

        </p>


        {/* AMOUNT */}

        <input

          type="number"

          placeholder="Enter Amount"

          value={amount}

          onChange={(e) =>
            setAmount(
              e.target.value
            )
          }

          className="addfunds-input"

        />


        {/* BUTTON */}

        <button

          onClick={addFunds}

          disabled={!amount || loading}

          className="addfunds-button"

        >

          {

            loading

              ? "Processing..."

              : "Add Funds"

          }

        </button>

      </div>

    </div>

  );

}