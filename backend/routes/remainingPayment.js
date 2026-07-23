const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/pay", (req, res) => {

    const { user_id, order_id } = req.body;

    if (!user_id || !order_id) {
        return res.status(400).json({
            success: false,
            message: "Missing user_id or order_id"
        });
    }

    db.beginTransaction((txErr) => {

        if (txErr) {
            return res.status(500).json(txErr);
        }

        db.query(
            "SELECT * FROM orders WHERE order_id=? FOR UPDATE",
            [order_id],
            (err, orderRows) => {

                if (err) {
                    return db.rollback(() => {
                        res.status(500).json(err);
                    });
                }

                if (orderRows.length === 0) {

                    return db.rollback(() => {
                        res.status(404).json({
                            success: false,
                            message: "Order not found"
                        });
                    });

                }

                const order = orderRows[0];

                if (order.status !== "pending") {

                    return db.rollback(() => {
                        res.status(400).json({
                            success: false,
                            message: "Order already completed or expired."
                        });
                    });

                }

                if (new Date(order.expires_at) < new Date()) {

                    return db.rollback(() => {
                        res.status(400).json({
                            success: false,
                            message: "Booking expired."
                        });
                    });

                }

                db.query(
                    "SELECT * FROM users WHERE id=? FOR UPDATE",
                    [user_id],
                    (err2, userRows) => {

                        if (err2) {

                            return db.rollback(() => {
                                res.status(500).json(err2);
                            });

                        }

                        if (userRows.length === 0) {

                            return db.rollback(() => {
                                res.status(404).json({
                                    success: false,
                                    message: "User not found"
                                });
                            });

                        }

                        const user = userRows[0];
                        const remaining =
                        Number(order.total_amount) -
                        Number(order.paid_amount);

                        if (Number(user.wallet_balance) < remaining) {

                            return db.rollback(() => {
                                res.status(400).json({
                                    success: false,
                                    message: "Insufficient wallet balance."
                                });
                            });

                        }
                        console.log("Wallet Before:", user.wallet_balance);
console.log("Order Total:", order.total_amount);
console.log("Paid Amount:", order.paid_amount);
console.log("Remaining Amount:", remaining);
console.log("========== REMAINING PAYMENT ==========");
console.log("Wallet Before:", user.wallet_balance);
console.log("Remaining:", remaining);

                        const newWallet =
                            Number(user.wallet_balance) - remaining;
                            
                            console.log("Wallet After:", newWallet);
console.log("======================================");

                        const walletColumn =
                            order.metal_type.toLowerCase() === "gold"
                                ? "gold_wallet"
                                : "silver_wallet";

                        const quantity =
                            Number(order.quantity || order.grams || 0);

                        // Update User
                        db.query(
                            `
                            UPDATE users
                            SET
                                wallet_balance = ?,
                                ${walletColumn} = ${walletColumn} + ?
                            WHERE id = ?
                            `,
                            [
                                newWallet,
                                quantity,
                                user_id
                            ],
                            (err3) => {

                                if (err3) {

                                    return db.rollback(() => {
                                        res.status(500).json(err3);
                                    });

                                }

                                // Update Order
                                db.query(
                                    `
                                    UPDATE orders
                                    SET
                                        paid_amount = total_amount,
                                        remaining_amount = 0,
                                        status = 'completed',
                                        remaining_payment_processed = 1
                                    WHERE
                                        order_id = ?
                                        AND status='pending'
                                        AND remaining_payment_processed=0
                                    `,
                                    [order_id],
                                    (err4, result) => {

                                        if (err4) {

                                            return db.rollback(() => {
                                                res.status(500).json(err4);
                                            });

                                        }

                                        if (result.affectedRows === 0) {

                                            return db.rollback(() => {
                                                res.status(400).json({
                                                    success: false,
                                                    message: "Remaining payment already processed."
                                                });
                                            });

                                        }

                                        // Update Booking
                                        db.query(
                                            `
                                            UPDATE bookings
SET
    wallet_amount = order_amount,
    payment_status = 'fully_paid',
    pending_amount = 0,
    buying_status = 'completed'
WHERE order_id = ?
                                            `,
                                            [order_id],
                                            (err5) => {

                                                if (err5) {

                                                    return db.rollback(() => {
                                                        res.status(500).json(err5);
                                                    });

                                                }

                                                db.commit((commitErr) => {

                                                    if (commitErr) {

                                                        return db.rollback(() => {
                                                            res.status(500).json(commitErr);
                                                        });

                                                    }

                                                    return res.json({

                                                        success: true,
                                                        message: "Remaining payment successful.",

                                                        wallet_balance: newWallet,

                                                        gold_wallet:
                                                            walletColumn === "gold_wallet"
                                                                ? Number(user.gold_wallet) + quantity
                                                                : Number(user.gold_wallet),

                                                        silver_wallet:
                                                            walletColumn === "silver_wallet"
                                                                ? Number(user.silver_wallet) + quantity
                                                                : Number(user.silver_wallet)

                                                    });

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

module.exports = router;