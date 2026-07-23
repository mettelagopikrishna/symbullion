const express = require("express");
const router = express.Router();
const db = require("../db");



// ✅ BUY BOOKING
router.post("/buy", (req, res) => {
  
  
 // console.log("📥 BODY RECEIVED:", req.body);

  const {
    user_id,
    order_id,
    community_name,
    coin_name
  } = req.body;
  console.log("📥 BODY RECEIVED:", req.body);

  
  
  if (
    !user_id ||
    !order_id ||
    !community_name ||
    !coin_name
  ) {
    return res.status(400).json({
      message: "Missing fields"
    });
  }
  
  console.log(
    "USER ID RECEIVED:",
    user_id
  );
  
  db.query(
    
    "SELECT * FROM users WHERE id=?" ,
    [user_id],
    (err, userData) => {
      
      console.log(
        "USER DATA:",
        userData
      );



      if (err) {
        return res.status(500).json({
          message: "User DB error"
        });
      }

      if (userData.length === 0) {
        return res.status(404).json({
          message: "User not found"
        });
      }

    
     
      
      db.query(
        `
        SELECT *
        FROM bookings
        WHERE
          user_id = ?
          AND buying_status = 'pending'
          AND expires_at > NOW()
        `,
        [user_id],
        (pendingErr, pendingRows) => {
      
          if (pendingErr) {
            return res.status(500).json({
              message: "Pending booking check failed"
            });
          }
          if (pendingRows.length > 0) {

            const paidAmount =
              Number(pendingRows[0].wallet_amount || 0);
          
            const remainingAmount =
              Number(pendingRows[0].order_amount || 0)
              - paidAmount;
          
            return res.status(400).json({
          
              success: false,
          
              message:
                `Active booking detected.
          
          Paid: ₹${paidAmount.toFixed(2)}
          Remaining: ₹${remainingAmount.toFixed(2)}
          
          Please complete the payment first.`
          
            });
          
          }

          console.log("USER ID:", user_id);
console.log("PENDING BOOKINGS:", pendingRows.length);
console.log("PENDING DATA:", pendingRows);
      
        
          const user = userData[0];


          db.query(

            `
            SELECT *
            FROM orders
            WHERE order_id = ?
            `,
          
            [order_id],
          
            (orderErr, orderRows) => {
          
              if (orderErr) {
          
                return res.status(500).json({
                  message: "Order fetch failed"
                });
          
              }
          
              if (orderRows.length === 0) {
          
                return res.status(404).json({
                  message: "Order not found"
                });
          
              }
          
              const order = orderRows[0];
      
          // PUT YOUR EXISTING
          // SELECT * FROM orders CODE HERE
      
      
          

          const walletBalance = Number(
            String(user.wallet_balance)
              .replace(/,/g, "")
              .trim()
          );

         // ✅ BLOCK IF NEGATIVE

if (walletBalance < 0) {

  return res.status(400).json({

    message:
      "Outstanding balance exists. Please clear dues before placing another order."

  });

}

// ✅ CHECK AUTHORIZED LIMIT

// const availableLimit =

//   Number(user.authorized_limit || 0)

//   -

//   Number(user.utilized_limit || 0);

// if (

//   Number(order.total_amount)

//   >

//   availableLimit

// ) {

//   return res.status(400).json({

//     message:
//       "Authorized trading limit exceeded."

//   });

// }


console.log("========== LIMIT CHECK ==========");
console.log("User ID:", user.id);
console.log("Authorized Limit:", user.authorized_limit);
console.log("Utilized Limit:", user.utilized_limit);
console.log("Order Total:", order.total_amount);

const availableLimit =
  Number(user.authorized_limit || 0) -
  Number(user.utilized_limit || 0);

console.log("Available Limit:", availableLimit);
console.log("===============================");

if (Number(order.total_amount) > availableLimit) {
  return res.status(400).json({
    message: "Authorized trading limit exceeded."
  });
}
          
          const requiredAmount = Number(
            String(order.required_amount)
              .replace(/,/g, "")
              .trim()
          );
          
          console.log(
            "FINAL WALLET:",
            walletBalance
          );
          
          console.log(
            "FINAL REQUIRED:",
            requiredAmount
          );
          
          // if (
          //   walletBalance <
          //   requiredAmount
          // ) {
          
          //   return res.status(400).json({
          
          //     message:
          //       "Insufficient balance"
          
          //   });
          
          // }

          // const minimumRequired =
          // requiredAmount * 0.20;

          const minimumRequired =
Number(order.total_amount) * 0.20;
        
        if (
          walletBalance >= requiredAmount
        ) {
        
          console.log(
            "FULL PAYMENT MODE"
          );
        
        }
        else if (
          walletBalance >= minimumRequired
        ) {
        
          console.log(
            "20% MARGIN MODE"
          );
        
        }
        else {
        
          return res.status(400).json({
        
            message:
              "Insufficient Funds. Minimum 20% required."
        
          });
        
        }

          const newBalance =

          Number(user.wallet_balance)
        
          -
        
          Number(order.required_amount);

          

          // ✅ TIMER
          const expiresAt = new Date(
            Date.now() + 4 * 60 * 60 * 1000
          );

          // UPDATE WALLET
          // let updateQuery = "";
          // let values = [];

          // if (order.metal_type === "gold") {

          //   updateQuery = `
          //     UPDATE users
          //     SET
          //       wallet_balance = ?,
          //       gold_wallet = gold_wallet + ?,
          //       utilized_limit = utilized_limit + ?
          //     WHERE id = ?
          //   `;
          
          //   values = [
          //     Number(newBalance),
          //     Number(order.grams),
          //     Number(order.total_amount),
          //     Number(user_id)
          //   ];
          
          // } else {
          
          //   updateQuery = `
          //     UPDATE users
          //     SET
          //       wallet_balance = ?,
          //       silver_wallet = silver_wallet + ?
          //     WHERE id = ?
          //   `;
          
          //   values = [
          //     Number(newBalance),
          //     Number(order.grams),
          //     Number(user_id)
          //   ];
          
          // }



          if (order.metal_type === "gold") {

            updateQuery = `
              UPDATE users
              SET
                wallet_balance = ?,
                utilized_limit = utilized_limit + ?
              WHERE id = ?
            `;
          
            values = [
              Number(newBalance),
              Number(order.total_amount),
              Number(user_id)
            ];
          
          } else {
          
            updateQuery = `
              UPDATE users
              SET
                wallet_balance = ?
              WHERE id = ?
            `;
          
            values = [
              Number(newBalance),
              Number(user_id)
            ];
          
          }

db.query(

  updateQuery,

  values,

  (err3, result) => {

    console.log(
      "UPDATE RESULT:",
      result
    );

    if (err3) {

      console.log(
        "UPDATE ERROR:",
        err3
      );

      return res.status(500).json({

        message:
          "Wallet update failed"

      });

    }

   
              // INSERT BOOKING
              db.query(
                `
                INSERT INTO bookings
                (
                  order_id,
                  user_id,
                  community_name,
                  coin_name,
                  grams,
                  wallet_amount,
                  order_amount,
                  buying_status,
                  payment_status,
                  expires_at
                )
                
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `,
                [
                  order_id,
                  user_id,
                  community_name,
                  coin_name,
                  order.grams,
                  order.required_amount,
                  order.total_amount,
                  "pending",
                  "advance_paid",
                  expiresAt
                ],
                (err4) => {

                  if (err4) {

                    console.log(err4);

                    return res.status(500).json({
                      message: "Booking insert failed"
                    });
                  }

                  // UPDATE ORDER STATUS
                 // UPDATE ORDER STATUS + TIMER
db.query(
  `
  UPDATE orders
  SET
  status='pending',
    expires_at=?
  WHERE order_id=?
  `,
  [expiresAt, order_id],
  (err5) => {

    if (err5) {

      return res.status(500).json({
        message: "Order update failed"
      });
    }

    res.json({

      message:
        "Purchase successful ✅",

      wallet_balance:
        newBalance

    });

  }
);
                }
              );

            }
          );

        }
      );

    }
  );
});

});

