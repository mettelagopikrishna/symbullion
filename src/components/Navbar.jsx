// import "./Navbar.css";

// const Navbar = () => {
//   return (
//     <header className="navbar">
//       <div className="nav-container">

//         {/* ===== LOGO ===== */}
//         <div className="logo">
//           <div className="logo-icon">✦</div>
//           <div className="logo-text">
//             <div className="logo-name">SymBullion</div>
//             <div className="logo-tagline">Trust. Purity. Value.</div>
//           </div>
//         </div>

//         {/* ===== MENU ===== */}
//         <ul className="nav-links">
//           <li>About Us</li>
//           <li>Silver Coins</li>
//           <li>Gold Coins</li>
//           <li>How It Works</li>
//           <li>Contact</li>
//         </ul>

//         {/* ===== BUTTONS ===== */}
//         <div className="nav-buttons">
//           <button className="login">Login</button>
//           <button className="signup">Sign Up</button>
//         </div>

//       </div>
//     </header>
//   );
// };

// export default Navbar;

// import "./Navbar.css";

// const Navbar = () => {

//   return (
//     <header className="navbar">
//       <div className="nav-container">

//         {/* LOGO */}
//         <div className="logo">
//           <div className="logo-icon">✦</div>
//           <div className="logo-text">
//             {/* <div className="logo-name">SymBullion</div> */}
//             <div className="logo-name">
//   <span className="sym">Sym</span>
//   <span className="bullion">Bullion</span>
// </div>
//             <div className="logo-tagline">Trust. Purity. Value.</div>
//           </div>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="nav-right">

//           {/* MENU */}
//           <ul className="nav-links">
//             <li>About Us</li>
//             <li>Silver Coins</li>
//             <li>Gold Coins</li>
//             <li>How It Works</li>
//             <li>Contact Us</li>
//           </ul>

//           {/* BUTTONS */}
//           <div className="nav-buttons">
//             <button className="login">Login</button>
//             <button className="signup">Sign Up</button>
//           </div>

//         </div>

//       </div>
//     </header>
//   );
// };

// export default Navbar;

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Navbar.css";

// const Navbar = () => {
//   const [isGold, setIsGold] = useState(true);

//   const handleHover = () => {
//     setIsGold(prev => !prev);
//   };

//   return (
//     <header className="navbar">
//       <div className="nav-container">

//         {/* LOGO */}
//         <div className="logo" onMouseEnter={handleHover}>
          
//           <div className={`logo-icon ${isGold ? "gold" : "silver"}`}>
//             ✦
//           </div>

//           <div className="logo-text">
//             <div className="logo-name">
//               <span className={isGold ? "gold-text" : "silver-text"}>
//                 Sym
//               </span>
//               <span className={isGold ? "silver-text" : "gold-text"}>
//                 Bullion
//               </span>
//             </div>
//             <div className="logo-tagline">
//               Trust. Purity. Value.
//             </div>
//           </div>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="nav-right">

//           {/* MENU */}
//           <ul className="nav-links">
//             <li>About Us</li>
//             <li>Silver Coins</li>
//             <li>Gold Coins</li>
//             <li>How It Works</li>
//             <li>Contact Us</li>
//           </ul>

//           {/* BUTTONS */}
//           <div className="nav-buttons">

// {!localStorage.getItem("user") ? (

//   <>

//     <button
//       className="login"

//       onClick={() =>
//         window.location.href =
//           "/login"
//       }
//     >

//       Login

//     </button>

//     <button
//       className="signup"

//       onClick={() =>
//         window.location.href =
//           "/signup"
//       }
//     >

//       Sign Up

//     </button>

//   </>

// ) : (

//   <button

//     className="signup"

//     onClick={() => {

//       localStorage.clear();

//       alert(
//         "Logout successful ✅"
//       );

//       window.location.href =
//         "/login";

//     }}

//   >

//     Logout

//   </button>

// )}

// </div>
//         </div>

//       </div>
//     </header>
//   );
// };

// export default Navbar;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Navbar.css";

// const Navbar = () => {

//   const [isGold, setIsGold] =
//     useState(true);

//   const navigate =
//     useNavigate();

//   const handleHover = () => {

//     setIsGold(prev => !prev);

//   };

//   // ✅ LOGOUT
//   const logout = () => {

//     localStorage.clear();

//     alert(
//       "Logout successful ✅"
//     );

//     navigate("/");

//   };

//   return (

//     <header className="navbar">

//       <div className="nav-container">

//         {/* LOGO */}
//         <div
//           className="logo"
//           onMouseEnter={handleHover}
//         >

