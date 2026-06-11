import { useDispatch, useSelector } from "react-redux";
import { clearCart, getCart, getTotalCartPrice } from "../cart/cartSlice";
import OrderItem from "./OrderItem";
import "./order.css";
import EmptyCart from "../cart/EmptyCart";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const notify_order = () =>
  toast.success(
    "Successfully Placed your order! Thanks for purchasing our courses!"
  );
function OrderDetails() {
  const navigate = useNavigate();
  const userName = useSelector((state) => state.user.userName);
  const cart = useSelector(getCart);
  const dispatch = useDispatch();
  //console.log("cart is ", cart);

  const totalCartPrice = useSelector(getTotalCartPrice);

  function placeOrder() {
    notify_order();
    dispatch(clearCart());
    navigate("/");
  }
  if (!cart.length)
    return (
      <div className="container3">
        <EmptyCart />
      </div>
    );
  return (
    <div className="container3">
      <h2>Your Order Details {userName}</h2>
      <div className="order">
        <div className="order-item">
          <p className="heading">Courses</p>
          <p></p>
          <p className="heading">Pirce</p>
        </div>
        {cart.map((item) => (
          <OrderItem item={item} key={item.name} />
        ))}
      </div>

      <button className="order-btn" onClick={placeOrder}>
        Place order for Rs.{totalCartPrice}
      </button>
    </div>
  );
}

export default OrderDetails;
