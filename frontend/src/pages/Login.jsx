import { useState } from "react";

import "./Login.css";

export default function Login() {

  // ================= STATES =================

  const [userId, setUserId] =
    useState("");

  const [emailOrMobile,
    setEmailOrMobile] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);



  // ================= LOGIN FUNCTION =================

  const login = async () => {

    // VALIDATION

    if (!userId) {

      alert(
        "Enter User ID ❌"
      );

      return;

    }

    if (!emailOrMobile) {

      alert(
        "Enter Email or Mobile ❌"
      );

      return;

    }

    if (!password) {

      alert(
        "Enter Password ❌"
      );

      return;

    }


    try {

      setLoading(true);


      // API CALL

      const res = await fetch(

        "http://localhost:5000/api/auth/login",

        {

          method: "POST",

          headers: {

            "Content-Type":
              "application/json"

          },

          body: JSON.stringify({

            user_id: userId,
          
            email: emailOrMobile,
          
            mobile_number: emailOrMobile,
          
            password: password
          
          })

        }

      );


      const data =
        await res.json();

      console.log(
        "LOGIN RESPONSE:",
        data
      );


      // SUCCESS

      if (data.user) {

        localStorage.setItem(

          "user",

          JSON.stringify(
            data.user
          )

        );

        localStorage.setItem(

          "session_id",

          Date.now()

        );

        localStorage.setItem(

          "login_time",

          new Date().toISOString()

        );


        alert(
          "Login Success ✅"
        );


        window.location.replace(
          "/"
        );

      } else {

        alert(

          data.message ||

          "Invalid Login ❌"

        );

      }

    } catch (err) {

      console.log(err);

      alert(
        "Server Error ❌"
      );

    } finally {

      setLoading(false);

    }

  };



  // ================= ENTER KEY =================

  const handleKeyPress = (e) => {

    if (e.key === "Enter") {

      login();

    }

  };



  return (

    <div className="login-container">

      <div className="login-card">

        <h1 className="login-title">

          Login

        </h1>



        {/* USER ID */}

        <input

          type="text"

          placeholder="User ID"

          value={userId}

          onChange={(e) =>
            setUserId(
              e.target.value
            )
          }

          onKeyDown={handleKeyPress}

          className="login-input"

        />



        {/* EMAIL OR MOBILE */}

        <input

          type="text"

          placeholder="Email or Mobile Number"

          value={emailOrMobile}

          onChange={(e) =>
            setEmailOrMobile(
              e.target.value
            )
          }

          onKeyDown={handleKeyPress}

          className="login-input"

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

          onKeyDown={handleKeyPress}

          className="login-input"

        />



        {/* LOGIN BUTTON */}

        <button

          onClick={login}

          disabled={

            !userId ||

            !emailOrMobile ||

            !password ||

            loading

          }

          className={`login-button ${

            userId &&
            emailOrMobile &&
            password

              ? "active"

              : ""

          } ${

            loading

              ? "loading"

              : ""

          }`}

        >

          {

            loading

              ? "Logging in..."

              : "Login"

          }

        </button>



        {/* FOOTER */}

        <div className="login-footer">

          Don't have an account?

          <span

            className="login-link"

            onClick={() =>
              window.location.href =
                "/signup"
            }

          >

            {" "}Sign Up

          </span>

        </div>

      </div>

    </div>

  );

}