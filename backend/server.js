const express = require("express");
const cors = require("cors");
const puppeteer = require("puppeteer");
const db = require("./db");
const cron = require("node-cron");

const app = express();
app.use(cors());
app.use(express.json());



// ✅ IMPORT ROUTES
const orderRoutes = require("./routes/order");
const bookingRoutes = require("./routes/booking");
const authRoutes = require("./routes/auth");
const kycRoutes = require("./routes/kyc");
const paymentRoutes =
require("./routes/payment");
const tradeRoutes =
  require("./routes/trade");
  const pendingRoutes =
  require("./routes/pending");
  // const withdrawRoutes =
  // require("./routes/withdraw");
  const remainingPaymentRoutes =
require("./routes/remainingPayment");

// ✅ API ROUTES
app.use("/api/order", orderRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/kyc", kycRoutes);

//app.use("/api", paymentRoutes);

app.use(
  "/api/payment",
  paymentRoutes
);


app.use(
  "/api/trade",
  tradeRoutes
);

app.use(
  "/api/pending-orders",
  pendingRoutes
);

// app.use(
//   "/api/withdraw",
//   withdrawRoutes
// );

app.use(
  "/api/remaining-payment",
  remainingPaymentRoutes
);

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server working ✅");
});





let cachedData = {
  gold_usd: "--",
  silver_usd: "--",
  usd_inr: "--",
};

