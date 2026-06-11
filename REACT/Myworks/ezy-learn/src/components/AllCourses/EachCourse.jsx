import "./courses.css";
import { useDispatch, useSelector } from "react-redux";
import { addItem, getCurrentQuantityById } from "../cart/cartSlice";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
/* import toast from "react-hot-toast";
const notify = () => {
  const savedUsername = localStorage.getItem("uname1");
  const savedPassword = localStorage.getItem("pswd1");
  if (savedPassword === "" && savedUsername === "") {
    toast.error("Login to add courses!");
  } /* else toast.success("Course added to the cart!"); 
}; */
function EachCourse({ course }) {
  const dispatch = useDispatch();
  const { name, Author, Rating, src, Price, level, actual_price } = course;
  const currentQuantity = useSelector(getCurrentQuantityById(name));
  const isInCart = currentQuantity > 0;

  function handleAddToCart() {
    //console.log(name);
    const newItem = {
      name,
      Author,
      Price,
      level,
      src,
      Rating,
    };
    console.log(newItem);
    dispatch(addItem(newItem));
  }
  return (
    <div className="each-course">
      <img src={`images/categories/${src}`} alt="" />
      <div className="content">
        <p className="name">{name}</p>
        <p className="author">{Author}</p>

        <p className="rating">{Rating}</p>
        <div className="flex">
          <p className="discount">Rs.{Price}</p>
          <p className="actual">Rs.{actual_price}</p>
        </div>
        {!isInCart && (
          <span>
            <button className="cart-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </span>
        )}
      </div>
    </div>
  );
}

export default EachCourse;
