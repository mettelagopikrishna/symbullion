import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./RemainingPayment.css";

const API_BASE =
  process.env.REACT_APP_API_BASE ||
  "http://localhost:5000";

function formatTimeLeft(ms) {

  if (ms <= 0) return "00:00:00";

  const totalSeconds = Math.floor(ms / 1000);

  const h = String(
    Math.floor(totalSeconds / 3600)
  ).padStart(2, "0");

  const m = String(
    Math.floor((totalSeconds % 3600) / 60)
  ).padStart(2, "0");

  const s = String(
    totalSeconds % 60
  ).padStart(2, "0");

  return `${h}:${m}:${s}`;

}

export default function RemainingPayment() {

  const { orderId } = useParams();

  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);

  const [status, setStatus] =
    useState("loading");

  const [errorMsg, setErrorMsg] =
    useState("");

  const [timeLeftMs, setTimeLeftMs] =
    useState(0);

  const timerRef = useRef(null);

  const fetchBooking = useCallback(async () => {

    try {

      const res = await fetch(
        `${API_BASE}/api/booking/${orderId}`
      );

      const data = await res.json();

      if (!res.ok)
        throw new Error(
          data.message || "Booking not found"
        );

      setBooking(data);

      const expires =
        new Date(data.expires_at).getTime();

      const remaining =
        expires - Date.now();

      if (
        data.status === "completed"
      ) {

        setStatus("completed");

      }

      else if (remaining <= 0) {

        setStatus("expired");

      }

      else {

        setStatus("active");

        setTimeLeftMs(remaining);

      }

    }

    catch (err) {

      setStatus("error");

      setErrorMsg(err.message);

    }

  }, [orderId]);

  useEffect(() => {

    fetchBooking();

  }, [fetchBooking]);

  useEffect(() => {

    if (
      status !== "active" ||
      !booking
    ) return;

    timerRef.current =
      setInterval(() => {

        const diff =
          new Date(
            booking.expires_at
          ).getTime() -
          Date.now();

        if (diff <= 0) {

          clearInterval(
            timerRef.current
          );

          setStatus("expired");

          setTimeLeftMs(0);

        }

        else {

          setTimeLeftMs(diff);

        }

      }, 1000);

    return () =>
      clearInterval(timerRef.current);

  }, [status, booking]);

  const handlePayRemaining =
    async () => {

      try {

        setStatus("paying");

        const user =
          JSON.parse(
            localStorage.getItem("user")
          );

        const res =
          await fetch(

            `${API_BASE}/api/remaining-payment/pay`,

            {

              method: "POST",

              headers: {

                "Content-Type":
                  "application/json"

              },

              body: JSON.stringify({

                user_id: user.id,

                order_id:
                  booking.order_id

              })

            }

          );

        const data =
          await res.json();

        if (!res.ok) {

          throw new Error(
            data.message
          );

        }

        alert("Remaining payment successful.");

setStatus("completed");

// Refresh dashboard data
window.dispatchEvent(
  new Event("bookingUpdated")
);

// Redirect after 2 seconds
setTimeout(() => {
  navigate("/dashboard");
}, 2000);

      }

      catch (err) {

        setStatus(
          "active"
        );

        setErrorMsg(
          err.message
        );

      }

    };

  if (status === "loading") {

    return <p>Loading...</p>;

  }

  if (status === "error") {

    return <p>{errorMsg}</p>;

  }

  return (

    <div className="remaining-payment-container">

      <h2>
        Remaining Payment
      </h2>

      {booking && (

        <div className="booking-summary">

          <p>

            <strong>Order:</strong>

            {booking.order_id}

          </p>

          <p>

            <strong>Metal:</strong>

            {booking.metal_type}

          </p>

          <p>

            <strong>Total:</strong>

            ₹ {Number(
              booking.total_amount
            ).toFixed(2)}

          </p>

          <p>

            <strong>Paid:</strong>

            ₹ {Number(
              booking.paid_amount
            ).toFixed(2)}

          </p>

          <p>

            <strong>Remaining:</strong>

            ₹ {Number(
              booking.remaining_amount
            ).toFixed(2)}

          </p>

        </div>

      )}

      {status === "active" && (

        <>

          <h3>

            {formatTimeLeft(
              timeLeftMs
            )}

          </h3>

          {errorMsg &&

            <p className="error-text">

              {errorMsg}

            </p>

          }

          <button
            className="pay-remaining-btn"
            onClick={handlePayRemaining}
          >

            Pay Remaining Amount

          </button>

        </>

      )}

      {status === "completed" && (

        <>

          <h2>

            Payment Successful

          </h2>

          <button
            onClick={() =>
                navigate("/profile")
            }
          >

            Back To Dashboard

          </button>

        </>

      )}

      {status === "expired" && (

        <>

          <h2>

            Booking Expired

          </h2>

          <button
            onClick={() =>
              navigate("/wallet")
            }
          >

            Back To Wallet

          </button>

        </>

      )}

    </div>

  );

}