//           <div
//             className={`logo-icon ${
//               isGold
//                 ? "gold"
//                 : "silver"
//             }`}
//           >
//             {/* ✦ */} SB
//           </div>

//           <div className="logo-text">

//             <div className="logo-name">

//               <span
//                 className={
//                   isGold
//                     ? "gold-text"
//                     : "silver-text"
//                 }
//               >
//                 Sym
//               </span>

//               <span
//                 className={
//                   isGold
//                     ? "silver-text"
//                     : "gold-text"
//                 }
//               >
//                 Bullion
//               </span>

//             </div>

//             <div className="logo-tagline">
//               Trust. Purity. Value.
//             </div>

//           </div>

//         </div>

//         {/* RIGHT SIDE */}
//         <div className="nav-right">

//           {/* MENU */}
//           <ul className="nav-links">

//             <li>About Us</li>

//             <li
//               onClick={() =>
//                 navigate("/gold-coins")
//               }
//             >
//               Gold Coins
//             </li>

//             <li
//               onClick={() =>
//                 navigate("/silver-coins")
//               }
//             >
//               Silver Coins
//             </li>

//             {/* <li>How It Works</li>

//             <li>Contact Us</li> */}

//           </ul>

//           {/* BUTTONS */}
//           <div className="nav-buttons">

//             {!localStorage.getItem("user") ? (

//               <>

//                 <button
//                   className="login"
//                   onClick={() =>
//                     navigate("/login")
//                   }
//                 >
//                   Login
//                 </button>

//                 <button
//                   className="signup"
//                   onClick={() =>
//                     navigate("/signup")
//                   }
//                 >
//                   Sign Up
//                 </button>

//               </>

//             ) : (

//               <button
//                 className="signup"
//                 onClick={logout}
//               >
//                 Logout
//               </button>

//             )}

//           </div>

//         </div>

//       </div>

//     </header>

//   );

// };

// export default Navbar;


import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

import "./Navbar.css";

const Navbar = () => {

  const [isGold, setIsGold] = useState(true);

  const [openMenu, setOpenMenu] =
    useState(false);

  const navigate = useNavigate();

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const handleHover = () => {

    setIsGold(prev => !prev);

  };

  // LOGOUT
  const logout = () => {

    localStorage.clear();

    alert("Logout successful ✅");

    navigate("/");

  };

  return (

    <header className="navbar">

      <div className="nav-container">

        {/* LOGO */}
        <div
          className="logo"
          onMouseEnter={handleHover}
          onClick={() => navigate("/")}
        >

          <div
            className={`logo-icon ${
              isGold
                ? "gold"
                : "silver"
            }`}
          >
            SB
          </div>

          <div className="logo-text">

            <div className="logo-name">

              <span
                className={
                  isGold
                    ? "gold-text"
                    : "silver-text"
                }
              >
                Sym
              </span>

              <span
                className={
                  isGold
                    ? "silver-text"
                    : "gold-text"
                }
              >
                Bullion
              </span>

            </div>

            <div className="logo-tagline">
              Trust. Purity. Value.
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="nav-right">

          {/* MENU */}
          <ul className="nav-links">

            <li
              onClick={() =>
                navigate("/about")
              }
            >
              About Us
            </li>

            <li
              onClick={() =>
                navigate("/gold-coins")
              }
            >
              Gold Coins
            </li>

            <li
              onClick={() =>
                navigate("/silver-coins")
              }
            >
              Silver Coins
            </li>

          </ul>

          {/* BUTTONS */}
          <div className="nav-buttons">

            {!user ? (

              <>

                <button
                  className="login"
                  onClick={() =>
                    navigate("/login")
                  }
                >
                  Login
                </button>

                <button
                  className="signup"
                  onClick={() =>
                    navigate("/signup")
                  }
                >
                  Sign Up
                </button>

              </>

            ) : (

              <div className="profile-menu">

                <FaUserCircle
                  className="profile-icon"
                  onClick={() =>
                    setOpenMenu(!openMenu)
                  }
                />

                {openMenu && (

                  <div className="dropdown">

                    <Link to="/profile">
                      Profile
                    </Link>

                    <Link to="/wallet">
                      Wallet
                    </Link>

                    <Link to="/pending-orders">
                      Pending Orders
                    </Link>

                    <Link to="/deposit">
                      Deposits
                    </Link>

                    <Link to="/withdraw">
                      Withdraws
                    </Link>

                    <hr />

                    <button
                      className="logout-btn"
                      onClick={logout}
                    >
                      Logout
                    </button>

                  </div>

                )}

              </div>

            )}

          </div>

        </div>

      </div>

    </header>

  );

};

export default Navbar;