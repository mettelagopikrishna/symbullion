import { useState } from "react";
import axios from "axios";

import "./Signup.css";

export default function Signup() {

  const [firstName, setFirstName] =
    useState("");

  const [lastName, setLastName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [mobile, setMobile] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword,
    setConfirmPassword] =
    useState("");



  // ================= SIGNUP FUNCTION =================

  const handleSignup = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          first_name: firstName,
          last_name: lastName,
          mobile_number: mobile,
          email: email,
          password: password,
          confirm_password: confirmPassword
        }
      );


      // SUCCESS MESSAGE

      alert(
        "Signup Successful ✅\nYour User ID: " +
        response.data.user_id
      );


      // REDIRECT LOGIN

      window.location.href = "/login";


    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Signup Failed"
      );
    }
  };



  return (

    <div className="signup-container">

      <div className="signup-card">

        <h1 className="signup-title">

          Create Account

        </h1>


        {/* FIRST NAME */}

        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) =>
            setFirstName(
              e.target.value
            )
          }
          className="signup-input"
        />


        {/* LAST NAME */}

        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) =>
            setLastName(
              e.target.value
            )
          }
          className="signup-input"
        />


        {/* EMAIL */}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          className="signup-input"
        />


        {/* MOBILE NUMBER */}

        <input
          type="tel"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => {

            const value =
              e.target.value.replace(
                /\D/g,
                ""
              );

            if (value.length <= 10) {

              setMobile(value);

            }

          }}
          className="signup-input"
        />


        {/* PASSWORD */}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          className="signup-input"
        />


        {/* CONFIRM PASSWORD */}

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(
              e.target.value
            )
          }
          className="signup-input"
        />


        {/* SIGNUP BUTTON */}

        <button
          className="signup-button"
          onClick={handleSignup}
        >

          Sign Up

        </button>


        <div className="signup-footer">

          Already have an account?

          <span
            className="signup-link"
            onClick={() =>
              window.location.href =
                "/login"
            }
          >

            {" "}Login

          </span>

        </div>

      </div>

    </div>

  );

}