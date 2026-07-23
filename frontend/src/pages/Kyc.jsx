// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Kyc() {
//   const navigate = useNavigate();

//   const [pan, setPan] = useState("");
//   const [aadhaar, setAadhaar] = useState("");

//   const storedUser = localStorage.getItem("user");
//   const user = storedUser ? JSON.parse(storedUser) : null;

//   useEffect(() => {
//     if (!user) {
//       alert("Please login first");
//       navigate("/login");
//     }
//   }, [user, navigate]);

//   const submit = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/kyc/submit", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           user_id: user.id,
//           pan,
//           aadhaar
//         })
//       });

//       const data = await res.json();

//       alert(data.message);

//      // ✅ update local user
// const updatedUser = {
//   ...user,
//   kyc_completed: true
// };

// localStorage.setItem(
//   "user",
//   JSON.stringify(updatedUser)
// );

// navigate("/book");

//     } catch (err) {
//       console.log(err);
//       alert("KYC failed");
//     }
//   };

//   return (
//     <div>
//       <h2>KYC Verification</h2>

//       <input
//         placeholder="PAN Number"
//         value={pan}
//         onChange={(e) => setPan(e.target.value)}
//       />

//       <br /><br />

//       <input
//         placeholder="Aadhaar Number"
//         value={aadhaar}
//         onChange={(e) => setAadhaar(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={submit}>
//         Submit KYC
//       </button>
//     </div>
//   );
// }

import {
  useState,
  useEffect
} from "react";

import {
  useNavigate
} from "react-router-dom";

import "./Kyc.css";

export default function Kyc() {

  const navigate =
    useNavigate();

  const [pan, setPan] =
    useState("");

  const [aadhaar, setAadhaar] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const storedUser =
    localStorage.getItem("user");

  const user =
    storedUser
      ? JSON.parse(storedUser)
      : null;



  // ================= LOGIN CHECK =================

  useEffect(() => {

    if (!user) {

      alert(
        "Please login first"
      );

      navigate("/login");

    }

  }, [user, navigate]);



  // ================= SUBMIT =================

  const submit = async () => {

    // PAN VALIDATION
    const panRegex =
      /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

    if (!panRegex.test(pan)) {

      alert(
        "Invalid PAN Number ❌"
      );

      return;
    }


    // AADHAAR VALIDATION
    if (aadhaar.length !== 12) {

      alert(
        "Aadhaar must be 12 digits ❌"
      );

      return;
    }


    try {

      setLoading(true);

      const res =
        await fetch(

          "http://localhost:5000/api/kyc/submit",

          {

            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({

              user_id:
                user.id,

              pan,

              aadhaar

            })

          }

        );

      const data =
        await res.json();

      alert(data.message);


      // UPDATE LOCAL USER

      const updatedUser = {

        ...user,

        kyc_completed: true

      };

      localStorage.setItem(

        "user",

        JSON.stringify(
          updatedUser
        )

      );


      navigate("/book");

    } catch (err) {

      console.log(err);

      alert("KYC failed ❌");

    } finally {

      setLoading(false);

    }

  };



  // ================= ENTER KEY =================

  const handleKeyPress = (e) => {

    if (e.key === "Enter") {

      submit();

    }
  };



  return (

    <div className="kyc-container">

      <div className="kyc-card">

        <h1 className="kyc-title">

          KYC Verification

        </h1>


        {/* PAN */}

        <input

          type="text"

          placeholder="PAN Number"

          value={pan}

          onChange={(e) =>
            setPan(
              e.target.value
                .toUpperCase()
            )
          }

          onKeyDown={handleKeyPress}

          className="kyc-input"

          maxLength={10}

        />


        {/* AADHAAR */}

        <input

          type="text"

          placeholder="Aadhaar Number"

          value={aadhaar}

          onChange={(e) => {

            const value =
              e.target.value.replace(
                /\D/g,
                ""
              );

            if (value.length <= 12) {

              setAadhaar(value);

            }

          }}

          onKeyDown={handleKeyPress}

          className="kyc-input"

        />


        {/* BUTTON */}

        <button

          onClick={submit}

          disabled={
            !pan ||
            !aadhaar ||
            loading
          }

          className={`kyc-button ${
            loading
              ? "loading"
              : ""
          }`}

        >

          {loading

            ? "Submitting..."

            : "Submit KYC"}

        </button>

      </div>

    </div>

  );

}