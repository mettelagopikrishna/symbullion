const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ KYC SUBMIT
router.post("/submit", (req, res) => {
  const { user_id, pan, aadhaar } = req.body;

  if (!user_id || !pan || !aadhaar) {
    return res.status(400).json({
      message: "All fields required",
    });
  }

  db.query(
    "UPDATE users SET kyc_completed = true WHERE id = ?",
    [user_id],
    (err) => {
      if (err) {
        console.log(err);

        return res.status(500).json({
          message: "KYC failed",
        });
      }

      res.json({
        message: "KYC completed ✅",
      });
    }
  );
});

// ✅ KYC STATUS API
router.get("/status/:user_id", (req, res) => {
  const user_id = req.params.user_id;

  db.query(
    "SELECT kyc_completed FROM users WHERE id = ?",
    [user_id],
    (err, result) => {

      if (err) {
        console.log(err);

        return res.status(500).json({
          message: "Database error",
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      res.json({
        kyc_completed: result[0].kyc_completed,
      });
    }
  );
});

module.exports = router;