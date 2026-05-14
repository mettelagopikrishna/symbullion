const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/create", (req, res) => {

  console.log("📥 Incoming Body:", req.body);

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
        WHERE user_id=?
        AND status='pending'
        `,
        [user_id],
        (err2, existingOrders) => {

          if (err2) {

            console.log(err2);

            return res.status(500).json({
              message: "Pending order check failed"
            });
          }

          // ✅ RETURN EXISTING ORDER
          if (existingOrders.length > 0) {

            const existing =
              existingOrders[0];

            return res.json({
              message:
                "Pending order already exists ✅",

              orderId:
                existing.order_id,

              total:
                existing.total_amount,

              required:
                existing.required_amount,
            });
          }

          // ✅ CALCULATE ORDER
          const total =
            gramsNum * priceNum;

          const required =
            total * 0.2;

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
              status,
              expires_at
            )
            VALUES
            (?, ?, ?, ?, ?, ?, ?, 'pending', ?)
            `,
            [
              orderId,
              user_id,
              metal_type,
              gramsNum,
              priceNum,
              total,
              required,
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

                expiresAt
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

module.exports = router;