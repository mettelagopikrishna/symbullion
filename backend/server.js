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

// ✅ API ROUTES
app.use("/api/order", orderRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/kyc", kycRoutes);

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

// ✅ AUTO CANCEL EXPIRED ORDERS
setInterval(() => {

  db.query(
    `UPDATE orders o
    JOIN bookings b
    ON o.order_id = b.order_id
    SET o.status='cancelled'
    WHERE b.expires_at < NOW()
    AND o.status='pending'
    `,
    (err, result) => {

      if (err) {

        console.log(err);

      } else {

        console.log(
          "⏳ Expired Orders:",
          result.affectedRows
        );

      }

    }
  );

}, 60000);

// ✅ EVERY 30 MINUTES
cron.schedule("*/30 * * * *", () => {

  console.log(
    "⏰ Checking pending orders..."
  );

  db.query(
    `
    SELECT *
    FROM orders
    WHERE status='pending'
    `,
    (err, orders) => {

      if (err) {

        console.log(err);

        return;
      }

      orders.forEach((order) => {

        db.query(
          `
          SELECT *
          FROM users
          WHERE id=?
          `,
          [order.user_id],
          (err2, users) => {

            if (err2) {

              console.log(err2);

              return;
            }

            if (
              users.length === 0
            ) return;

            const user =
              users[0];

            // ✅ FULL AMOUNT CHECK
            if (

              Number(
                user.wallet_balance
              ) >=

              Number(
                order.total_amount
              )

            ) {

              // ✅ CONFIRM ORDER
              db.query(
                `
                UPDATE orders
                SET status='completed'
                WHERE order_id=?
                `,
                [order.order_id],
                (err3) => {

                  if (err3) {

                    console.log(err3);

                    return;
                  }

                  console.log(
                    "✅ Trade confirmed:",
                    order.order_id
                  );

                }
              );

            }

            else {

              // ✅ TIMER CHECK
              const now =
                new Date();

              const expire =
                new Date(
                  order.expires_at
                );

              // ✅ 4 HOURS OVER
              if (
                now > expire
              ) {

                // CANCEL ORDER
                db.query(
                  `
                  UPDATE orders
                  SET status='cancelled'
                  WHERE order_id=?
                  `,
                  [order.order_id]
                );

                // REFUND 20%
                db.query(
                  `
                  UPDATE users
                  SET wallet_balance =
                  wallet_balance + ?
                  WHERE id=?
                  `,
                  [
                    order.required_amount,
                    order.user_id
                  ]
                );

                console.log(
                  "❌ Order cancelled:",
                  order.order_id
                );

              }

            }

          }
        );

      });

    }
  );

});

// API
app.get("/prices", (req, res) => {
  res.json(cachedData);
});

app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});

