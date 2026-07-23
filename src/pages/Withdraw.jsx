// // import { useState } from "react";
// // import "./Withdraw.css";

// // export default function Withdraw() {

// //   const user =
// //     JSON.parse(
// //       localStorage.getItem("user")
// //     );

// //   const [type, setType] =
// //     useState("INR");

// //   const [amount, setAmount] =
// //     useState("");

// //   const submitWithdraw =
// //     async () => {

// //       const res = await fetch(
// //         "http://localhost:5000/api/payment/withdraw",
// //         {
// //           method: "POST",

// //           headers: {
// //             "Content-Type":
// //               "application/json"
// //           },

// //           body: JSON.stringify({

// //             userId: user.id,

// //             type,

// //             amount

// //           })

// //         }
// //       );

// //       const data =
// //         await res.json();

// //       alert(data.message);

// //     };

// //   return (

// //     <div className="withdraw-page">

// //       <h1>Withdraw</h1>

// //       <div className="withdraw-box">

// //         <p>
// //           Client ID:
// //           <strong>
// //             {user.user_id}
// //           </strong>
// //         </p>

// //         <select
// //           onChange={(e) =>
// //             setType(
// //               e.target.value
// //             )
// //           }
// //         >

// //           <option value="INR">
// //             INR
// //           </option>

// //           <option value="GOLD">
// //             GOLD
// //           </option>

// //           <option value="SILVER">
// //             SILVER
// //           </option>

// //         </select>

// //         <input
// //           type="number"
// //           placeholder={
// //             type === "INR"
// //               ? "Enter Rs"
// //               : "Enter Grams"
// //           }
// //           onChange={(e) =>
// //             setAmount(
// //               e.target.value
// //             )
// //           }
// //         />

// //         <button
// //           onClick={submitWithdraw}
// //         >
// //           Submit Withdraw
// //         </button>

// //       </div>

// //     </div>

// //   );

// // }


// import { useState } from "react";

// import "./Withdraw.css";

// export default function Withdraw() {

//   const user = JSON.parse(
//     localStorage.getItem("user")
//   );

//   const [type, setType] =
//     useState("INR");

//   const [amount, setAmount] =
//     useState("");

//   const [loading, setLoading] =
//     useState(false);

//   // ✅ GENERATE TRANSACTION ID

//   const generateWithdrawTxn = () => {

//     const randomNumber =

//       Math.floor(

//         100000 +

//         Math.random() * 900000

//       );

//     return `WTD-${randomNumber}`;

//   };

//   // ✅ AUTO TXN ID

//   const [transactionId] =
//     useState(
//       generateWithdrawTxn()
//     );

//   // ✅ SUBMIT WITHDRAW

//   const submitWithdraw =
//     async () => {

      

//       // ✅ VALIDATION

//       if (!amount) {

//         alert(
//           "Enter amount ❌"
//         );

//         return;

//       }

//       try {

//         setLoading(true);

//         const res = await fetch(

//           "http://localhost:5000/api/payment/withdraw",

//           {

//             method: "POST",

//             headers: {

//               "Content-Type":
//                 "application/json"

//             },
            
//             body: JSON.stringify({

//               // ✅ FIXED

//               user_id:
//                 user.id,

//               type,

//               amount,

//               transaction_id:
//                 transactionId

//             })

//           }

//         );

//         const data =
//           await res.json();

//         // ✅ SUCCESS

//         alert(

//           `${data.message}

// Transaction ID:
// ${transactionId}`

//         );

//         // ✅ CLEAR INPUT

//         setAmount("");

//         // ✅ REFRESH

//         // window.location.reload();
//         window.location.href =
//   "";
//       }

//       catch (err) {

//         console.log(err);

//         alert(
//           "Withdraw failed ❌"
//         );

//       }

//       finally {

//         setLoading(false);

//       }

//     };

//   return (

//     <div className="withdraw-page">

//       <h1>
//         Withdraw
//       </h1>

//       <div className="withdraw-box">

//         {/* CLIENT ID */}

//         <p>

//           Client ID:

//           <strong>
//             {user.user_id}
//           </strong>

//         </p>

//         {/* TYPE */}

//         <select

//           value={type}

//           onChange={(e) =>

//             setType(
//               e.target.value
//             )

//           }

//         >

//           <option value="INR">
//             INR
//           </option>

//           <option value="GOLD">
//             GOLD
//           </option>

//           <option value="SILVER">
//             SILVER
//           </option>

//         </select>

//         {/* AMOUNT */}

