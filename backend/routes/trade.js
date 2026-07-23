const express =
  require("express");

const router =
  express.Router();

const db =
  require("../db");

// ✅ BUY GOLD
router.post(
  "/buy-gold",
  (req, res) => {

    const {

      user_id,

      grams,

      amount

    } = req.body;

    if (
      !user_id ||
      !grams ||
      !amount
    ) {

      return res.status(400).json({

        message:
          "Missing fields"

      });

    }

    db.query(

      `
      SELECT *
      FROM users
      WHERE user_id=?
      `,

      [user_id],

      (err, result) => {

        if (err) {

          return res.status(500).json({

            message:
              "DB error"

          });

        }

        if (
          result.length === 0
        ) {

          return res.status(404).json({

            message:
              "User not found"

          });

        }

        const user =
          result[0];

        // ✅ CHECK BALANCE
        if (
          Number(
            user.wallet_balance
          ) < Number(amount)
        ) {

          return res.status(400).json({

            message:
              "Insufficient balance"

          });

        }

        const newWallet =

          Number(
            user.wallet_balance
          ) - Number(amount);

        const newGold =

          Number(
            user.gold_wallet
          ) + Number(grams);

        // ✅ UPDATE USER
        db.query(

          `
          UPDATE users
          SET

            wallet_balance=?,

            gold_wallet=?

          WHERE id=?
          `,

          [
            newWallet,
            newGold,
            user_id
          ],

          (err2) => {

            if (err2) {

              return res.status(500).json({

                message:
                  "Update failed"

              });

            }

            res.json({

              message:
                "Gold bought successfully ✅",

              wallet_balance:
                newWallet,

              gold_wallet:
                newGold

            });

          }

        );

      }

    );

  }
);

// ✅ BUY SILVER
router.post(
  "/buy-silver",
  (req, res) => {

    const {

      user_id,

      grams,

      amount

    } = req.body;

    db.query(

      `
      SELECT *
      FROM users
      WHERE id=?
      `,

      [user_id],

      (err, result) => {

        if (err) {

          return res.status(500).json({

            message:
              "DB error"

          });

        }

        const user =
          result[0];

        const newWallet =

          Number(
            user.wallet_balance
          ) - Number(amount);

        const newSilver =

          Number(
            user.silver_wallet
          ) + Number(grams);

        db.query(

          `
          UPDATE users
          SET

            wallet_balance=?,

            silver_wallet=?

          WHERE id=?
          `,

          [
            newWallet,
            newSilver,
            user_id
          ],

          (err2) => {

            if (err2) {

              return res.status(500).json({

                message:
                  "Update failed"

              });

            }

            res.json({

              message:
                "Silver bought successfully ✅",

              wallet_balance:
                newWallet,

              silver_wallet:
                newSilver

            });

          }

        );

      }

    );

  }
);

module.exports = router;