import "./LoginPopup.css";
import { useNavigate } from "react-router-dom";

export default function LoginPopup({ closePopup }) {

  const navigate = useNavigate();

  return (

    <div className="popup-overlay">

      <div className="popup-box">

        <h2>
          Please Login
        </h2>

        <p>
          Login required to access
          Gold, Silver and Coin booking.
        </p>

        <div className="popup-buttons">

          <button
            className="popup-login"
            onClick={() =>
              navigate("/login")
            }
          >

            Login

          </button>

          <button
            className="popup-signup"
            onClick={() =>
              navigate("/signup")
            }
          >

            Sign Up

          </button>

        </div>

        <button
  className="popup-close"

  onClick={() => {

    closePopup();

    navigate("/");

  }}
>

  ✕

</button>

      </div>

    </div>

  );

}