import "./cart.css";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, getCart } from "./cartSlice";
import EmptyCart from "./EmptyCart";
import toast from "react-hot-toast";

const notify_clear = () =>
  toast.success("Successfully removed all items from the cart!");
/* const fakeCart = [
  {
    name: "Web Design Level-1",
    Author: "Kane Richars",
    Rating: "4.9 ⭐⭐⭐⭐⭐",
    Price: "499",
    duration: "11 hrs",
    actual_price: "2000",
    review: 10000,
    src: "1.jpg",
    level: "beginner",
    lecture: 20,
    bestseller: true,
  },
  {
    name: "UI/UX Designer",
    Author: "Mart Lavis",
    Rating: "4.8 ⭐⭐⭐⭐⭐",
    duration: "34 hrs",
    Price: "999",
    actual_price: "3000",
    review: 12999,
    src: "3.jpg",
    level: "beginner",
    lecture: 30,
    bestseller: true,
  },
];
 */
function Cart1() {
  const cart = useSelector(getCart);
  //console.log("cart is ", cart);
  const userName = useSelector((state) => state.user.userName);
  const dispatch = useDispatch();

  if (!cart.length)
    return (
      <div className="container2">
        <EmptyCart />
      </div>
    );
  return (
    <div>
      <h2>Your cart, {userName}</h2>

      <ul className="cartItems">
        {cart.map((item) => (
          <CartItem item={item} key={item.name} />
        ))}
      </ul>

      <div className="cart-bottom">
        <button
          onClick={() => {
            dispatch(clearCart());
            notify_clear();
          }}
          className="cart-btn"
        >
          Clear cart
        </button>
        <Link to="/order">
          <button className="cart-btn">Proceed to Buy Courses</button>
        </Link>
      </div>
      <Link to="/courses">
        <button className="back-page">&larr; Back to course Page</button>
      </Link>
    </div>
  );
}

export default Cart1;
