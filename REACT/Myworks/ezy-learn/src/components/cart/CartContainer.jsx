import Cart1 from "./Cart1.jsx";
import CartOverview from "./CartOverview.jsx";
import "./cart.css";

function CartContainer() {
  const savedUsername = localStorage.getItem("uname1");
  const savedPassword = localStorage.getItem("pswd1");
  return savedPassword !== "" && savedUsername !== "" ? (
    <>
      <div className="container3">
        <Cart1 />
      </div>
      <CartOverview />
    </>
  ) : (
    <>
      <div className="empty container2">
        <p>
          {" "}
          Your cart is empty! Please Login and start purchasing our courses!
        </p>
      </div>
    </>
  );
}

export default CartContainer;