// ✅ GET USER BOOKINGS
// router.get("/user/:user_id", (req, res) => {

//   const { user_id } = req.params;

//   db.query(
//     `
//     SELECT *
//     FROM bookings
//     WHERE user_id=?
//     ORDER BY id DESC
//     `,
//     [user_id],
//     (err, result) => {

//       if (err) {

//         console.log(err);

//         return res.status(500).json({
//           message: "DB error"
//         });

//       }

//       res.json(result);

//     }
//   );

// });


// ✅ GET ACTIVE USER BOOKINGS
router.get("/user/:user_id", (req, res) => {

  const { user_id } = req.params;

  db.query(

    `
    SELECT *
    FROM bookings
    WHERE

    user_id=?

    AND

    buying_status='pending'

    AND

    expires_at > NOW()

    ORDER BY id DESC
    `,

    [user_id],

    (err, result) => {

      if (err) {

        console.log(err);

        return res.status(500).json({

          message: "DB error"

        });

      }

      res.json(result);

    }

  );

});
// ✅ GET BOOKING BY ORDER ID
router.get("/:orderId", (req, res) => {

  const { orderId } = req.params;

  db.query(
    `
    SELECT
      order_id,
      coin_name AS metal_type,
      order_amount AS total_amount,
      wallet_amount AS paid_amount,
      (order_amount - wallet_amount) AS remaining_amount,
      buying_status AS status,
      expires_at
    FROM bookings
    WHERE order_id = ?
    LIMIT 1
    `,
    [orderId],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json({
          message: "Database error"
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Booking not found"
        });
      }

      res.json(result[0]);
    }
  );

});

module.exports = router;
