// import "./PendingOrders.css";

// import {
//   useEffect,
//   useState,
//   useCallback
// } from "react";

// export default function PendingOrders() {

//   const [orders, setOrders] =
//     useState([]);

//   const [loading, setLoading] =
//     useState(true);

//   const user =
//     JSON.parse(
//       localStorage.getItem("user")
//     );

//   // FETCH ORDERS
//   const fetchOrders =
//     useCallback(async () => {

//       try {

//         if (!user?.id) {

//           setLoading(false);

//           return;

//         }

//         const res =
//           await fetch(

//             `http://localhost:5000/api/pending-orders/${user.id}`

//           );

//         const data =
//           await res.json();

//         setOrders(data);

//       }

//       catch (error) {

//         console.log(
//           "Fetch Error:",
//           error
//         );

//       }

//       finally {

//         setLoading(false);

//       }

//     }, [user]);

//   useEffect(() => {

//     fetchOrders();

//   }, [fetchOrders]);

//   return (

//     <div className="pending-page">

//       <h1>
//         Pending Orders
//       </h1>

//       {loading ? (

//         <p className="no-orders">
//           Loading...
//         </p>

//       ) : orders.length === 0 ? (

//         <p className="no-orders">
//           No Pending Orders
//         </p>

//       ) : (

//         <table className="pending-table">

//           <thead>
//           <tr>

// <th>ID</th>

// <th>Type</th>

// <th>Quantity</th>

// <th>Amount</th>

// <th>Payment</th>

// <th>Status</th>

// <th>Date</th>

// </tr>

//           </thead>

//           {/* <tbody>

//             {orders.map((item) => (

// <tr key={item.id}>

// <td>
//   {item.id}
// </td>

// <td>
//   {item.type || item.metal_type}
// </td>

// <td>

// {

//   item.type === "GOLD"

//     ||

//   item.type === "SILVER"

// ?

// `${Number(
//   item.amount || 0
// ).toFixed(2)} g`

// :

// `₹ ${Number(
//   item.amount ||
//   item.total_amount ||
//   0
// ).toFixed(2)}`

// }

// </td>

// <td
//   className={

//     item.status === "completed"

//       ? "status-completed"

//       : item.status === "cancelled"

//       ? "status-cancelled"

//       : "status-pending"

//   }
// >

//   {item.status || "pending"}

// </td>

// <td>

//   {
//     new Date(
//       item.created_at
//     ).toLocaleString()
//   }

// </td>

// </tr>  

//             ))}

//           </tbody> */}
// <tbody>

// {

// orders.map((item) => (

// <tr key={item.id}>

// <td>
//   {item.id}
// </td>

// <td>
//   {item.type}
// </td>

// {/* QUANTITY */}

// <td>

// {

// item.quantity

// ?

// `${Number(
// item.quantity
// ).toFixed(2)} g`

// :

// "-"

// }

// </td>

// {/* AMOUNT */}

// <td>

// ₹ {

// Number(
// item.wallet_amount || 0
// ).toFixed(2)

// }

// </td>

// {/* PAYMENT */}

// <td>

// {
//   item.status === "expired"
//   ? "20% Refunded"

//   : item.status === "completed"
//   ? "100% Paid"

//   : item.status === "cancelled"
//   ? "Cancelled"

//   : "20% Paid"
// }

// </td>


// {/* STATUS */}

// <td

// className={

//   item.status === "completed"
//   ? "status-completed"
  
//   : item.status === "expired"
//   ? "status-expired"
  
//   : item.status === "cancelled"
//   ? "status-cancelled"
  
//   : "status-pending"

// }

// >

// {item.status}

// </td>

// {/* DATE */}

// <td>

// {

// new Date(
// item.created_at
// ).toLocaleString()

// }

// </td>

// </tr>

// ))

// }

// </tbody>

          

//         </table>

//       )}

//     </div>

//   );

// }




import "./PendingOrders.css";
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export default function PendingOrders() {

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchOrders = useCallback(async () => {

    try {

      if (!user?.id) {
        setLoading(false);
        return;
      }

      const res = await fetch(
        `http://localhost:5000/api/pending-orders/${user.id}`
      );

      const data = await res.json();

      setOrders(data);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  }, [user]);

  useEffect(() => {

    fetchOrders();

  }, [fetchOrders]);

  const getTimeLeft = (expiresAt) => {

    const diff = new Date(expiresAt) - new Date();

    if (diff <= 0) return "Expired";

    const hrs = Math.floor(diff / 1000 / 60 / 60);

    const mins = Math.floor((diff / 1000 / 60) % 60);

    const secs = Math.floor((diff / 1000) % 60);

    return `${hrs}h ${mins}m ${secs}s`;

  };

  return (

    <div className="pending-page">

      <h1>Pending Orders</h1>

      {

        loading ?

        <p>Loading...</p>

        :

        orders.length === 0 ?

        <p>No Pending Orders</p>

        :

        <table className="pending-table">

          <thead>

            <tr>

              <th>Order ID</th>

              <th>Metal</th>

              <th>Quantity</th>

              <th>Total</th>

              <th>Paid</th>

              <th>Remaining</th>

              <th>Timer</th>

              <th>Status</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>
  {orders.map((item, index) => {

    // const orderId =
    //   item.order_id || item.id;

    const orderId = item.order_id;

    const metal =
      item.metal_type || item.type || "-";

    const quantity =
      Number(
        item.quantity ??
        item.grams ??
        0
      );

    // ✅ API returns order_amount
    const total =
      Number(
        item.order_amount ??
        item.total_amount ??
        0
      );

    // ✅ API returns wallet_amount
    const paid =
      Number(
        item.wallet_amount ??
        item.paid_amount ??
        0
      );

    // ✅ API returns pending_amount
    const remaining =
      Number(
        item.pending_amount ??
        item.remaining_amount ??
        (total - paid)
      );

    return (

      <tr key={index}>

        <td>{orderId}</td>

        <td>{metal}</td>

        <td>{quantity.toFixed(2)} g</td>

        <td>₹ {total.toFixed(2)}</td>

        <td>₹ {paid.toFixed(2)}</td>

        <td>₹ {remaining.toFixed(2)}</td>

        <td>
  {item.expires_at
    ? getTimeLeft(item.expires_at)
    : "-"}
</td>

        <td>{item.status}</td>

        <td>

          {item.status === "pending" ? (

            <button
              className="pay-btn"
              onClick={() =>
                navigate(
                  `/remaining-payment/${orderId}`
                )
              }
            >
              Pay Remaining
            </button>

          ) : (

            "-"

          )}

        </td>

      </tr>

    );

  })}
</tbody>

        </table>

      }

    </div>

  );

}