


const express = require("express");

const router = express.Router();

const db = require("../db");

/* =========================
   DEPOSIT API
========================= */

router.post("/deposit", (req, res) => {

  const {

    user_id,

    amount,

    transaction_id

  } = req.body;

  db.query(

    `
    INSERT INTO deposits
    (
      user_id,
      amount,
      transaction_id
    )

    VALUES (?, ?, ?)
    `,

    [

      user_id,

      amount,

      transaction_id

    ],

    (err) => {

      if (err) {

        console.log(err);

        return res.json({

          success: false,

          message:
            "Deposit Failed"

        });

      }

      res.json({

        success: true,

        message:
          "Deposit Submitted ✅"

      });

    }

  );

});

/* =========================
   WALLET API
========================= */

router.get("/wallet/:userId", (req, res) => {

  const { userId } = req.params;

  db.query(

    `
    SELECT

      id,

      user_id,

      wallet_balance,

      gold_wallet,

      silver_wallet

    FROM users

    WHERE id = ?
    `,

    [userId],

    (err, result) => {

      if (err) {

        console.log(err);

        return res.json({

          success: false

        });

      }

      if (result.length === 0) {

        return res.json({

          success: false,

          message:
            "User Not Found"

        });

      }

      res.json(result[0]);

    }

  );

});



  

/* =========================
   WITHDRAW API
========================= */