//         <input

//           type="number"

//           placeholder={

//             type === "INR"

//               ? "Enter Rs"

//               : "Enter Grams"

//           }

//           value={amount}

//           onChange={(e) =>

//             setAmount(
//               e.target.value
//             )

//           }

//         />

//         {/* TRANSACTION ID */}

//         <input

//           type="text"

//           value={transactionId}

//           readOnly

//         />

//         {/* INFO */}

//         <div className="withdraw-info">

//           <p>

//             Withdraw transaction ID
//             is generated automatically.

//           </p>

//         </div>

//         {/* BUTTON */}

//         <button

//           onClick={submitWithdraw}

//           disabled={loading}

//         >

//           {

//             loading

//               ? "Processing..."

//               : "Submit Withdraw"

//           }

//         </button>

//       </div>

//     </div>

//   );

// }

import { useState } from "react";

import "./Withdraw.css";

export default function Withdraw() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [type, setType] =
    useState("INR");

  const [amount, setAmount] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // ✅ GENERATE TRANSACTION ID

  const generateWithdrawTxn = () => {

    const randomNumber =

      Math.floor(

        100000 +

        Math.random() * 900000

      );

    return `WTD-${randomNumber}`;

  };

  // ✅ AUTO TXN ID

  const [transactionId] =
    useState(
      generateWithdrawTxn()
    );

  // ✅ SUBMIT WITHDRAW

  const submitWithdraw =
    async () => {

      // ✅ VALIDATION

      if (!amount) {

        alert(
          "Enter amount ❌"
        );

        return;

      }

      try {

        setLoading(true);

        // ✅ DEBUG LOGS

        console.log(
          "LOCAL STORAGE USER:",
          user
        );

        console.log(
          "USER ID:",
          user.id
        );

        console.log(
          "WITHDRAW TYPE:",
          type
        );

        console.log(
          "AMOUNT:",
          amount
        );

        console.log(
          "TRANSACTION ID:",
          transactionId
        );

        console.log(
          "SENDING BODY:",
          {

            user_id:
              user.id,

            type,

            amount,

            transaction_id:
              transactionId

          }
        );

        const res = await fetch(

          "http://localhost:5000/api/payment/withdraw",

          {

            method: "POST",

            headers: {

              "Content-Type":
                "application/json"

            },

            body: JSON.stringify({

              user_id:
                user.id,

              type,

              amount,

              transaction_id:
                transactionId

            })

          }

        );

    
        if (!res.ok) {
        
          throw new Error(
            `HTTP ERROR ${res.status}`
          );
        
        }
        
        const data =
          await res.json();
        
        console.log(
          "API RESPONSE:",
          data
        );
        
        if (data.success) {
        
          alert(
        
            `${data.message}
        
        Transaction ID:
        ${transactionId}`
        
          );
        
          setAmount("");
        
        } else {
        
          alert(
        
            data.message ||
        
            "Withdraw failed ❌"
        
          );
        
        }
                

        // ✅ CLEAR INPUT

        setAmount("");

        // ✅ REDIRECT

        // window.location.href =
        //   "/profile";

      }

  
catch (err) {

  console.log(
    "FULL WITHDRAW ERROR:",
    err
  );

  alert(

    err.message ||

    "Withdraw failed ❌"

  );

}



      finally {

        setLoading(false);

      }

    };

  return (

    <div className="withdraw-page">

      <h1>
        Withdraw
      </h1>

      <div className="withdraw-box">

        {/* CLIENT ID */}

        <p>

          Client ID:

          <strong>
            {user.user_id}
          </strong>

        </p>

        {/* TYPE */}

        <select

          value={type}

          onChange={(e) =>

            setType(
              e.target.value
            )

          }

        >

          <option value="INR">
            INR
          </option>

          <option value="GOLD">
            GOLD
          </option>

          <option value="SILVER">
            SILVER
          </option>

        </select>

        {/* AMOUNT */}

        <input

          type="number"

          placeholder={

            type === "INR"

              ? "Enter Rs"

              : "Enter Grams"

          }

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

          value={transactionId}

          readOnly

        />

        {/* INFO */}

        <div className="withdraw-info">

          <p>

            Withdraw transaction ID
            is generated automatically.

          </p>

        </div>

        {/* BUTTON */}

        <button

          onClick={submitWithdraw}

          disabled={loading}

        >

          {

            loading

              ? "Processing..."

              : "Submit Withdraw"

          }

        </button>

      </div>

    </div>

  );

}