const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const db = require("../db");


// Generate Unique User ID
function generateUserId() {
  return "USR" + Math.floor(100000 + Math.random() * 900000);
}



// ================= SIGNUP =================

router.post("/signup", async (req, res) => {

  const {
    first_name,
    last_name,
    mobile_number,
    email,
    password,
    confirm_password
  } = req.body;


  // CASE 1
  // Check Email or Mobile Already Exists

  const checkQuery =
    "SELECT * FROM users WHERE email = ? OR mobile_number = ?";

  db.query(checkQuery, [email, mobile_number], async (err, result) => {

    if (err) {
      console.log(err);

      return res.status(500).json({
        message: "Database Error"
      });
    }

    if (result.length > 0) {

      return res.status(400).json({
        message: "Email or Mobile already exists"
      });
    }


    // CASE 2
    // Password Validation

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;

    if (!passwordRegex.test(password)) {

      return res.status(400).json({
        message:
          "Password must contain uppercase, lowercase and special character"
      });
    }


    // Confirm Password Check

    if (password !== confirm_password) {

      return res.status(400).json({
        message: "Passwords do not match"
      });
    }


    // CASE 3
    // Password Hashing

    const hashedPassword = await bcrypt.hash(password, 10);


    // Generate User ID

    const userId = generateUserId();


    // SQL Injection Safe Query

    const insertQuery = `
    INSERT INTO users
    (
      user_id,
      first_name,
      last_name,
      mobile_number,
      email,
      password,
      wallet_balance,
      authorized_limit,
      utilized_limit
    )
    VALUES (?, ?, ?, ?, ?, ?, 0, 0, 0)
    `;


    db.query(
      insertQuery,
      [
        userId,
        first_name,
        last_name,
        mobile_number,
        email,
        hashedPassword
      ],
      (err, result) => {

        if (err) {

          console.log(err);

          return res.status(500).json({
            message: "Signup Failed"
          });
        }

        return res.status(200).json({
          message: "Signup Successful",
          user_id: userId
        });
      }
    );
  });
});





// ================= LOGIN =================


router.post("/login", async (req, res) => {

  const {

    user_id,

    email,

    mobile_number,

    password

  } = req.body;
 
  console.log("LOGIN BODY:", req.body);
  console.log("Email:", email);
  console.log("Mobile:", mobile_number);
  console.log("Password:", password);
  

  try {
   db.query(

      // "SELECT * FROM users WHERE user_id = ?",

      

      
      `
      SELECT *
      FROM users
      WHERE user_id = ?
      AND (
          email = ?
          OR mobile_number = ?
      )
      `,

        // [user_id],
      [
        user_id,
        email,
        mobile_number
      ],

      
        async (err, result) => {
          
          
        if (err) {

          return res.status(500).json({
            message: "Database Error ❌"
          });
          

        }


//         // USER ID CHECK

//         if (result.length === 0) {

//           return res.status(401).json({
//             message: "Invalid User ID ❌"
//           });

//         }


//         const user = result[0];


//         // EMAIL OR MOBILE CHECK

      

// const loginValue =
//   email || mobile_number;

// const emailMatch =
//   user.email === loginValue;

// const mobileMatch =
//   user.mobile_number === loginValue;


// if (
//   !emailMatch &&
//   !mobileMatch
// ) {

//   return res.status(401).json({

//     message:
//       "Email or Mobile does not match ❌"

//   });

// }

//         // PASSWORD CHECK

//         const isMatch =
//           await bcrypt.compare(
//             password,
//             user.password
//           );


//         if (!isMatch) {

//           return res.status(401).json({

//             message:
//               "Invalid Password ❌"

//           });

//         }

// USER ID CHECK

if (result.length === 0) {

  return res.status(401).json({

    message:
      "Invalid Login Credentials ❌"

  });

}


const user = result[0];


// EMAIL OR MOBILE CHECK

const loginValue =
  email || mobile_number;

const emailMatch =
  user.email === loginValue;

const mobileMatch =
  user.mobile_number === loginValue;


if (
  !emailMatch &&
  !mobileMatch
) {

  return res.status(401).json({

    message:
      "Invalid Login Credentials ❌"

  });

}


// PASSWORD CHECK

const isMatch =
  await bcrypt.compare(
    password,
    user.password
  );


if (!isMatch) {

  return res.status(401).json({

    message:
      "Invalid Login Credentials ❌"

  });

}


        // SUCCESS

        return res.json({

          message:
            "Login Success ✅",

          user: {

            id: user.id,

            user_id:
              user.user_id,

            first_name:
              user.first_name,

            last_name:
              user.last_name,

            email:
              user.email,

            mobile_number:
              user.mobile_number,

            wallet_balance:
              user.wallet_balance

          }

        });

      }

    );

  } catch (err) {
    console.log("LOGIN ERROR:");
    console.error(err);
    console.error(err.stack);
  
    return res.status(500).json({
      message: err.message
    });
  }

});
// ================= WALLET =================

