const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/create", (req, res) => {

  // console.log("📥 Incoming Body:", req.body);
  
  
  
  console.log("=================================");
  console.log("ORDER CREATE CALLED");
  console.log("Time:", new Date().toISOString());
  console.log("Body:", req.body);
  console.trace();
  console.log("=================================");
  console.log("========== CREATE ORDER ==========");
console.log("Time:", new Date().toISOString());
console.log(req.body);
console.log("==================================");

  // ✅ BODY CHECK
  if (
    !req.body ||
    Object.keys(req.body).length === 0
  ) {
    return res.status(400).json({
      message: "Request body missing ❌",
    });
  }

  const {
    user_id,
    metal_type,
    grams,
    price_per_gram
  } = req.body;

  // ✅ VALIDATION
  if (
    !user_id ||
    !metal_type ||
    !grams ||
    !price_per_gram
  ) {
    return res.status(400).json({
      message: "All fields required ❌",
    });
  }

  const gramsNum = Number(grams);
  const priceNum = Number(price_per_gram);

  if (
    isNaN(gramsNum) ||
    isNaN(priceNum)
  ) {
    return res.status(400).json({
      message: "Invalid numbers ❌",
    });
  }

  // ✅ CHECK USER
  db.query(
    "SELECT * FROM users WHERE id=?",
    [user_id],
    (err, userData) => {

      if (err) {

        console.log("❌ DB Error:", err);

        return res.status(500).json({
          message: "DB error"
        });
      }

      if (userData.length === 0) {

        return res.status(404).json({
          message: "User not found"
        });
      }

      const user = userData[0];

      // ✅ KYC CHECK
      if (!user.kyc_completed) {

        return res.status(400).json({
          message: "KYC required ❌"
        });
      }

      // ✅ PREVENT MULTIPLE PENDING ORDERS
      db.query(
        `
        SELECT *
  FROM orders
  WHERE user_id = ?
  AND metal_type = ?
  AND status = 'pending'
  AND expires_at > NOW()
  LIMIT 1
        `,
        [user_id,metal_type],
        (err2, existingOrders) => {
      
          if (err2) {
      
            console.log(err2);
      
            return res.status(500).json({
              message: "Pending order check failed"
            });
      
          }
      
          if (existingOrders.length > 0) {

            return res.json({
          
              success: true,
          
              existingOrder: true,
          
              orderId:
                existingOrders[0].order_id,
          
              total:
                existingOrders[0].total_amount,
          
              paid:
                existingOrders[0].paid_amount,
          
              remaining:
                Number(
                  existingOrders[0].total_amount
                )
                -
                Number(
                  existingOrders[0].paid_amount
                ),
          
              expiresAt:
                existingOrders[0].expires_at,
          
              message:
                "Active order already exists"
          
            });
          
          }

         

          // ✅ RETURN EXISTING ORDER
          

          // ✅ CALCULATE ORDER
          const total =
            gramsNum * priceNum;

          const required =
            total * 0.2;
            const paidAmount =
            required;
          const orderId =
            "ORD" + Date.now();

          // ✅ 4 HOUR TIMER
          const expiresAt =
            new Date(
              Date.now() +
              4 * 60 * 60 * 1000
            );

          // ✅ CREATE ORDER
          db.query(
            `
            INSERT INTO orders
            (
              order_id,
              user_id,
              metal_type,
              grams,
              price_per_gram,
              total_amount,
              required_amount,
              paid_amount,
              status,
              expires_at
            )
            VALUES
            (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)
            `,
            [
              orderId,
              user_id,
              metal_type,
              gramsNum,
              priceNum,
              total,
              required,
              paidAmount,
              expiresAt
            ],
            (err3) => {

              if (err3) {

                console.log(
                  "❌ Insert Error:",
                  err3
                );
                

                return res.status(500).json({
                  message: "Insert failed"
                });
              }

              // ✅ SUCCESS
              res.json({

                message:
                  "Order created ✅",
              
                orderId,
              
                total,
              
                required,
              
                expiresAt:
                  expiresAt
                    ? expiresAt.toISOString()
                    : null
              
              });
            }
          );

        }
      );

    }
  );

});

// ✅ GET USER ORDERS
router.get(
  "/user/:user_id",
  (req, res) => {

    const { user_id } = req.params;

    db.query(
      `
      SELECT *
      FROM orders
      WHERE user_id=?
      ORDER BY id DESC
      `,
      [user_id],
      (err, result) => {

        if (err) {

          return res.status(500).json({
            message: "DB error",
          });
        }

        res.json(result);

      }
    );

  }
);

// ✅ GET PENDING ORDERS
router.get(
  "/pending-orders/:user_id",
  (req, res) => {

    const { user_id } =
      req.params;

    db.query(
      `
      SELECT *
      FROM orders
      WHERE user_id = ?
      ORDER BY id DESC
      `,
      [user_id],
      (err, result) => {

        if (err) {

          console.log(
            "PENDING ERROR:",
            err
          );

          return res.status(500).json({
            message: "DB error"
          });

        }

        res.json(result);

      }
    );

  }
);

module.exports = router;