// import { useState } from "react";

// import "./Deposit.css";

// export default function Deposit() {

//   const user = JSON.parse(
//     localStorage.getItem("user")
//   );

//   const [amount, setAmount] =
//     useState("");

//   const [txnId, setTxnId] =
//     useState("");

//   const [loading, setLoading] =
//     useState(false);

//   // ✅ SUBMIT DEPOSIT

//   const submitDeposit =
//     async () => {

//       // VALIDATION

//       if (
//         !amount ||
//         !txnId
//       ) {

//         alert(
//           "Fill all fields ❌"
//         );

//         return;

//       }

//       try {

//         setLoading(true);

//         const res = await fetch(

//           "http://localhost:5000/api/auth/add-funds",

//           {

//             method: "POST",

//             headers: {

//               "Content-Type":
//                 "application/json"

//             },

//             body: JSON.stringify({

//               user_id:
//                 user.id,

//               amount:
//                 amount,

//               transaction_id:
//                 txnId

//             })

//           }

//         );

//         const data =
//           await res.json();

//         alert(
//           data.message
//         );

//         // ✅ UPDATE LOCAL STORAGE

//         const updatedUser = {

//           ...user,

//           wallet_balance:

//             Number(
//               user.wallet_balance
//             )

//             +

//             Number(amount)

//         };

//         localStorage.setItem(

//           "user",

//           JSON.stringify(
//             updatedUser
//           )

//         );

//         // ✅ CLEAR INPUTS

//         setAmount("");

//         setTxnId("");

//         // ✅ REFRESH PAGE

//         window.location.reload();

//       }

//       catch (err) {

//         console.log(err);

//         alert(
//           "Deposit failed ❌"
//         );

//       }

//       finally {

//         setLoading(false);

//       }

//     };

//   return (

//     <div className="deposit-page">

//       <h1>Deposit</h1>

//       <div className="deposit-box">

//         <p>

//           Client ID:

//           <strong>
//             {user.user_id}
//           </strong>

//         </p>

//         {/* AMOUNT */}

//         <input

//           type="number"

//           placeholder="Enter Amount"

//           value={amount}

//           onChange={(e) =>

//             setAmount(
//               e.target.value
//             )

//           }

//         />

//         {/* BANK DETAILS */}

//         <div className="bank-box">

//           <h3>
//             Bank Details
//           </h3>

//           <p>
//             Bank: SBI
//           </p>

//           <p>
//             A/C: 123456789
//           </p>

//           <p>
//             IFSC: SBIN000001
//           </p>

//         </div>

//         {/* TRANSACTION ID */}

//         <input

//           type="text"

//           placeholder="Transaction ID"

//           value={txnId}

//           onChange={(e) =>

//             setTxnId(
//               e.target.value
//             )

//           }

//         />

//         {/* BUTTON */}

//         <button

//           onClick={submitDeposit}

//           disabled={loading}

//         >

//           {

//             loading

//               ? "Processing..."

//               : "Submit Deposit"

//           }

//         </button>

//       </div>

//     </div>

//   );


// }


import { useState } from "react";

import "./Deposit.css";

export default function Deposit() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // ✅ DYNAMIC BANK STYLE TRANSACTION ID

  const generateTxnId = () => {

    const banks = [

      "SBI",

      "HDFC",

      "ICICI",

      "AXIS",

      "KOTAK"

    ];

    // ✅ RANDOM BANK

    const randomBank =

      banks[
        Math.floor(
          Math.random() *
          banks.length
        )
      ];

    // ✅ RANDOM NUMBER

    const randomNumber =

      Math.floor(

        100000 +

        Math.random() * 900000

      );

    return `${randomBank}-${randomNumber}`;

  };

  const [amount, setAmount] =
    useState("");

  // ✅ AUTO GENERATED TXN

  const [txnId, setTxnId] =
    useState(generateTxnId());

  const [loading, setLoading] =
    useState(false);

  // ✅ SUBMIT DEPOSIT

  const submitDeposit =
    async () => {

      // ✅ VALIDATION

      if (
        !amount ||
        !txnId
      ) {

        alert(
          "Fill all fields ❌"
        );

        return;

      }

      try {

        setLoading(true);

        const res = await fetch(

          "http://localhost:5000/api/auth/add-funds",

          {

            method: "POST",

            headers: {

              "Content-Type":
                "application/json"

            },

            body: JSON.stringify({

              user_id:
                user.id,

              amount:
                amount,

              transaction_id:
                txnId

            })

          }

        );

        const data =
          await res.json();

        alert(
          data.message
        );

        // ✅ UPDATE LOCAL STORAGE

        const updatedUser = {

          ...user,

          wallet_balance:

            Number(
              user.wallet_balance
            )

            +

            Number(amount)

        };

        localStorage.setItem(

          "user",

          JSON.stringify(
            updatedUser
          )

        );

        // ✅ CLEAR INPUTS

        setAmount("");

        // ✅ NEW TXN ID

        setTxnId(
          generateTxnId()
        );

        // ✅ REFRESH PAGE

        // window.location.reload();
        window.location.href =
  "";

      }

      catch (err) {

        console.log(err);

        alert(
          "Deposit failed ❌"
        );

      }

      finally {

        setLoading(false);

      }

    };

  return (

    <div className="deposit-page">

      <h1>
        Deposit
      </h1>

      <div className="deposit-box">

        {/* CLIENT ID */}

        <p>

          Client ID:

          <strong>
            {user.user_id}
          </strong>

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

        />

        {/* TRANSACTION ID */}

        <input

          type="text"

          placeholder="Transaction ID"

          value={txnId}

          onChange={(e) =>

            setTxnId(
              e.target.value
            )

          }

        />

        {/* BANK DETAILS */}

        <div className="bank-box">

          <h3>
            Bank Details
          </h3>

          <p>
            Bank: SBI
          </p>

          <p>
            A/C: 123456789
          </p>

          <p>
            IFSC: SBIN000001
          </p>

        </div>

        {/* DESCRIPTION */}

        <div className="deposit-description">

          <h3>
            Deposit Instructions
          </h3>

          <p>

            1. Transfer money to
            the bank account above.

          </p>

          <p>

            2. Transaction ID is
            generated automatically.

          </p>

          <p>

            3. Wallet balance updates
            automatically after deposit.

          </p>

        </div>

        {/* BUTTON */}

        <button

          onClick={submitDeposit}

          disabled={loading}

        >

          {

            loading

              ? "Processing..."

              : "Submit Deposit"

          }

        </button>

      </div>

    </div>

  );

}