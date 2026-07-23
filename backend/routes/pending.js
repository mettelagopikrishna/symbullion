const express =
  require("express");

const router =
  express.Router();

const db =
  require("../db");

// ✅ GET PENDING ORDERS
router.get(
  "/:user_id",
  (req, res) => {

    const {
      user_id
    } = req.params;

//     db.query(

//       `
//       SELECT
//   b.id,
//   b.coin_name AS type,
//   b.grams AS quantity,
//   b.wallet_amount,
//   b.order_amount,
//   (b.order_amount - b.wallet_amount) AS pending_amount,
//   b.payment_status,
//   b.buying_status AS status,
//   b.created_at
// FROM bookings b
// WHERE b.user_id = ?
// AND b.buying_status = 'pending'
// AND b.expires_at > NOW()
// ORDER BY b.id DESC
//       `,
      
//       [user_id],
      
//       (err, result) => {
      
//         if (err) {
      
//           console.log(err);
      
//           return res.status(500).json({
//             message: "DB error"
//           });
      
//         }
      
//         res.json(result);
      
//       }
      
//       );

db.query(
  `
  SELECT
      b.id,
      b.order_id,
      b.coin_name AS type,
      b.grams AS quantity,
      b.wallet_amount,
      b.order_amount,
      (b.order_amount - b.wallet_amount) AS pending_amount,
      b.payment_status,
      b.buying_status AS status,
      b.expires_at,
      b.created_at
  FROM bookings b
  WHERE b.user_id = ?
    AND b.buying_status = 'pending'
    AND b.expires_at > NOW()
  ORDER BY b.id DESC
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

  }
);

module.exports = router;