async function scrapeSymbullion() {
  let browser;

  try {
    browser = await puppeteer.launch({
      headless: "new",
      executablePath: "/snap/bin/chromium",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();

    await page.goto("https://symbullion.com", {
      waitUntil: "networkidle2",
    });

    await new Promise((resolve) => setTimeout(resolve, 5000));

    // ✅ SINGLE SCRAPE (ALL VALUES)
    const data = await page.evaluate(() => {
      const text = document.body.innerText;

      let gold = "--";
      let silver = "--";
      let usd = "--";

      // GOLD
      const goldMatch = text.match(/GOLD[^\d]*([\d,]+\.\d+)/i);
      if (goldMatch) gold = goldMatch[1];

      // SILVER
      const silverMatch = text.match(/SILVER[^\d]*([\d,]+\.\d+)/i);
      if (silverMatch) silver = silverMatch[1];

      // USD/INR (multi-pattern)
      const usdMatch =
        text.match(/USD\s*\/\s*INR[^\d]*([\d.]+)/i) ||
        text.match(/USD\s*→\s*INR[^\d]*([\d.]+)/i) ||
        text.match(/INR[^\d]*([\d.]+)/i);

      if (usdMatch) usd = usdMatch[1];

      return {
        gold_usd: gold,
        silver_usd: silver,
        usd_inr: usd,
      };
    });

    console.log("✅ Updated:", data);
    cachedData = data;

  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    if (browser) await browser.close();
  }
}

// run once
scrapeSymbullion();

// run every 1 minute
setInterval(scrapeSymbullion, 60000);

//   setInterval(() => {
    
//       // console.log(
//       //   "⏳ Checking expired orders..."
//       // );
    
//       db.query(
    
//         `
//       SELECT *
//       FROM orders
//       WHERE status='pending'
//       AND expires_at <= NOW()
//       AND refund_processed = 0
//       `,
    
//         (err, orders) => {
    
//           if (err) {
    
//             console.log(err);
    
//             return;
    
//           }
    
//           orders.forEach((order) => {
    
//             console.log(
//               "❌ Expired:",
//               order.order_id
//             );
          
//                     console.log(
//                       "❌ ORDER EXPIRED:",
//                       order.order_id
//                     );
    
    
//                     // ✅ RETURN MONEY
    
//             db.query(
    
//               `
//               UPDATE users
//               SET wallet_balance =
//               wallet_balance + ?
//               WHERE id = ?
//               `,
    
//               [
    
//                 order.paid_amount,
    
//                 order.user_id
    
//               ],
    
//               (refundErr) => {
    
//                 if (refundErr) {
    
//                   console.log(
//                     "REFUND ERROR:",
//                     refundErr
//                   );
    
//                   return;
    
//                 }
    
//                 console.log(
//                   "💰 REFUND SUCCESS:",
//                   order.paid_amount
//                 );
    
               
              
                
//                     // ✅ CANCEL BOOKING
                
//                     // STEP 1: Get booking details
//                    db.query(
//                     `
//                     SELECT id, coin_name, grams
//                     FROM bookings
//                     WHERE order_id=?
//                     AND refund_processed=0
//                     LIMIT 1
//                     `,
//                     [order.order_id],
//                     (err, rows) => {
    
//                       console.log("Booking rows:", rows);
    
//                      if (err) {
//                      console.log(err);
//                      return;
//                     }
    
//                  if (rows.length > 0) {
    
//                       const booking = rows[0];
          
//                       console.log("Booking:", booking);
//                       console.log("Order User:", order.user_id);
    
    
        
    
    
//                     // STEP 2: Expire booking
//                     db.query(
//                        `
//                           UPDATE bookings
//                            SET
//                           buying_status='expired',
//                             payment_status='refunded',
//                            refund_processed=1
//                            WHERE id=?
//                            AND refund_processed=0
//                            `,
//                            [booking.id],
//                            (bookingErr) => {
            
//                            if (bookingErr) {
//                              console.log("BOOKING UPDATE ERROR:", bookingErr);
//                               return;
//                             }
            
//                            console.log("✅ BOOKING EXPIRED");
            
//                            });
//                          }
    
    
//                         // LAST STEP: Mark order as expired
//                          db.query(
//                          `
//                           UPDATE orders
//                           SET
//                           status='expired',
//                           refund_processed=1
//                           WHERE id=?
//                           AND refund_processed=0
//                          `,
//                           [order.id],
//                           (orderErr, result) => {
                  
//                           if (orderErr) {
//                           console.log(orderErr);
//                           return;
//                           }
                  
//                           console.log("ORDER UPDATE RESULT:", result);
                  
//                           console.log("Affected Rows:", result.affectedRows);
                  
//                           console.log("Changed Rows:", result.changedRows);
                  
//                           console.log("Order ID:", order.id);
                  
//                           console.log("Order Number:", order.order_id);
                  
//                     });
      
//                   }
            
//                 );
            
//               }
//             );

//       });

//     }

//   );

// }, 60000);


// // API
// app.get("/prices", (req, res) => {
//   res.json(cachedData);
// });

// app.listen(5000, () => {
//   console.log("🚀 Server running at http://localhost:5000");
// });


// Check expired orders every minute
setInterval(() => {

  db.query(
    `
    SELECT *
    FROM orders
    WHERE status='pending'
      AND expires_at <= NOW()
      AND refund_processed = 0
    `,
    (err, orders) => {

      if (err) {
        console.log("SELECT ORDER ERROR:", err);
        return;
      }

      orders.forEach((order) => {

        console.log("⏰ Processing:", order.order_id);

        // STEP 1: Lock this order first
        db.query(
          `
          UPDATE orders
          SET
              status='expired',
              refund_processed=1
          WHERE id=?
          AND status='pending'
          AND refund_processed=0
          `,
          [order.id],
          (lockErr, lockResult) => {

            if (lockErr) {
              console.log("LOCK ERROR:", lockErr);
              return;
            }

            if (lockResult.affectedRows === 0) {
              console.log("Already refunded:", order.order_id);
              return;
            }

            // STEP 2: Refund wallet
            db.query(
              `
              UPDATE users
              SET wallet_balance = wallet_balance + ?
              WHERE id = ?
              `,
              [order.paid_amount, order.user_id],
              (refundErr) => {

                if (refundErr) {
                  console.log("REFUND ERROR:", refundErr);
                  return;
                }

                console.log("💰 Wallet Refunded:", order.order_id);

                // STEP 3: Expire booking
                db.query(
                  `
                  UPDATE bookings
                  SET
                    buying_status='expired',
                    payment_status='refunded',
                    refund_processed=1
                  WHERE order_id=?
                  AND refund_processed=0
                  `,
                  [order.order_id],
                  (bookingErr) => {

                    if (bookingErr) {
                      console.log("BOOKING UPDATE ERROR:", bookingErr);
                      return;
                    }

                    console.log("✅ Booking Expired");

                    // // STEP 4: Expire order
                    // db.query(
                    //   `
                    //   UPDATE orders
                    //   SET status='expired'
                    //   WHERE id=?
                    //   `,
                    //   [order.id],
                    //   (orderErr) => {

                    //     if (orderErr) {
                    //       console.log("ORDER UPDATE ERROR:", orderErr);
                    //       return;
                    //     }

                    //     console.log("✅ Order Expired:", order.order_id);

                    //   }
                    // );

                  }
                );

              }
            );

          }
        );

      });

    }
  );

}, 60000);

/// API
app.get("/prices", (req, res) => {
  res.json(cachedData);
});

app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});
