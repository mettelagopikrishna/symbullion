const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ BUY BOOKING
router.post("/buy", (req, res) => {

  console.log("📥 BODY RECEIVED:", req.body);

  const {
    user_id,
    order_id,
    community_name,
    coin_name
  } = req.body;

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

  db.query(
    "SELECT * FROM users WHERE id=?",
    [user_id],
    (err, userData) => {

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

      const user = userData[0];

      db.query(
        "SELECT * FROM orders WHERE order_id=?",
        [order_id],
        (err2, orderData) => {

          if (err2) {
            return res.status(500).json({
              message: "Order DB error"
            });
          }

          if (orderData.length === 0) {
            return res.status(404).json({
              message: "Order not found"
            });
          }

          const order = orderData[0];

          if (
            user.wallet_balance <
            order.required_amount
          ) {
            return res.status(400).json({
              message: "Insufficient balance"
            });
          }

          const newBalance =
            user.wallet_balance -
            order.required_amount;

          // ✅ TIMER
          const expiresAt = new Date(
            Date.now() + 4 * 60 * 60 * 1000
          );

          // UPDATE WALLET
          db.query(
            `
            UPDATE users
            SET wallet_balance=?
            WHERE id=?
            `,
            [newBalance, user_id],
            (err3) => {

              if (err3) {
                return res.status(500).json({
                  message: "Wallet update failed"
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
                  expires_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                `,
                [
                  order_id,
                  user_id,
                  community_name,
                  coin_name,
                  order.grams,
                  order.required_amount,
                  order.total_amount,
                  "yes",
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
    status='completed',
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

// ✅ GET USER BOOKINGS
router.get("/user/:user_id", (req, res) => {

  const { user_id } = req.params;

  db.query(
    `
    SELECT *
    FROM bookings
    WHERE user_id=?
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
router.post("/expire-orders", (req, res) => {

  db.query(
    `
    UPDATE orders o
    JOIN bookings b
    ON o.order_id = b.order_id
    SET o.status = 'cancelled'
    WHERE b.expires_at < NOW()
    AND o.status = 'pending'
    `,
    (err, result) => {

      if (err) {

        console.log(err);

        return res.status(500).json({
          message: "Expire failed"
        });

      }

      res.json({
        message: "Expired orders updated",
        affectedRows: result.affectedRows
      });

    }
  );

});

module.exports = router;