router.get("/wallet/:user_id", (req, res) => {

  const { user_id } = req.params;

  db.query(

    `
    SELECT
      id,
      user_id,
      wallet_balance,
      gold_wallet,
      silver_wallet,
      authorized_limit,
      utilized_limit
    FROM users
    WHERE id=?
    `,
  
    [user_id],
  
    (err, result) => {

      if (err) {

        console.log("WALLET API ERROR:", err);
      
        return res.status(500).json({
          message: "DB error",
        });
      
      }
      if (result.length === 0) {

        return res.status(404).json({
          message: "User not found",
        });
      }

      res.json({

        user_id:
          result[0].user_id,
      
        wallet_balance:
          result[0].wallet_balance,
      
        gold_wallet:
          result[0].gold_wallet,
      
        silver_wallet:
          result[0].silver_wallet,
      
        authorized_limit:
          result[0].authorized_limit,
      
        utilized_limit:
          result[0].utilized_limit
      
      });
    }
  );
});




// ================= ADD FUNDS =================

router.post("/add-funds", (req, res) => {

  const {

    user_id,

    amount,

    transaction_id

  } = req.body;

  // ✅ VALIDATION

  if (

    !user_id ||

    !amount ||

    !transaction_id

  ) {

    return res.status(400).json({

      message:
        "All fields required ❌"

    });

  }

  // ✅ CHECK DUPLICATE TRANSACTION

  db.query(

    `
    SELECT *
    FROM deposits
    WHERE transaction_id=?
    `,

    [transaction_id],

    (err, existingTxn) => {

      if (err) {

        console.log(err);

        return res.status(500).json({

          message:
            "DB Error"

        });

      }

      // ✅ ALREADY EXISTS

      if (existingTxn.length > 0) {

        return res.status(400).json({

          message:
            "Transaction already processed ❌"

        });

      }

      // ✅ GET USER

      db.query(

        `
        SELECT *
        FROM users
        WHERE id=?
        `,

        [user_id],

        (err2, userData) => {

          if (err2) {

            console.log(err2);

            return res.status(500).json({

              message:
                "User fetch failed"

            });

          }

          // ✅ USER NOT FOUND

          if (userData.length === 0) {

            return res.status(404).json({

              message:
                "User not found"

            });

          }

          const user =
            userData[0];

          // ✅ NEW BALANCE

          const newBalance =

            Number(
              user.wallet_balance
            )

            +

            Number(amount);

          // ✅ UPDATE WALLET

          db.query(

            `
            UPDATE users
            SET 
            wallet_balance=?,
            authorized_limit = ?
            WHERE id=?
            `,

            [
              newBalance,
              newBalance * 5,
              user_id
            ],

            (err3) => {

              if (err3) {

                console.log(err3);

                return res.status(500).json({

                  message:
                    "Wallet update failed"

                });

              }

              // ✅ SAVE DEPOSIT

              db.query(

                `
                INSERT INTO deposits
                (
                  user_id,
                  amount,
                  transaction_id,
                  status
                )
                VALUES (?, ?, ?, 'completed')
                `,

                [

                  user_id,

                  amount,

                  transaction_id

                ],

                (err4) => {

                  if (err4) {

                    console.log(err4);

                    return res.status(500).json({

                      message:
                        "Deposit save failed"

                    });

                  }

                  // ✅ SUCCESS

                  res.json({

                    message:
                      "Funds added successfully ✅",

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

});

module.exports = router;