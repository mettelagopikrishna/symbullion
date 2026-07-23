
// import BottomSection from "./components/BottomSection";
// import Footer from "./components/Footer";
// import LiveBullion from "./components/LiveBullion";
// import Navbar from "./components/Navbar";
// import Ticker from "./components/Ticker";
// import TradeSection from "./components/TradeSection";

// function App() {
//   return (
//     <div>
//       <Navbar />
//       <Ticker/>
//       <LiveBullion/>
//       <TradeSection/>
//       <BottomSection/>
//       <Footer/>
//     </div>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Ticker from "./components/Ticker";
import LiveBullion from "./components/LiveBullion";
import TradeSection from "./components/TradeSection";
import BottomSection from "./components/BottomSection";
import Footer from "./components/Footer";
// import AddFunds from "./pages/AddFunds";

import Login from "./pages/Login";
import Kyc from "./pages/Kyc";
import BookPage from "./pages/BookPage";

import Signup from "./pages/Signup";

import Wallet from "./pages/Wallet";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import PendingOrders from "./pages/PendingOrders";
import Profile from "./pages/Profile";
import RemainingPayment from "./pages/RemainingPayment";




function Home() {
  return (
    <>
      <Navbar />
      <Ticker />
      <LiveBullion />
      <TradeSection />
      <BottomSection />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* HOME PAGE */}
        <Route path="/" element={<Home />} />

        {/* AUTH PAGES */}
        <Route path="/login" element={<Login />} />
        <Route path="/kyc" element={<Kyc />} />

        {/* BOOK PAGE */}
        <Route path="/book" element={<BookPage />} />
       
        {/* <Route path="/add-funds" element={<AddFunds />} /> */}
        <Route
            path="/signup"
            element={<Signup />}
        />



<Route
  path="/book/gold"
  element={<BookPage />}
/>

<Route
  path="/book/silver"
  element={<BookPage />}
/>

<Route
  path="/coins/gold"
  element={<BookPage />}
/>

<Route
  path="/coins/silver"
  element={<BookPage />}
/>

<Route path="/profile" element={<Profile />} />

<Route path="/wallet" element={<Wallet />} />

<Route path="/deposit" element={<Deposit />} />

<Route path="/withdraw" element={<Withdraw />} />

<Route
  path="/pending-orders"
  element={<PendingOrders />}
/>

<Route path="/remaining-payment/:orderId" element={<RemainingPayment />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
