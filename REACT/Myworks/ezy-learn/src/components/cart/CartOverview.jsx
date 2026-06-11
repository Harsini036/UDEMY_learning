import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getTotalCartQuantity, getTotalCartPrice } from "./cartSlice";

function CartOverview() {
  const totalCartQuantity = useSelector(getTotalCartQuantity);
  const totalCartPrice = useSelector(getTotalCartPrice);
  const savedUsername = localStorage.getItem("uname1");
  const savedPassword = localStorage.getItem("pswd1");
  if (savedPassword === "" && savedUsername === "")
    return (
      <div className="empty">
        <p>
          Your cart is empty! Please Login and start purchasing our courses!
        </p>
      </div>
    );
  if (!totalCartQuantity) return null;
  return (
    <div className="cart-overview">
      <span>{totalCartQuantity} Courses</span>

      <span>Total Price : Rs.{totalCartPrice}</span>
      <Link to="/order" className="toOrder">
        Proceed to buy &rarr;
      </Link>
    </div>
  );
}

export default CartOverview;