router.post("/withdraw", (req, res) => {

  console.log("🔥 WITHDRAW API RUNNING");

  console.log(
    "BODY RECEIVED:",
    req.body
  );

  const {
    user_id,
    type,
    amount,
    transaction_id
  } = req.body;

  // ✅ VALIDATION

  if (
    !user_id ||
    !type ||
    !amount ||
    !transaction_id
  ) {

    return res.json({

      success: false,

      message:
        "All fields are required"

    });

  }

  // ✅ SELECT WALLET

  let walletColumn =
    "wallet_balance";

  if (
    type === "GOLD"
  ) {

    walletColumn =
      "gold_wallet";

  }

  if (
    type === "SILVER"
  ) {

    walletColumn =
      "silver_wallet";

  }

  console.log(
    "SELECTED WALLET:",
    walletColumn
  );

  // ✅ DUPLICATE TRANSACTION CHECK

  db.query(

    `
    SELECT id
    FROM withdraws
    WHERE transaction_id = ?
    `,

    [transaction_id],

    (dupErr, dupResult) => {

      if (dupErr) {

        console.log(
          "DUPLICATE ERROR:",
          dupErr
        );

        return res.json({

          success: false,

          message:
            "Duplicate Check Failed"

        });

      }

      if (
        dupResult.length > 0
      ) {

        return res.json({

          success: false,

          message:
            "Transaction Already Exists"

        });

      }
             // ✅ BLOCK WITHDRAW IF PENDING BOOKING EXISTS

db.query(

  `
  SELECT *
  FROM bookings
  WHERE user_id = ?
  AND buying_status = 'pending'
  AND expires_at > NOW()
  `,

  [user_id],

  (pendingErr, pendingRows) => {

    if (pendingErr) {

      console.log(pendingErr);

      return res.json({

        success: false,

        message:
          "Pending booking check failed"

      });

    }

    if (pendingRows.length > 0) {

      const remainingAmount =

        Number(
          pendingRows[0].order_amount
        )

        -

        Number(
          pendingRows[0].wallet_amount
        );

    //   return res.json({

    //     success: false,

    //     message:
    //       `Withdrawal blocked. Pending amount ₹${remainingAmount.toFixed(2)} exists.`

    //   });

    // }
    return res.json({

      success: false,
    
      message:
        `Active booking detected. Pending amount ₹${remainingAmount.toFixed(2)}. All withdrawals are temporarily disabled.`
    
    });
  }


      // ✅ CHECK USER BALANCE

      db.query(

        `
        SELECT
        ${walletColumn} AS balance
        FROM users
        WHERE id = ?
        `,

        [user_id],

        (err, result) => {

          if (err) {

            console.log(
              "BALANCE ERROR:",
              err
            );

            return res.json({

              success: false,

              message:
                "Database Error"

            });

          }

          if (
            result.length === 0
          ) {

            return res.json({

              success: false,

              message:
                "User Not Found"

            });

          }

          const balance =
            Number(
              result[0].balance
            );
          
            if (balance <= 0) {

              return res.json({
            
                success: false,
            
                message:
                  "Cannot withdraw amount. Wallet balance is negative."
            
              });
            
            }
  



    // ✅ CHECK USER BALANCE





          const withdrawAmount =
            Number(amount);

          console.log(
            "CURRENT BALANCE:",
            balance
          );

          console.log(
            "WITHDRAW AMOUNT:",
            withdrawAmount
          );

          // ✅ INSUFFICIENT BALANCE

          if (
            balance <
            withdrawAmount
          ) {

            return res.json({

              success: false,

              message:
                "Insufficient Balance"

            });

          }

          // ✅ INSERT WITHDRAW

          db.query(

            `
            INSERT INTO withdraws
            (
              user_id,
              type,
              amount,
              transaction_id
            )

            VALUES (?, ?, ?, ?)
            `,

            [
              user_id,
              type,
              withdrawAmount,
              transaction_id
            ],

            (err2) => {

              if (err2) {

                console.log(
                  "INSERT ERROR:",
                  err2
                );

                return res.json({

                  success: false,

                  message:
                    "Withdraw Failed"

                });

              }

              // ✅ UPDATE WALLET

              // db.query(

              //   `
              //   UPDATE users

              //   SET ${walletColumn} =
              //   ${walletColumn} - ?

              //   WHERE id = ?
              //   `,

              //   [
              //     withdrawAmount,
              //     user_id
              //   ],

              //   (err3, updateResult) => {

              //     if (err3) {

              //       console.log(
              //         "UPDATE ERROR:",
              //         err3
              //       );

              //       return res.json({

              //         success: false,

              //         message:
              //           "Wallet Update Failed"

              //       });

              //     }

              //     console.log(
              //       "UPDATE RESULT:",
              //       updateResult
              //     );

              const newBalance = balance - withdrawAmount;

let updateQuery;
let values;

if (walletColumn === "wallet_balance") {

  updateQuery = `
    UPDATE users
    SET
      wallet_balance = ?,
      authorized_limit = ?
    WHERE id = ?
  `;

  values = [
    newBalance,
    newBalance * 5,
    user_id
  ];

} else {

  updateQuery = `
    UPDATE users
    SET ${walletColumn} = ${walletColumn} - ?
    WHERE id = ?
  `;

  values = [
    withdrawAmount,
    user_id
  ];
}

db.query(
  updateQuery,
  values,
  (err3, updateResult) => {

    if (err3) {

      console.log("UPDATE ERROR:", err3);

      return res.json({
        success: false,
        message: "Wallet Update Failed"
      });
    }

    return res.json({
      success: true,
      message: "Withdraw Successful ✅",
      transaction_id,
      wallet_type: walletColumn,
      amount: withdrawAmount
    });

  
                  // // ✅ SUCCESS RESPONSE

                  // return res.json({

                  //   success: true,

                  //   message:
                  //     "Withdraw Successful ✅",

                  //   transaction_id,

                  //   wallet_type:
                  //     walletColumn,

                  //   amount:
                  //     withdrawAmount

                  // });

                }

              );

            }

          );

        }

      );

    }

  );

});

      

// ✅ GET PENDING BOOKINGS
router.get(

  "/pending-orders/:userId",

  (req, res) => {

    const { userId } =
      req.params;

    db.query(

      `
      SELECT

      id,
    
      coin_name AS type,
    
      grams AS quantity,
    
      wallet_amount,
    
      order_amount,
    
      (order_amount - wallet_amount) AS pending_amount,
    
      payment_status,
    
      buying_status AS status,
    
      created_at
    
    FROM bookings
    
    WHERE user_id=?
    
    ORDER BY id DESC
      `,

      [userId],

      (err, result) => {

        if (err) {

          console.log(err);

          return res.status(500).json({

            message:
              "DB Error"

          });

        }

        console.log(
          "PENDING BOOKINGS:",
          result
        );

        res.json(result);

      }

    );

  }

);

});

module.exports = router;